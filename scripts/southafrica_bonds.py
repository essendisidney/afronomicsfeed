"""
South Africa fixed-rate government bond auction history from the National Treasury.

The Treasury's investor relations site keeps one Excel workbook per financial year (from 2010), one sheet per month.
Each sheet is laid out sideways: auction dates across the top, the bonds sold at each auction in the columns under
them, and one labelled row per figure (the first workbook, 2010-13, is a plain list instead). Rows and columns are
found by their labels, never by position. The current year's workbook is refreshed some time after the auctions, not
weekly, so the newest auctions can be missing for weeks.

The workbooks are typed by hand and hold slips. A result is kept only if its clearing yield lies between the best and
worst bid printed with it, and its printed bid-to-cover agrees with bids received divided by amount allocated. Coupon and maturity year are printed beside each bond and are now and then mistyped there, so each
bond takes the value printed most often for it. Writes data/southafrica/bond_auctions.json; writes nothing if no rows
are read.

    python scripts/southafrica_bonds.py            # the two newest workbooks; older auctions are kept from the file
    python scripts/southafrica_bonds.py --full     # re-read every workbook
    python scripts/southafrica_bonds.py --inspect  # print what was read; write nothing
"""

from __future__ import annotations

import io
import json
import re
import sys
import time
import warnings
from collections import Counter, defaultdict
from datetime import date, datetime, timezone
from urllib.parse import quote, urljoin, urlsplit

import requests

sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent))
from bills_common import ROOT, UA  # noqa: E402

warnings.filterwarnings("ignore")
OUT = ROOT / "data" / "southafrica" / "bond_auctions.json"
HOST = "investor.treasury.gov.za"
PAGE = f"https://{HOST}/Debt%20Operations%20and%20Data/Historical%20Results/Fixed-rate%20bonds/"
LABELS = {
    "auction date": "auction_date",
    "settlement date": "settlement_date",
    "bonds auctioned": "bond",
    "bond coupon": "terms",
    "total amount allocated": "allocated",
    "non comps": "noncompetitive",
    "total number of bids": "bids_count",
    "total amount of bids": "received",
    "clearing yield": "yield",
    "best bid": "best",
    "worst bid": "worst",
    "bid to cover": "cover",
}
# Results that pass every check but sit more than a point away from the same bond's sales a few weeks either side, with no
# market move to explain it: the bond names or figures were mixed up in the workbook. Left out, not corrected.
MIXED_UP = {("2012-08-21", "R2048"), ("2012-09-11", "R2048"), ("2020-04-28", "R186"), ("2020-04-28", "R2023")}
PER_AUCTION = {"auction_date", "settlement_date"}


def get(url: str) -> bytes:
    for attempt in range(3):
        try:
            r = requests.get(url, headers=UA, timeout=(15, 90))
            r.raise_for_status()
            return r.content
        except Exception:
            if attempt == 2:
                raise
            time.sleep(4 + attempt * 4)
    return b""


def workbook_urls(html: str) -> list[str]:
    found = re.findall(r'href="([^"]*Fixed-rate[^"]*\.xlsx?)"', html, flags=re.I)
    urls = (quote(urljoin(PAGE, u.replace("&amp;", "&")), safe=":/%") for u in found)
    # Only the Treasury's own workbooks: each URL is fetched and published as the rows' source link, so a link on the
    # page to another host (or another scheme) is never followed or shown to readers.
    return list(dict.fromkeys(u for u in urls if urlsplit(u).scheme == "https" and urlsplit(u).hostname == HOST))


def sheets(content: bytes):
    """(title, rows) for every sheet, old .xls or new .xlsx, with dates as datetime."""
    if content[:2] == b"PK":
        import openpyxl

        wb = openpyxl.load_workbook(io.BytesIO(content), data_only=True)
        for ws in wb:
            yield ws.title, [list(r) for r in ws.iter_rows(values_only=True)]
        return
    import xlrd

    wb = xlrd.open_workbook(file_contents=content)
    for ws in wb.sheets():
        rows = []
        for i in range(ws.nrows):
            rows.append([
                xlrd.xldate_as_datetime(c.value, wb.datemode) if c.ctype == xlrd.XL_CELL_DATE else (None if c.value == "" else c.value)
                for c in ws.row(i)
            ])
        yield ws.name, rows


def number(v) -> float | None:
    if isinstance(v, bool) or v is None:
        return None
    if isinstance(v, (int, float)):
        return float(v)
    t = re.sub(r"[\s,R%]", "", str(v))
    return float(t) if re.fullmatch(r"\d+(\.\d+)?", t) else None


def iso(v) -> str | None:
    if isinstance(v, datetime):
        return v.date().isoformat()
    if isinstance(v, date):
        return v.isoformat()
    try:
        return datetime.strptime(str(v or "").strip(), "%d %B %Y").date().isoformat()
    except ValueError:
        return None


def percent(v) -> float | None:
    """Workbooks up to 2015-16 hold yields as fractions (0.0845), later ones as percentages (8.45)."""
    x = number(v)
    return None if x is None else round(x * 100, 4) if x < 1 else x


def bond_name(v) -> str | None:
    """ "R'186", "186" and "R186" are one bond."""
    m = re.search(r"(\d{3,4})", str(int(v)) if isinstance(v, float) else str(v or ""))
    return f"R{m.group(1)}" if m else None


def result(day, settled, bond, coupon, year, allocated, received, rate, cover, best, worst, noncomp=None, bids=None) -> dict | None:
    """One bond at one auction (amounts in rand), or None when a figure is missing or the sheet contradicts itself."""
    if not (day and rate and 3 < rate < 20 and received and allocated):
        return None
    if cover and abs(received / allocated - cover) > 0.02 * cover + 0.05:
        return None
    if best and worst and not best <= rate <= worst:
        return None
    return {
        "auction_date": day,
        "settlement_date": settled,
        "bond": bond,
        "coupon": coupon,
        "maturity_year": year,
        "allocated_zar_m": round(allocated / 1e6, 2),
        "noncompetitive_zar_m": round(noncomp / 1e6, 2) if noncomp else None,
        "received_zar_m": round(received / 1e6, 2),
        "bids": int(bids) if bids else None,
        "bid_cover": round(received / allocated, 2),
        "clearing_yield": rate,
        "best_bid": best,
        "worst_bid": worst,
    }


def parse_list(rows: list[list]) -> tuple[list[dict], int]:
    """The 2010-13 workbook: one row per bond per auction, amounts in R million (its "number of bids" column too:
    its own bid-to-cover shows that column is the amount bid)."""
    head = [str(c or "").strip().lower() for c in rows[0]]
    at = lambda name: next((i for i, h in enumerate(head) if h.startswith(name)), None)  # noqa: E731
    cols = {k: at(n) for k, n in {
        "bond": "bond auctioned", "coupon": "bond coupon", "redeem": "redemption", "day": "auction date", "settled": "settlement",
        "allocated": "allocated", "rate": "clearing yield", "received": "total number of bids received (r'm)", "cover": "bid-to-cover",
        "noncomp": "non comp",
    }.items()}
    out, refused = [], 0
    for row in rows[1:]:
        c = {k: (row[i] if i is not None and i < len(row) else None) for k, i in cols.items()}
        bond = bond_name(c["bond"])
        if not bond:
            continue
        year = iso(c["redeem"])
        m = lambda k: (x * 1e6 if (x := number(c[k])) else None)  # noqa: E731
        r = result(iso(c["day"]), iso(c["settled"]), bond, number(c["coupon"]), int(year[:4]) if year else None, m("allocated"), m("received"),
                   percent(c["rate"]), number(c["cover"]), None, None, m("noncomp"))
        if r:
            out.append(r)
        else:
            refused += 1
    return out, refused


def parse_sheet(rows: list[list]) -> tuple[list[dict], int]:
    """The sheet's bond results, and how many columns with a bond were refused."""
    if rows and str(rows[0][0] or "").strip().lower() == "bond auctioned":
        return parse_list(rows)
    grid: dict[str, list] = {}
    for row in rows:
        label = next((str(c) for c in row[:2] if isinstance(c, str) and c.strip()), "").strip().lower()
        key = next((k for start, k in LABELS.items() if label.startswith(start)), None)
        if key and key not in grid:
            grid[key] = row
    if not {"auction_date", "bond", "yield", "received", "allocated"} <= grid.keys():
        return [], 0
    out, refused = [], 0
    current: dict[str, str | None] = {}
    for col in range(1, max(len(r) for r in grid.values())):
        cell = {k: (r[col] if col < len(r) else None) for k, r in grid.items()}
        # A date heads its auction's first column; the columns after it belong to the same auction.
        if iso(cell["auction_date"]):
            current = {k: iso(cell.get(k)) for k in PER_AUCTION}
        bond = bond_name(cell["bond"])
        if not bond:
            continue
        terms = re.search(r"(\d+(?:[.,]\d+)?)\s*%?\s*[;:,]?\s*(20\d\d)", str(cell.get("terms") or ""))
        r = result(
            current.get("auction_date"), current.get("settlement_date"), bond,
            float(terms.group(1).replace(",", ".")) if terms else None, int(terms.group(2)) if terms else None,
            number(cell["allocated"]), number(cell["received"]), percent(cell["yield"]), number(cell.get("cover")),
            percent(cell.get("best")), percent(cell.get("worst")), number(cell.get("noncompetitive")), number(cell.get("bids_count")),
        )
        if r:
            out.append(r)
        else:
            refused += 1
    return out, refused


def settle_terms(rows: list[dict]) -> None:
    """One coupon and maturity year per bond: the ones printed most often (a bond named R20xx matures in 20xx)."""
    seen: dict[str, dict[str, Counter]] = defaultdict(lambda: {"coupon": Counter(), "maturity_year": Counter()})
    for r in rows:
        for k in ("coupon", "maturity_year"):
            if r[k] is not None:
                seen[r["bond"]][k][r[k]] += 1
    for r in rows:
        for k in ("coupon", "maturity_year"):
            top = seen[r["bond"]][k].most_common(1)
            r[k] = top[0][0] if top else None
        if re.fullmatch(r"R20\d\d", r["bond"]):
            r["maturity_year"] = int(r["bond"][1:])
        years = r["maturity_year"] - int(r["auction_date"][:4]) if r["maturity_year"] else None
        r["years_to_maturity"] = years if years and years > 0 else None


def financial_year(url: str) -> tuple[str, str] | None:
    """The dates a workbook covers, from its name: "2018-19" is 1 April 2018 to 31 March 2019."""
    m = re.search(r"(20\d\d)-(\d\d)\.xlsx?$", url)
    return (f"{m.group(1)}-04-01", f"20{m.group(2)}-03-31") if m else None


def read(workbooks: list[tuple[str, bytes]], kept: list[dict] = ()) -> tuple[list[dict], int]:
    found: dict[tuple, dict] = {(r["auction_date"], r["bond"]): dict(r) for r in kept}
    refused = 0
    for url, content in workbooks:
        got = 0
        span = financial_year(url)
        for _, rows in sheets(content):
            parsed, bad = parse_sheet(rows)
            refused += bad
            # A date outside the workbook's own year is a slip (February 2019 is typed 2018 in one): refused, not guessed.
            if span:
                kept = [r for r in parsed if span[0] <= r["auction_date"] <= span[1]]
                refused += len(parsed) - len(kept)
                parsed = kept
            refused += sum((r["auction_date"], r["bond"]) in MIXED_UP for r in parsed)
            parsed = [r for r in parsed if (r["auction_date"], r["bond"]) not in MIXED_UP]
            got += len(parsed)
            for r in parsed:
                found[(r["auction_date"], r["bond"])] = {**r, "source": url}
        print(f"  {got:4d} results from {url.rsplit('/', 1)[-1]}")
    rows = sorted(found.values(), key=lambda r: (r["auction_date"], r["bond"]), reverse=True)
    settle_terms(rows)
    return rows, refused


def main() -> int:
    urls = sorted(workbook_urls(get(PAGE).decode("utf-8", "replace")), key=lambda u: financial_year(u) or ("", ""))
    kept: list[dict] = []
    if OUT.exists() and "--full" not in sys.argv:
        urls = urls[-2:]
        kept = [r for r in json.loads(OUT.read_text(encoding="utf-8")).get("rows", []) if r["source"] not in urls]
    books = []
    for url in urls:
        try:
            books.append((url, get(url)))
        except Exception as error:
            print(f"  not read: {url.rsplit('/', 1)[-1]}: {str(error)[:120]}")
    rows, refused = read(books, kept)
    print(f"{len(rows)} bond results from {len({r['auction_date'] for r in rows})} auctions; {refused} refused by the checks")
    if "--inspect" in sys.argv:
        print(json.dumps(rows[:3] + rows[-3:], indent=1))
        return 0
    if len(books) < len(urls) or not books or not rows:
        print("a workbook did not load; nothing written")
        return 1
    return write(rows)


def write(rows: list[dict]) -> int:
    if OUT.exists() and json.loads(OUT.read_text(encoding="utf-8")).get("rows") == rows:
        print("no new auctions; file unchanged")
        return 0
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({
        "dataset": "South Africa fixed-rate government bond auctions",
        "publisher": "National Treasury, South Africa",
        "source_page": PAGE,
        "currency": "ZAR",
        "rate_note": "clearing yield, percent per annum; amounts in ZAR millions; competitive auction only (non-competitive take-up given apart)",
        "updated": rows[0]["auction_date"],
        "read_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "compiled_by": "Afronomics (afronomicsfeed.com)",
        "rows": rows,
    }, ensure_ascii=False, indent=0), encoding="utf-8")
    print(f"wrote {len(rows)} results; latest {rows[0]['auction_date']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
