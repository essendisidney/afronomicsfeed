"""CBK's Dec 2026 site redesign: bond result notices and weekly bulletins are now listed through admin-ajax.php."""

import eurobonds as eb
import kenya_bonds as kb

OLD = "https://www.centralbank.go.ke//uploads/historical_treasury_bond_results/897831540_RESULTS%20FXD1-2019-015%20AND%20SDB1-2011-030%20DATED%2023-11-2026.pdf"
NEW = "https://centralbank.go.ke/wp-content/uploads/statistics/897831540_RESULTS-FXD1-2019-015-AND-SDB1-2011-030-DATED-23-11-2026.pdf"


def test_a_moved_notice_keeps_its_signature():
    assert kb.signature(OLD) == kb.signature(NEW)
    assert kb.signature(NEW) != kb.signature("https://centralbank.go.ke/wp-content/uploads/media/RESULTS-FXD1-2020-015-DATED-14-12-2026-1.pdf")


def test_wanted_keeps_results_and_drops_bills_and_adverts():
    assert kb.wanted(NEW, "RESULTS FXD1-2019-015 AND SDB1-2011-030 DATED 23-11-2026")
    assert not kb.wanted("https://centralbank.go.ke/x/ADVERT1-2009-15.pdf", "ADVERT1-2009-15")
    assert not kb.wanted("https://centralbank.go.ke/x/Results-2193-91-dated-02.01.2017.pdf", "Results 2193-91 dated 02.01.2017")


ROWS = (
    '<tr class="document-row"><td class="px-4">11-12-2026</td><td><a href="https://centralbank.go.ke/wp-content/uploads/'
    'documents/Weekly-CBK-Bulletin-December-11-2026.pdf" target="_blank">View</a></td><td><a href="https://centralbank.go.ke/'
    'wp-content/uploads/documents/Weekly-CBK-Bulletin-December-11-2026.pdf" download>Download</a></td></tr>'
    '<tr class="document-row"><td class="px-4">04-12-2026</td><td><a href="https://centralbank.go.ke/wp-content/uploads/'
    'documents/Weekly-CBK-Bulletin-4-December-2026-3.pdf">View</a></td></tr>'
    '<tr><td colspan="3">Loading documents...</td></tr>'
)


def test_bulletin_rows_by_week():
    assert eb.document_rows(ROWS) == {
        "2026-12-11": "https://centralbank.go.ke/wp-content/uploads/documents/Weekly-CBK-Bulletin-December-11-2026.pdf",
        "2026-12-04": "https://centralbank.go.ke/wp-content/uploads/documents/Weekly-CBK-Bulletin-4-December-2026-3.pdf",
    }


def test_no_parent_id_means_no_request():
    assert eb.cbk_documents("<html>no table here</html>") == {}


# T-bill result notices moved the same way in the Dec 2026 redesign.
import kenya_tbills as kt  # noqa: E402

OLD_BILL = "https://www.centralbank.go.ke/uploads/91_day_historical_treasury_bill_results/1154080067_RESULTS%202660-091%202634-182%202589-364%20DATED%2015-12-2025.pdf"
OTHER_FOLDER = "https://www.centralbank.go.ke/uploads/364_day_historical_treasury_bill_results/55501_RESULTS%202660-091%202634-182%202589-364%20DATED%2015-12-2025.pdf"
NEW_BILL = "https://centralbank.go.ke/wp-content/uploads/statistics/1154080067_RESULTS-2660-091-2634-182-2589-364-DATED-15-12-2025.pdf"


def test_a_moved_bill_notice_is_recognised_as_read():
    assert kt.signature(OLD_BILL) == kt.signature(NEW_BILL) == kt.signature(OTHER_FOLDER)


def test_new_bill_names_still_give_value_date_and_issues():
    name = "1154080067_RESULTS-2660-091-2634-182-2589-364-DATED-15-12-2025.pdf"
    assert kt.value_date_from_name(name) == "2025-12-15"
    assert kt.value_date_from_name("RESULTS 2660-091 DATED 15-12-2025.pdf") == "2025-12-15"


def test_bot_check_is_named():
    page = "You are being redirected... Javascript is required. Please enable javascript before you are allowed to see this page."
    assert kb.blocked(page)
    assert not kb.blocked("<html>" + "x" * 5000 + "</html>")


def test_only_https_links_on_cbks_own_site_are_followed():
    # Security review 18 Dec 2026: the admin-ajax rows are third-party HTML; their links are fetched and published.
    assert kb.cbk_url(NEW)
    assert kb.cbk_url("https://www.centralbank.go.ke/uploads/x.pdf")
    assert not kb.cbk_url("http://centralbank.go.ke/x.pdf")
    assert not kb.cbk_url("javascript:alert(1)//.pdf")
    assert not kb.cbk_url("https://centralbank.go.ke.example.com/x.pdf")
    assert not kb.cbk_url("https://169.254.169.254/latest/x.pdf")
    rows = ROWS + '<tr><td>18-12-2026</td><td><a href="https://example.com/Weekly-CBK-Bulletin.pdf">View</a></td></tr>'
    assert "2026-12-18" not in eb.document_rows(rows)
