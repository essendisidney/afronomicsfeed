"""
The numbers behind "What Africa paid to borrow in 2026" (/reports/what-africa-paid-to-borrow-2026).

Works everything out from our own auction files up to a fixed cut-off and writes one frozen file, so the published
report does not move when the daily readers add results. Run it again only to correct the report.

    python scripts/borrowing_report.py            # write data/reports/africa-borrowing-2026.json
    python scripts/borrowing_report.py --check    # exit 1 if the file no longer matches the auction files

How each figure is made:
  - rates are the one-year (364-day; WAEMU 12-month) Treasury bill, as each publisher prints them;
  - "end of year" is the last sale on or before the cut-off, against the last sale of the year before;
  - a year's average weighs every calendar day by the rate then in force (the last sale), so a market that sells
    weekly and one that sells monthly are averaged the same way, and a week with no sale is not a gap;
  - demand is bids received as a share of the amount offered, all bill lengths together, over the auctions where the
    publisher prints both.
"""

from __future__ import annotations

import json
import sys
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "reports" / "africa-borrowing-2026.json"
YEAR, CUTOFF = 2026, "2026-12-29"
MARKETS = {
    "kenya": ("Kenya", "KES", "kes", "Central Bank of Kenya", "weighted average"),
    "nigeria": ("Nigeria", "NGN", "ngn", "Central Bank of Nigeria", "stop rate"),
    "ghana": ("Ghana", "GHS", "ghs", "Bank of Ghana", "weighted average"),
    "uganda": ("Uganda", "UGX", "ugx", "Bank of Uganda", "cut-off yield"),
    "tanzania": ("Tanzania", "TZS", "tzs", "Bank of Tanzania", "weighted average"),
    "egypt": ("Egypt", "EGP", "egp", "Central Bank of Egypt", "weighted average"),
    "southafrica": ("South Africa", "ZAR", "zar", "South African Reserve Bank", "average"),
    "zambia": ("Zambia", "ZMW", "zmw", "Bank of Zambia", "cut-off yield"),
    "malawi": ("Malawi", "MWK", "mwk", "Reserve Bank of Malawi", "average yield"),
    "mozambique": ("Mozambique", "MZN", "mzn", "Banco de Moçambique", "weighted average"),
}
WAEMU = {"burkina-faso": "Burkina Faso", "cote-divoire": "Côte d’Ivoire", "mali": "Mali", "niger": "Niger", "senegal": "Senegal", "togo": "Togo", "benin": "Benin", "guinea-bissau": "Guinea-Bissau"}


def load(rel: str) -> list[dict]:
    return json.loads((ROOT / "data" / rel).read_text(encoding="utf-8"))["rows"]


def daily_average(sales: list[tuple[str, float]], year: int, until: str) -> float | None:
    """Every day from 1 January to `until` at the rate then in force. None if no rate was in force on 1 January."""
    day, end = date(year, 1, 1), date.fromisoformat(until)
    before = [r for d, r in sales if d <= day.isoformat()]
    if not before:
        return None
    on = dict(sales)
    rate, total, n = before[-1], 0.0, 0
    while day <= end:
        rate = on.get(day.isoformat(), rate)
        total, n, day = total + rate, n + 1, day + timedelta(days=1)
    return round(total / n, 2)


def one_year(sales: list[tuple[str, float]]) -> dict:
    now = [s for s in sales if s[0][:4] == str(YEAR)]
    then = [s for s in sales if s[0][:4] == str(YEAR - 1)]
    low, high = min(now, key=lambda s: s[1]), max(now, key=lambda s: s[1])
    return {
        "end_before": {"date": then[-1][0], "rate": then[-1][1]} if then else None,
        "end": {"date": now[-1][0], "rate": now[-1][1]},
        "change": round(now[-1][1] - then[-1][1], 2) if then else None,
        "average_before": daily_average(sales, YEAR - 1, f"{YEAR - 1}-12-31"),
        "average": daily_average(sales, YEAR, CUTOFF),
        "low": {"date": low[0], "rate": low[1]},
        "high": {"date": high[0], "rate": high[1]},
        "sales": len(now),
    }


def build() -> dict:
    markets = []
    for slug, (name, currency, cur, publisher, measure) in MARKETS.items():
        rows = [r for r in load(f"{slug}/tbill_auctions.json") if r.get("value_date") and r["value_date"] <= CUTOFF and r.get("kind") in (None, "primary")]
        rate = (lambda r: r.get("stop_rate")) if slug == "nigeria" else (lambda r: r.get("weighted_avg_rate"))
        sales = sorted({(r["value_date"], round(rate(r), 4)) for r in rows if r["tenor"] == 364 and rate(r)})
        assert len({d for d, _ in sales}) == len(sales), f"{slug}: two one-year rates on one day"
        both = [r for r in rows if r["value_date"][:4] == str(YEAR) and r.get(f"offered_{cur}_m") and r.get(f"received_{cur}_m") is not None]
        days: dict[str, list[float]] = {}
        for r in both:
            d = days.setdefault(r["value_date"], [0, 0])
            d[0] += r[f"offered_{cur}_m"]
            d[1] += r[f"received_{cur}_m"]
        offered, received = sum(v[0] for v in days.values()), sum(v[1] for v in days.values())
        last = max((r for r in rows if r["tenor"] == 364 and rate(r)), key=lambda r: r["value_date"])
        markets.append({
            "slug": slug, "country": name, "currency": currency, "publisher": publisher, "measure": measure, "source": last["source"],
            **one_year(sales),
            "demand": {"offered_m": round(offered, 1), "received_m": round(received, 1), "cover_pct": round(received / offered * 100, 1),
                       "auctions": len(days), "short": sum(v[1] < v[0] for v in days.values())} if offered else None,
        })
    markets.sort(key=lambda m: -m["end"]["rate"])
    waemu = []
    raw = [r for r in load("waemu/auctions.json") if r["instrument"] == "BAT" and r["months"] == 12 and r["weighted_yield"] and (r["accepted_xof_m"] or 0) > 0 and r["operation_date"] <= CUTOFF]
    for slug, name in WAEMU.items():
        mine: dict[str, dict] = {}
        for r in sorted((r for r in raw if r["country"] == slug), key=lambda r: (r["operation_date"], r["accepted_xof_m"])):
            mine[r["operation_date"]] = r  # the largest line when a day has more than one
        sales = [(d, r["weighted_yield"]) for d, r in sorted(mine.items())]
        if any(d[:4] == str(YEAR) for d, _ in sales):
            waemu.append({"slug": slug, "country": name, "source": mine[sales[-1][0]]["source"], **one_year(sales)})
    waemu.sort(key=lambda m: -m["end"]["rate"])
    return {
        "report": f"What Africa paid to borrow in {YEAR}", "cutoff": CUTOFF, "year": YEAR,
        "compiled_by": "Afronomics (afronomicsfeed.com)",
        "markets": markets, "waemu": waemu,
        "sales_read": sum(m["sales"] for m in markets) + sum(m["sales"] for m in waemu),
    }


def main() -> int:
    made = json.dumps(build(), ensure_ascii=False, indent=1) + "\n"
    if "--check" in sys.argv:
        same = OUT.exists() and OUT.read_text(encoding="utf-8") == made
        print("the report matches the auction files" if same else "the report differs from the auction files")
        return 0 if same else 1
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(made, encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
