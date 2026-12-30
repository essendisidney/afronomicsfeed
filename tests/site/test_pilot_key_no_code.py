"""A pilot key must say how to use it without code (D-041).

The only pilot who ever used a key (30 Oct 2026) signed in on /downloads and took full-history CSVs; nobody has used
one with an API header. So the key email (lib/billing/pilot-mail.ts) and the form's success screen
(components/billing/PilotForm.tsx) put the /downloads route first, from one shared sentence, and keep the API second.
"""

from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PILOT = (ROOT / "lib/billing/pilot.ts").read_text()
MAIL = (ROOT / "lib/billing/pilot-mail.ts").read_text()
FORM = (ROOT / "components/billing/PilotForm.tsx").read_text()
SESSION = (ROOT / "app/downloads/session/route.ts").read_text()
DOWNLOADS = (ROOT / "app/downloads/page.tsx").read_text()


def test_shared_line_names_the_downloads_route():
    assert 'export const DOWNLOADS_PATH = "/downloads";' in PILOT
    assert "export const PILOT_NO_CODE_LINE" in PILOT
    assert "SESSION_HOURS" in PILOT  # the hours come from the session itself, not a copy


def test_email_puts_no_code_before_the_api_header():
    body = MAIL[MAIL.index("export async function emailPilotKey") :]
    assert "PILOT_NO_CODE_LINE" in body and "DOWNLOADS_PATH" in body
    assert body.index("PILOT_NO_CODE_LINE") < body.index("Authorization: Bearer")
    assert "Information, not advice." in body


def test_success_screen_puts_no_code_before_the_api_header():
    done = FORM[FORM.index("function PilotDone") :]
    assert "href={DOWNLOADS_PATH}" in done
    assert done.index("No code needed") < done.index("Authorization: Bearer")


def test_downloads_accepts_a_pilot_key():
    # Sign-in checks any live key with af_api_key_use (trial keys included) and the page says pilots can use it.
    assert "af_api_key_use" in SESSION
    assert "With a pilot, Analyst or Team and API key" in DOWNLOADS


def test_success_screen_fits_a_phone():
    # The curl line used whitespace-pre, which made the page 534 px wide at 390 px (checked in a browser, 30 Dec 2026).
    done = FORM[FORM.index("function PilotDone") :]
    assert "whitespace-pre-wrap break-all" in done
    assert "overflow-x-auto whitespace-pre " not in done
