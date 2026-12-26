"""
Data health: is every figure the site shows as fresh as its publisher's own rhythm says it should be?

Reads the datasets in data/ and writes data/health.json, one line per market, fund or series, each with a status:

    ok       up to date
    late     the publisher's next release is overdue here (a reader, or the publisher, has stalled)
    failed   the last read did not work (page changed, figures conflict, site down)
    gap      a known gap: the publisher does not put the figure anywhere we can read

"Late" is judged against each series' own history where it has one: a market that auctions weekly is late after
about a week and a half, one that auctions monthly after about six weeks. Runs at the end of every data run
(.github/workflows/african-auctions.yml); late and failed lines are printed as warnings on the run, and the site
shows the file at /status and on the desk.

In GitHub Actions it also records each workflow's latest result on main and how many of its runs in a row have
failed (GitHub's API, with the job's own token), so the desk can show a broken job before anyone notices. Only
states are stored (no run times), so a healthy run leaves the file unchanged and triggers no commit.

    python scripts/data_health.py
"""

from __future__ import annotations

import json
import os
import statistics
import sys
import urllib.request
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
OUT = DATA / "health.json"
NAIROBI = timezone(timedelta(hours=3))

BILL_MARKETS = {
    "kenya": "Kenya",
    "nigeria": "Nigeria",
    "ghana": "Ghana",
    "uganda": "Uganda",
    "tanzania": "Tanzania",
    "egypt": "Egypt",
    "southafrica": "South Africa",
    "zambia": "Zambia",
    "malawi": "Malawi",
    "mozambique": "Mozambique",
}
POLICY_NAMES = {**BILL_MARKETS}


def load(rel: str):
    f = DATA / rel
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else None


def d(s: str | None) -> date | None:
    try:
        return date.fromisoformat(str(s)[:10]) if s else None
    except ValueError:
        return None


def item(area, name, status, detail, latest=None, due=None, link=None):
    return {"area": area, "name": name, "status": status, "detail": detail,
            "latest": latest.isoformat() if latest else None, "due_by": due.isoformat() if due else None, "link": link}


def rhythm(dates: list[date], default: int) -> int:
    """Typical days between releases: the median gap over the last dozen, at least 1."""
    ds = sorted(set(dates))[-13:]
    gaps = [(b - a).days for a, b in zip(ds, ds[1:]) if (b - a).days > 0]
    return max(1, int(statistics.median(gaps))) if len(gaps) >= 3 else default


def bills(today: date) -> list[dict]:
    out = []
    for slug, country in BILL_MARKETS.items():
        raw = load(f"{slug}/tbill_auctions.json")
        link = f"/markets/tbills/{slug}" if slug != "kenya" else "/markets/kenya-tbills"
        if not raw or not raw.get("rows"):
            out.append(item("T-bill auctions", country, "failed", "no auction results on file", link=link))
            continue
        dates = [x for x in (d(r.get("auction_date") or r.get("value_date")) for r in raw["rows"]) if x and x <= today + timedelta(days=7)]
        latest = max(dates)
        gap = rhythm(dates, 14)
        # A release is late once a full extra cycle has passed, with a few days' grace for slow postings.
        due = latest + timedelta(days=gap + max(4, gap // 2))
        every = "weekly" if gap <= 8 else "every two weeks" if gap <= 16 else "monthly" if gap <= 35 else f"every {gap} days"
        if today > due:
            out.append(item("T-bill auctions", country, "late", f"latest auction {latest:%d %b}; it usually auctions {every}", latest, due, link))
        else:
            out.append(item("T-bill auctions", country, "ok", f"latest auction {latest:%d %b} (auctions {every})", latest, due, link))
    return out


def funds(today: date) -> list[dict]:
    out = []
    rates = load("kenya/rates.json") or {}
    mmf = rates.get("money_market_funds", {})
    for u in mmf.get("unread", []):
        status = u.get("status", "")
        if status.startswith("stale"):  # read fine, but the manager has not updated the figure: left out until it does
            out.append(item("Money market funds", u["name"], "late", status.split(": ", 1)[-1] + "; left out until it is updated", link="/rates/kenya/money-market-funds"))
            continue
        why = "the manager's page shows two different yields" if status.startswith("conflicting") else status
        out.append(item("Money market funds", u["name"], "failed", f"not read on the last run: {why}", link="/rates/kenya/money-market-funds"))
    current = {r["name"] for r in mmf.get("rows", [])}
    hist = (load("kenya/mmf_history.json") or {}).get("rows", [])
    for name in sorted(current):
        rs = sorted((r for r in hist if r["name"] == name), key=lambda r: r["date"])
        if not rs:
            continue
        last = rs[-1]
        latest = d(last["date"])
        if last.get("period_end"):  # a monthly fact sheet: next one due about five weeks after the month it covers
            end = d(last["period_end"])
            due = end + timedelta(days=40)
            status = "late" if today > due else "ok"
            out.append(item("Money market funds", name, status, f"monthly fact sheet for {end:%B %Y}", end, due, "/rates/kenya/money-market-funds"))
            continue
        # Unchanged for a week or more: the manager's page has probably stopped updating.
        same = [r for r in rs if r["effective_annual_yield"] == last["effective_annual_yield"]]
        run_start = latest
        for r in reversed(rs):
            if r["effective_annual_yield"] != last["effective_annual_yield"]:
                break
            run_start = d(r["date"])
        if (latest - run_start).days >= 7 and len(same) >= 4:
            out.append(item("Money market funds", name, "late",
                            f"published yield unchanged at {last['effective_annual_yield']}% since {run_start:%d %b}: the page may not be current",
                            run_start, None, "/rates/kenya/money-market-funds"))
        else:
            out.append(item("Money market funds", name, "ok", f"{last['effective_annual_yield']}% read {latest:%d %b}", latest, None, "/rates/kenya/money-market-funds"))
    bank = (rates.get("bank_rates") or {}).get("rows") or []
    if bank:
        month = d(bank[0]["month"] + "-01")
        # The CBK publishes a month's bank averages about six weeks after it ends.
        due = (month + timedelta(days=32)).replace(day=1) + timedelta(days=75)
        out.append(item("Bank rates", "Kenya bank averages (CBK)", "late" if today > due else "ok", f"latest month {month:%B %Y}", month, due, "/rates/kenya"))
    return out


def policy(today: date) -> list[dict]:
    out = []
    raw = load("policy_rates.json") or {}
    for r in raw.get("rows", []):
        read = d(r.get("read_at"))
        name = POLICY_NAMES.get(r["market"], r["market"])
        # Read on every weekday run: more than four days without a successful read means the reader is failing.
        status = "late" if read and (today - read).days > 4 else "ok"
        out.append(item("Policy rates", name, status, f"{r['rate']}% read {read:%d %b}" if read else f"{r['rate']}%", read, None, "/rates/policy"))
    for u in raw.get("unread", []):
        name = POLICY_NAMES.get(u["market"], u["market"])
        if u["status"] == "not yet readable as text":
            out.append(item("Policy rates", name, "gap", "the central bank does not publish the rate anywhere it can be read automatically", link="/rates/policy"))
        elif not any(x["name"] == name for x in out):
            out.append(item("Policy rates", name, "failed", f"not read on the last run: {u['status']}", link="/rates/policy"))
    return out


def others(today: date) -> list[dict]:
    out = []
    euro = load("eurobonds.json") or {}
    for key, c in (euro.get("countries") or {}).items():
        latest = d((c.get("latest") or {}).get("date"))
        if not latest:
            continue
        gap = 4 if key == "nigeria" else 9  # DMO prices daily; the CBK bulletin is weekly
        due = latest + timedelta(days=gap)
        out.append(item("Eurobond yields", c.get("country", key.title()), "late" if today > due else "ok", f"latest prices {latest:%d %b}", latest, due, "/markets/eurobonds"))
    bond = (load("nigeria/savings_bond.json") or {}).get("latest") or {}
    if bond.get("opening"):
        opening = d(bond["opening"])
        due = (opening + timedelta(days=32)).replace(day=1) + timedelta(days=10)  # the next month's offer opens early in the month
        out.append(item("Savings bonds", "Nigeria FGN Savings Bond", "late" if today > due else "ok", f"{bond['offer']} offer", opening, due, "/rates/nigeria/savings-bond"))
    for country in ("nigeria", "ghana"):
        rows = (load(f"{country}/bank_rates.json") or {}).get("rows") or []
        if rows:
            month = max(d(r["month"] + "-01") for r in rows)
            due = (month + timedelta(days=32)).replace(day=1) + timedelta(days=90)
            out.append(item("Bank rates", f"{country.title()} bank rates", "late" if today > due else "ok", f"latest month {month:%B %Y}", month, due, f"/rates/{country}/check"))
    return out


# Bond auction datasets: (file, name, date field(s) in order of preference, page). Dates past today + 7 days are
# settlement dates of auctions just held and are kept; anything later is ignored as a misread.
BOND_SETS = [
    ("kenya/bond_auctions.json", "Kenya", ("value_date",), "/markets/bonds/kenya"),
    ("nigeria/bond_auctions.json", "Nigeria", ("auction_date",), "/markets/bonds/nigeria"),
    ("egypt/bond_auctions.json", "Egypt", ("issue_date",), "/markets/bonds/egypt"),
    ("zambia/bond_auctions.json", "Zambia", ("auction_date",), "/markets/bonds/zambia"),
    ("uganda/bond_auctions.json", "Uganda", ("auction_date",), "/markets/bonds/uganda"),
    ("morocco/auctions.json", "Morocco", ("auction_date",), "/markets/bonds/morocco"),
    ("waemu/auctions.json", "WAEMU (UMOA-Titres)", ("operation_date",), "/markets/bonds/waemu"),
]


def bonds(today: date) -> list[dict]:
    out = []
    for rel, name, fields, link in BOND_SETS:
        raw = load(rel)
        if not raw or not raw.get("rows"):
            out.append(item("Bond auctions", name, "failed", "no bond auction results on file yet", link=link))
            continue
        dates = []
        for r in raw["rows"]:
            x = next((d(r.get(f)) for f in fields if r.get(f)), None)
            if x and x <= today + timedelta(days=7):
                dates.append(x)
        if not dates:
            out.append(item("Bond auctions", name, "failed", "no readable dates on file", link=link))
            continue
        latest = max(dates)
        gap = rhythm(dates, 30)
        due = latest + timedelta(days=gap + max(5, gap // 2))
        every = "weekly" if gap <= 8 else "every two weeks" if gap <= 16 else "monthly" if gap <= 35 else f"every {gap} days"
        status = "late" if today > due else "ok"
        detail = f"latest result {latest:%d %b}" + ("; it usually auctions " if status == "late" else " (auctions ") + every + ("" if status == "late" else ")")
        out.append(item("Bond auctions", name, status, detail, latest, due, link))
    return out


def workflows() -> list[dict]:
    """Latest result per workflow on main, and failures in a row. Empty outside GitHub Actions or if the API fails."""
    token, repo = os.environ.get("GITHUB_TOKEN"), os.environ.get("GITHUB_REPOSITORY")
    if not token or not repo:
        return []
    req = urllib.request.Request(
        f"https://api.github.com/repos/{repo}/actions/runs?branch=main&per_page=100",
        headers={"Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            runs = json.load(r).get("workflow_runs", [])
    except Exception as e:  # never fail the data run over this
        print(f"workflows: GitHub API unavailable ({e})")
        return []
    out: dict[str, dict] = {}
    for run in sorted(runs, key=lambda x: x.get("created_at", ""), reverse=True):  # newest first
        if run.get("status") != "completed" or run.get("conclusion") in ("cancelled", "skipped"):
            continue
        name = run.get("name") or "?"
        w = out.setdefault(name, {"name": name, "result": run.get("conclusion"), "day": run.get("created_at", "")[:10], "failures_in_row": 0, "open": True})
        if w["open"]:
            if run.get("conclusion") == "failure":
                w["failures_in_row"] += 1
            else:
                w["open"] = False
    for w in out.values():
        del w["open"]
        if w["failures_in_row"]:
            print(f"::warning title=Workflow failing::{w['name']}: {w['failures_in_row']} failed run(s) in a row")
    return sorted(out.values(), key=lambda w: (-w["failures_in_row"], w["name"]))


SUPABASE_URL = "https://ugjpcybhqwvzidcbqpik.supabase.co"
PUBLISHABLE_KEY = "sb_publishable_pytbevd21MRA9Vgasf0TLw_kAugNejO"  # the public key in lib/store.ts


def recording(previous: list[dict]) -> list[dict]:
    """Is the site's database answering and counting visits? From 11 to 28 Nov 2026 it was offline: the site stayed up,
    but no visit, sign-up or pilot request was saved, and nothing said so for 18 days. Two days with no visit recorded
    (the site sees dozens a day) or no answer at all is flagged on the next data run. Only inside GitHub Actions, so
    tests and local runs make no network call; elsewhere the last known state is kept."""
    if not os.environ.get("GITHUB_ACTIONS"):
        return [x for x in previous if x.get("area") == "Site"]
    url = (os.environ.get("SUPABASE_URL") or SUPABASE_URL).rstrip("/")
    key = PUBLISHABLE_KEY
    req = urllib.request.Request(
        f"{url}/rest/v1/rpc/af_traffic", data=json.dumps({"p_days": 2}).encode(), method="POST",
        headers={"apikey": key, "Authorization": f"Bearer {key}", "Content-Type": "application/json"},
    )
    name = "Visit and sign-up records"
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            rows = json.load(r)
    except Exception as e:
        print(f"recording: database not answering ({e})")
        return [item("Site", name, "failed", "The site's database is not answering: visits, sign-ups and pilot requests are not being saved.")]
    views = int((rows[0] if isinstance(rows, list) and rows else {}).get("views") or 0)
    if views == 0:
        return [item("Site", name, "failed", "No visit recorded in the last two days: the counter or the database has stopped.")]
    return [item("Site", name, "ok", "Visits are being recorded.")]


SITE = "https://www.afronomicsfeed.com/"


def reachable() -> tuple[bool, str]:
    """Does the public address serve this site? From 13 to 28 Nov 2026 it did not: first a certificate for another
    host ("testexp"), then HTTP 402 from the address's registrar or host, while the jobs kept writing data nobody
    could see. A valid certificate (urllib checks it), status 200 and the site's own name on the page."""
    req = urllib.request.Request(SITE, headers={"User-Agent": "afronomics-data-health"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            body = r.read(200_000).decode("utf-8", "replace")
            if r.status != 200 or "Afronomics" not in body:
                return False, f"{SITE} answered {r.status} without the site's name: the address may not point to the site."
    except Exception as e:
        return False, f"{SITE} cannot be reached ({str(e)[:160]}): check the domain's renewal and DNS, then Vercel."
    return True, "The public address serves the site."


RDAP = "https://rdap.verisign.com/com/v1/domain/afronomicsfeed.com"


def expiry_status(expires: date, today: date) -> tuple[str, str]:
    """ok, late (renew soon) or failed (days away), from the registration's expiry date."""
    left = (expires - today).days
    when = f"{expires.day} {expires.strftime('%b %Y')}"
    if left < 7:
        return "failed", f"The domain registration ends {when}, in {left} days. Renew it now at the registrar, or the site goes dark as it did 13–28 Nov 2026."
    if left < 30:
        return "late", f"The domain registration ends {when}, in {left} days. Renew it, and turn on auto-renew at the registrar."
    return "ok", f"The domain registration runs to {when}."


def domain_item(today: date) -> list[dict]:
    """The domain's expiry from the .com registry (RDAP). The November 2026 outage began at the registrar, which no
    other check sees coming. A failed lookup is a gap, never a failure: the registry being slow is not the site down."""
    try:
        req = urllib.request.Request(RDAP, headers={"User-Agent": "afronomics-data-health", "Accept": "application/rdap+json"})
        with urllib.request.urlopen(req, timeout=20) as r:
            events = json.loads(r.read().decode("utf-8")).get("events", [])
        raw = next(e["eventDate"] for e in events if e.get("eventAction") == "expiration")
        expires = datetime.fromisoformat(raw.replace("Z", "+00:00")).date()
    except Exception as e:
        return [item("Site", "Domain registration", "gap", f"Could not read the expiry date from the registry ({str(e)[:120]}).")]
    status, detail = expiry_status(expires, today)
    return [item("Site", "Domain registration", status, detail, due=expires)]


def site_items(previous: list[dict]) -> list[dict]:
    """The address check and the visit-records check, as /status and desk items. Inside GitHub Actions only."""
    if not os.environ.get("GITHUB_ACTIONS"):
        return [x for x in previous if x.get("area") == "Site"]
    ok, detail = reachable()
    if not ok:
        print(f"::error title=Site unreachable::{detail}")
    today = datetime.now(NAIROBI).date()
    return [item("Site", "Public address", "ok" if ok else "failed", detail)] + domain_item(today) + recording(previous)


def main() -> int:
    if "--site-check" in sys.argv:
        # Last step of the data run, without continue-on-error: an unreachable site fails the run, so GitHub's
        # failed-run notice reaches the owner even though /status and the desk are down with it.
        ok, detail = reachable()
        print(detail if ok else f"::error title=Site unreachable::{detail}")
        return 0 if ok else 1
    today = datetime.now(NAIROBI).date()
    before = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
    items = bills(today) + bonds(today) + funds(today) + policy(today) + others(today) + site_items(before.get("items", []))
    order = {"failed": 0, "late": 1, "gap": 2, "ok": 3}
    items.sort(key=lambda x: (order[x["status"]], x["area"], x["name"]))
    summary = {s: sum(1 for x in items if x["status"] == s) for s in order}
    for x in items:
        if x["status"] in ("late", "failed"):
            print(f"::warning title=Data {x['status']}::{x['area']}: {x['name']}: {x['detail']}")
    print(f"data health: {summary}")
    flows = workflows()
    previous = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
    if not flows:
        flows = previous.get("workflows", [])  # outside Actions, or the API failed: keep the last known states
    if previous.get("items") == items and previous.get("workflows", []) == flows:
        return 0  # unchanged: leave the file (and its date) alone so it does not trigger a commit on its own
    OUT.write_text(json.dumps({
        "dataset": "Afronomics data health",
        "note": "Whether each figure on the site is as fresh as its publisher's own release rhythm says it should be. Written by scripts/data_health.py at the end of each data run.",
        "checked_on": today.isoformat(),
        "summary": summary,
        "items": items,
        "workflows": flows,
    }, ensure_ascii=False, indent=1), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
