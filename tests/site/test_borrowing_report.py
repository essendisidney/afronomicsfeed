"""The 2026 borrowing report: its frozen numbers follow from the auction rules, and its words match its numbers."""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

import borrowing_report as br  # noqa: E402

R = json.loads(br.OUT.read_text(encoding="utf-8"))
M = {m["slug"]: m for m in R["markets"]}
W = {m["slug"]: m for m in R["waemu"]}


def test_daily_average_weighs_days_not_sales():
    sales = [("2024-12-31", 10.0), ("2025-07-02", 20.0)]  # 182 days at 10, 183 at 20
    assert br.daily_average(sales, 2025, "2025-12-31") == round((182 * 10 + 183 * 20) / 365, 2)
    assert br.daily_average([("2025-02-01", 5.0)], 2025, "2025-12-31") is None


def test_every_market_paid_less_on_average_and_four_ended_dearer():
    assert len(M) == 10 and all(m["average"] < m["average_before"] for m in M.values())
    assert {s for s, m in M.items() if m["change"] > 0} == {"egypt", "tanzania", "southafrica", "nigeria"}
    assert {s for s, m in M.items() if -0.25 <= m["change"] < 0} == {"uganda", "mozambique", "kenya"}
    falls = sorted(M.values(), key=lambda m: m["average"] - m["average_before"])
    assert [falls[0]["slug"], falls[1]["slug"], falls[-1]["slug"]] == ["malawi", "ghana", "southafrica"]
    ends = sorted(M.values(), key=lambda m: m["end"]["rate"])
    assert (ends[0]["slug"], ends[-1]["slug"]) == ("tanzania", "egypt")


def test_the_four_stories():
    assert M["malawi"]["change"] == -10.0 and M["malawi"]["high"]["date"] == "2026-03-17"
    assert M["zambia"]["low"]["rate"] == M["zambia"]["end"]["rate"] == 10.0
    assert M["kenya"]["low"]["rate"] < M["kenya"]["end"]["rate"] < M["kenya"]["end_before"]["rate"]
    assert M["uganda"]["low"]["date"] < M["uganda"]["high"]["date"] and abs(M["uganda"]["change"]) < 0.25


def test_demand():
    d = {s: m["demand"] for s, m in M.items() if m["demand"]}
    assert len(d) == 7 and [s for s, x in d.items() if x["cover_pct"] < 100] == ["mozambique"]
    assert max(d, key=lambda s: d[s]["cover_pct"]) == "nigeria"


def test_cfa_franc_area():
    assert len(W) == 6
    assert W["senegal"]["end"]["rate"] > 2 * W["cote-divoire"]["end"]["rate"]
    assert W["togo"]["sales"] == 1 and W["niger"]["sales"] == 4
    assert max(m["end"]["date"] for m in W.values()) == "2026-11-11"
