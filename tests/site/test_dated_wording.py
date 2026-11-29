"""Published items never say "today" where a date belongs.

A brief or Receipt stays on the site for months. Its headline, summary, teaser and "file for" lines are shown on Today,
in lists and in link previews, so a word like "today" or "this week" is true for one day and wrong after it: the
Quickmart brief of 30 October still said the offer "closes at 5pm today" on 29 November. These lines must carry the
date instead ("closes at 5pm on 30 October").

Evergreen sayings that are true on any day (advice such as "money you need tomorrow") are allowed by file and field in
ALLOWED below, each with its reason.
"""

import re
from pathlib import Path

import pytest
import yaml

ROOT = Path(__file__).resolve().parents[2]

FIELDS = ("title", "summary", "teaser", "fileFor", "soWhat", "dek", "subtitle")
RELATIVE = re.compile(
    r"\b(today|tonight|tomorrow|yesterday|this (?:morning|afternoon|evening|week)|next week|last week)\b",
    re.I,
)

# (path, field): why the wording is true on any day.
ALLOWED = {
    ("content/explainers/learn-money-market-funds.md", "soWhat"): "general advice about access to cash, not a dated event",
    ("content/briefs/when-the-tbill-result-notice-posts.md", "summary"): "describes a weekly routine, not one week's result",
}


def frontmatter(path: Path) -> dict:
    m = re.match(r"^---\n(.*?)\n---\n", path.read_text(encoding="utf-8"), re.S)
    return yaml.safe_load(m.group(1)) if m else {}


def items():
    for path in sorted((ROOT / "content").rglob("*.md")):
        fm = frontmatter(path)
        if not isinstance(fm, dict):
            continue
        rel = path.relative_to(ROOT).as_posix()
        for field in FIELDS:
            value = fm.get(field)
            for text in value if isinstance(value, list) else [value]:
                if isinstance(text, str):
                    yield rel, field, text


def test_no_undated_time_words_in_published_lines():
    problems = []
    for rel, field, text in items():
        if (rel, field) in ALLOWED:
            continue
        m = RELATIVE.search(text)
        if m:
            problems.append(f'{rel} {field}: "{m.group(0)}" in "{text[:90]}". Use the date instead.')
    assert not problems, "\n".join(problems)


@pytest.mark.parametrize("key", sorted(ALLOWED))
def test_allowed_entries_still_exist(key):
    """An allowance for a file or field that no longer has the wording should be removed, not left to excuse new text."""
    rel, field = key
    path = ROOT / rel
    assert path.exists(), f"{rel} is gone; drop it from ALLOWED"
    value = frontmatter(path).get(field)
    texts = value if isinstance(value, list) else [value]
    assert any(isinstance(t, str) and RELATIVE.search(t) for t in texts), f"{rel} {field} no longer needs an allowance"
