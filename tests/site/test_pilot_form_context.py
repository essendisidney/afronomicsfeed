"""The pilot form asks two optional questions (firm website, intended use) so the desk can judge a request.

Pins: the fields are optional and do not reuse the honeypot name `website`; /api/pilot reads them with a length cap,
flattens them to one line, and carries them into the lead message, the deal note and the desk email.
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FORM = (ROOT / "components/billing/PilotForm.tsx").read_text()
ROUTE = (ROOT / "app/api/pilot/route.ts").read_text()


def test_form_fields_are_optional_and_not_the_honeypot():
    for name in ("firm_url", "use"):
        tag = re.search(rf'<(?:input|textarea)[^>]*name="{name}"[^>]*>', FORM).group(0)
        assert "required" not in tag
        assert "maxLength=" in tag
        assert f'{name}: form.get("{name}")' in FORM
    assert 'name="website" tabIndex={-1}' in FORM  # honeypot unchanged


def test_route_caps_flattens_and_records_them():
    assert 'str("firm_url", 200)' in ROUTE and 'str("use", 300)' in ROUTE
    assert "replace(/\\s+/g, \" \")" in ROUTE
    assert "${localText}${aboutText}`" in ROUTE  # lead message
    assert "${aboutText}${webmail" in ROUTE  # deal note
    assert "p.aboutText" in ROUTE  # desk email
