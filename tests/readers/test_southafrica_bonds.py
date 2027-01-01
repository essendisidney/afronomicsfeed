"""South Africa: the National Treasury's fixed-rate auction workbooks (the real files, new .xlsx and old .xls)."""

from datetime import datetime
from pathlib import Path

import pytest

import southafrica_bonds as za

FIXTURES = Path(__file__).parent / "fixtures" / "southafrica_bonds"
URL = "https://investor.treasury.gov.za/x/Fixed-rate%20bond%20auctions%20-%20{}"


def book(name, year):
    return URL.format(year), (FIXTURES / name).read_bytes()


@pytest.fixture(scope="module")
def new():
    return za.read([book("za_2026-27.xlsx", "2026-27.xlsx")])[0]


def test_latest_workbook(new):
    assert len(new) == 78
    r = next(r for r in new if (r["auction_date"], r["bond"]) == ("2026-04-07", "R2037"))
    assert (r["clearing_yield"], r["best_bid"], r["worst_bid"]) == (9.28, 9.19, 9.4)
    assert (r["allocated_zar_m"], r["received_zar_m"], r["bid_cover"], r["bids"]) == (850, 4225, 4.97, 37)
    assert (r["coupon"], r["maturity_year"], r["years_to_maturity"], r["settlement_date"]) == (8.5, 2037, 11, "2026-04-10")


def test_dates_carry_across_an_auctions_columns(new):
    assert sorted(r["bond"] for r in new if r["auction_date"] == "2026-04-14") == ["R2033", "R2044", "R2053"]


def test_a_clearing_yield_outside_the_bids_is_refused(new):
    assert all(r["best_bid"] <= r["clearing_yield"] <= r["worst_bid"] for r in new)
    assert za.result("2026-01-06", None, "R2037", 8.5, 2037, 1e9, 3e9, 9.88, 3.0, 9.0, 9.22) is None


def test_bid_cover_must_agree():
    assert za.result("2026-01-06", None, "R2037", 8.5, 2037, 1e9, 3e9, 9.1, 3.0, 9.0, 9.22)
    assert za.result("2026-01-06", None, "R2037", 8.5, 2037, 1e9, 3e9, 9.1, 4.0, 9.0, 9.22) is None


def test_old_workbook_holds_fractions_and_text_dates():
    rows, _ = za.read([book("za_2013-14.xls", "2013-14.xls")])
    r = next(r for r in rows if (r["auction_date"], r["bond"]) == ("2013-04-02", "R2023"))
    assert r["clearing_yield"] == 6.76 and r["allocated_zar_m"] == 350


def test_dates_outside_the_workbooks_year_are_refused():
    rows, refused = za.read([book("za_2026-27.xlsx", "2025-26.xlsx")])
    assert rows == [] and refused == 78


def test_bond_names():
    assert [za.bond_name(v) for v in ("R'186", "186", 186.0, "R2037", None)] == ["R186", "R186", "R186", "R2037", None]
    assert za.iso(datetime(2026, 4, 7)) == za.iso("7 April 2026") == "2026-04-07"


def test_only_the_treasurys_own_workbooks_are_followed():
    html = (
        '<a href="Fixed-rate%20bond%20auctions%20-%202026-27.xlsx">new</a>'
        '<a href="/Debt/Fixed-rate bond auctions - 2013-14.xls">old</a>'
        '<a href="https://evil.example/Fixed-rate%20bonds.xlsx">other host</a>'
        '<a href="http://investor.treasury.gov.za/Fixed-rate.xlsx">plain http</a>'
        '<a href="javascript:alert(1)//Fixed-rate.xlsx">script</a>'
        '<a href="//investor.treasury.gov.za.evil.example/Fixed-rate.xlsx">look-alike</a>'
    )
    urls = za.workbook_urls(html)
    assert len(urls) == 2
    assert all(u.startswith("https://investor.treasury.gov.za/") for u in urls)
