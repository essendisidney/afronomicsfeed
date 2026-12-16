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
