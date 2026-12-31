# UI/UX audit — Afronomics Feed (October 2026, weekly pass 1)

**Scope.** 16 pages at 390px (phone) and 1280px (desktop), light and dark: `/`, `/pricing`, `/licensing`,
`/data/frontier-local-debt`, `/markets/bonds`, `/markets/bonds/kenya`, `/markets/bonds/waemu`, `/east-africa`,
`/developers`, `/data-api`, `/thank-you`, `/rates/kenya`, `/markets/kenya-tbills`, `/weekly`, `/status`, `/desk`
(the desk with the dev-only `preview-empty` key, in `next dev`).

**Method.** Production build (`next build && next start`), Playwright (Chromium) full-page screenshots, axe-core 4.10
(WCAG 2.0/2.1 A and AA plus best practice) on every page, width and theme, a tap-target scan (interactive elements
under 44px tall, inline text links exempt), a horizontal-overflow check (`scrollWidth`), CLS and LCP from
`PerformanceObserver`, a keyboard walk (Tab order and focus styles) and a phone-menu walk.

**Who it is for.** Institutional buyers (fund managers, DFIs, bank treasuries) who decide in seconds whether a data
source is serious, and African readers on phones. Ranking is by impact on **trust** (do the numbers look sourced,
dated, maintained?) and **conversion** (can an institution find the pilot and the price from anywhere?).

Screenshots live in the session scratchpad, `…/scratchpad/uiux/`: `before-<page>-<width>[-dark].png` (baseline, before
this pass) and `after-<page>-<width>[-dark].png`. Raw axe and metrics: `before-audit.json`, `after-audit.json`.
Phone menu: `before-menu-390.png`, `after-menu-390.png`.

## Baseline in numbers

| Check | Before | After |
| --- | --- | --- |
| axe violations, all 64 page × width × theme runs | every run failed `landmark-one-main` and `region` (up to 43 nodes on /pricing); 15 of 16 pages failed `landmark-no-duplicate-banner` and `landmark-unique`; `scrollable-region-focusable` on /pricing, /licensing, /developers; `empty-table-header` on /rates/kenya | only `landmark-complementary-is-top-level` (best practice) on `/` and `/east-africa`; no WCAG A/AA failures |
| Horizontal scroll at 390px | none (scrollWidth 390 on all 16) | none (390 on all 16) |
| CLS | 0.000 everywhere | 0.000 everywhere |
| LCP (local) | 0.1–0.4s static pages; 1.7–2.2s on `/weekly` and `/rates/kenya` (server-rendered, LCP is a text block) | unchanged |
| Tap targets under 44px, phone (e.g. `/pricing`) | 57 | 24, mostly 18px checkboxes inside 44px labels and inline source links |
| Colour contrast (axe) | no failures | no failures (one introduced and fixed in this pass: tinted badges) |

## Findings, ranked

Each: what is wrong, where, evidence, fix, status.

### 1. No institutional path in the header; "start a pilot" was two to four taps away on a phone
*Conversion.* The only header call to action was "Get Pro" (the reader plan), hidden below 640px. On a phone the
header showed "Search" and "Menu" only; the menu was a flat list of 20 links with "Get Pro" last and no pilot,
pricing, API or licensing entry. An institutional buyer landing on a bond page from search could not find the pilot.
Evidence: `before-header-390.png`, `before-menu-390.png`, `before-home-1280.png`.
**Fix (done):** a persistent accent "Start a 30-day pilot" in the header on every page and width ("Free pilot" on
phones, "Start a pilot" 640–1279px), linking to the pilot form (`institutionalPilot.href`) and tagged
`data-track="pricing_cta_click"`. "Pricing" sits in the section bar on desktop. The phone menu now opens with a
"For funds, banks and DFIs" block (pilot button, Pricing, Data API, Licensing, For institutions), then "Markets and
data", then "For readers" (utility links, Newsletter, Reader plans). Reader navigation is unchanged in content and
order. Evidence: `after-menu-390.png`, `after-pricing-1280.png`.

### 2. Wide tables were unreadable on phones
*Trust.* Comparison and data tables scrolled sideways with no hint that columns were hidden and with the row
label scrolling away, so a reader saw numbers without knowing which bond or plan they belonged to. Worst cases:
the pricing plan comparison (row labels broke into one word per line, the last plan column was cut off), the
`/rates/kenya` comparison ("After tax" and "Money tied up" off-screen behind a decorative bar column), the
frontier-debt coverage table ("Bill auctions" column cut), `/licensing` datasets (three `nowrap` columns).
Evidence: `before-pricing-390.png`, `before-rates_kenya-390.png`, `before-data_frontier-local-debt-390.png`.
**Fix (done):** every scrolling `.data-table` now shows a soft edge while columns are off-screen and, below 640px,
pins its first column (with a hairline) so the label stays put. New `components/ui/DataTable.tsx`: `TableScroll`
(labelled, keyboard-focusable scroll region) and `DataTable` with `mobile="cards"` (one card per row on phones).
Applied: pricing comparison (row headers, sr-only "Included" / "Not included" for ✓ and —), licensing datasets
(cards) and local prices, status lists (cards, with status badges) and publication-delay table, `/rates/kenya`
(bar column hidden on phones so the figures show). All other `overflow-x-auto > .data-table` tables (about 80)
inherit the pinned column and edge shadow from `app/globals.css` without code changes.
Evidence: `after-pricing-390.png`, `after-rates_kenya-390.png`, `after-status-390.png`, `after-licensing-390.png`.

### 3. No `<main>` landmark; header announced twice
*Trust, accessibility.* axe flagged every page: no main landmark, all content outside landmarks (`region`, up to 43
nodes), and two "banner" landmarks (the site header, plus the page header that counted as a banner because no
`<main>` wrapped it). Screen-reader users could not jump to content; the skip link targeted a plain `div`.
**Fix (done):** `SiteChrome` wraps content in `<main id="main">`; the site header is labelled "Site". axe now
reports no landmark failures except one best-practice rule (see remaining work).

### 4. Anchor links to the pilot form landed under the sticky header
*Conversion.* "Request a 30-day pilot" and "Free 30-day pilot" links point at `#pilot`; the sticky header (57px
phone, 102px desktop) covered the form's heading, and only some sections had `scroll-mt-24`.
**Fix (done):** `scroll-padding-top` on `html` (4.5rem phone, 7rem desktop) so every anchor clears the header; the 28
ad-hoc `scroll-mt-24` utilities were removed so offsets do not double up.

### 5. Form focus was nearly invisible
*Accessibility, conversion.* The pilot, invoice, subscribe, alert, search and desk forms (16 files) use
`outline-none` and show focus only as a faint ring or border colour change. Keyboard users lose their place in the
form that matters most.
**Fix (done):** every focused text field, select and textarea gets the site's 2px accent outline (light and dark),
from one rule in `globals.css`.

### 6. Tap targets below 44px across the chrome
*Phones.* Footer links (16–20px tall, ~70 links in one long column), the footer legal row (16px), section "Open →"
links (31px), citation chips (35px), survey and feedback chips (28px), pilot-form checkboxes (13px), FAQ rows
(27px), header "Search"/"Menu" (33px).
Evidence: `before-audit.json` → `small` per page.
**Fix (done):** 44px minimum on phones for all of these (relaxing to the original size from 640px, where pointers are
the norm); footer becomes two columns on phones (the long Data list spans both); checkboxes and radios are 18px
with the whole 44px label as the target; header search is a 44px icon button.

### 7. Dark mode: inverted "ink" tiles became pale slabs
*Trust (looks unfinished).* `bg-ink text-paper` tiles invert in dark mode: the CSV download tiles (`/markets/bonds/*`,
`/markets/kenya-bonds`, `/markets/kenya-tbills`), the "Request a 30-day pilot" tile on `/markets/bonds`, and the
code samples on `/data-api` became light-grey blocks on a dark page.
Evidence: `before-markets_bonds_kenya-390-dark.png`, `before-data-api-1280-dark.png`.
**Fix (done):** new `ActionTile` (in `components/ui/Card.tsx`) on the night palette with a hairline ring, so it stays
a dark tile in both themes; code samples use night too. Also: Tailwind's `dark:` variant followed only the OS
setting, not the site's theme toggle — now it follows the toggle (`@custom-variant dark`).

### 8. Inconsistent buttons, cards and badges
*Trust.* Primary actions were `bg-ink` on one form and `bg-forest` on the next, 36–48px tall, in 12.5–14px text;
cards used four paddings; status was plain coloured text on `/status` and a tinted pill on `/pricing`.
**Fix (done, partly applied):** `components/ui/Button.tsx` (`primary`, `accent`, `secondary`, `night`; 44px on
phones), `Card.tsx` (`default`, `emphasis`, `muted`, plus `ActionTile`), `Badge.tsx` (neutral, accent, up, down,
warn; coloured text on the plain surface so 11px text passes 4.5:1), `Stat.tsx` (`Stat`, `StatGroup`; tabular figures,
source line under the number). Applied to the pilot and invoice forms, institutional buy buttons, reader-plan
buttons, pricing cards, status page. Not yet applied site-wide (see remaining work).

### 9. Empty states read as broken on the home page
*Trust.* When an upstream feed misses an hour, the home page shows several bare modules in a row ("Series did not
load this hour", "The rate feed did not respond this hour", "No publisher headlines in this window") and the FX tape
disappears. On a first visit an institution reads this as a broken product. (In this sandbox no external feed is
reachable, so the screenshots exaggerate it; in production it happens only on a failed hour.)
Evidence: `before-home-1280.png` (right column).
**Fix (not done):** hide a module whose data failed, or collapse failures into one quiet line ("Three feeds did not
update this hour — see data status"), linking to `/status`.

### 10. Reader-plan and institutional pricing share one page without a clear split on phones
*Conversion.* `/pricing` runs USD institutional tiers, two forms, an FAQ, KES reader tiers, a comparison table and
three essays in one 11,000px column on a phone. The in-page chips help but scroll away.
**Fix (partly done):** chips are now 44px; the comparison table reads on a phone. **Next:** a sticky two-tab switch
("Institutions" / "Readers") on phones, and move the invoice form behind a disclosure under the pilot form.

### Other observations (lower impact)
- **Trust signals near numbers are strong**: source line, compiled-by, dates and "Information, not advice" sit under
  nearly every figure block, and `/status` publishes lateness openly. Keep this pattern; the new `Stat` has a
  `source` slot for it.
- **`/thank-you` without parameters** ("No payment was taken") is a dead end with two text links; add the pilot
  and reader-plan buttons.
- **Breadcrumb links** are 21px tall; acceptable under WCAG 2.5.8 (spacing exception) but small for thumbs.
- **Chart legibility**: the bank-rates and bond-history charts at 390px have 8–9px axis labels (`/rates/kenya`,
  `/markets/bonds/kenya`); raise to 11px and drop every other tick on phones.
- **Performance**: no layout shift anywhere; one CSS file; no raster images on most pages. `/weekly` loads a
  1200×630 chart PNG at 358px wide without `loading="lazy"`; `/weekly` and `/rates/kenya` LCP (1.7–2.2s locally) is
  server render time, worth caching.
- **Focus order** is logical (skip link, logo, search, utilities, pilot, sections); focus outline is 2px accent.

## What changed in code (this pass)

- `components/layout/Header.tsx`, `components/layout/Footer.tsx`, `components/layout/SiteChrome.tsx`,
  `components/brand/Wordmark.tsx` — navigation, landmark, tap targets.
- New `components/ui/Button.tsx`, `Card.tsx`, `Badge.tsx`, `Stat.tsx`, `DataTable.tsx`.
- `app/globals.css` — dark variant, field focus, scroll padding, phone tables, checkbox size, row headers.
- `app/pricing`, `app/licensing`, `app/status`, `app/rates/kenya`, `app/markets/bonds`, `app/markets/kenya-bonds`,
  `app/markets/kenya-tbills`, `app/data-api`, `app/developers`, `components/bonds/BondMarketView.tsx`,
  `components/data/HealthList.tsx`, `components/data/parts.tsx`, `components/billing/*`, `components/ui/CiteBlock.tsx`,
  `CopyCitation.tsx`, `MicroSurvey.tsx`, `PageFeedback.tsx`.
- No prices, figures or claims changed. Copy edits: CSV tile title "CSV download" → "The table as CSV" (the
  kicker already said "Download"); menu group labels; header CTA labels.

## Remaining for the next weekly pass

1. Home empty states (finding 9).
2. `/pricing` phone tabs for Institutions / Readers (finding 10).
3. Roll `Button`, `Card`, `Badge`, `Stat` out to the remaining pages (31 hand-rolled `bg-ink` buttons and tiles, and
   5 remaining `rounded-full border border-rule px-3 py-1` chips under 44px on phones).
4. Convert the remaining `<aside>` blocks inside `<main>` to sections, or accept the best-practice warning.
5. Chart axis labels on phones; lazy-load the weekly chart.
6. `/thank-you` dead end.
7. Add a Playwright check to CI: `scrollWidth <= 390` and axe on the 16 pages above, so regressions are caught.

---

# Weekly pass 2: 15 October 2026 (ISO week 42, slice m–r)

**Scope.** (a) Header, phone menu and tab bar, footer, Today, `/pricing` (with `#pilot` and the pilot form),
`/data/frontier-local-debt`, `/markets/bonds`. (b) Pages changed in the last 7 days, led by `/receipts`, the Receipt
page (`/receipts/2026-10-14-quickmart-ipo`, a draft shown on preview builds), `/record`, `/pack`, `/for-institutions`,
`/registry`, `/compare`, `/casebook`. (c) This week's slice: `/markets/*`, `/morning`, `/numbers`, `/pack`, `/pricing`,
`/rates/*`, `/record`, `/receipts`, `/registry`, `/reference`. All at 390px and 1280px, light and dark, on a production
build (`next build`, `SUPABASE_URL` pointed at a dead port, as in CI), read as an institutional buyer and as a Kenyan
reader on a phone. (d) `scripts/site-qa.mjs` with its speed pass.

Screenshots: session scratchpad, `…/scratchpad/uiux-2026-10-15/` (`before-<page>-<width>[-dark].png`,
`after-…`, plus `before-menu-390.png` / `after-menu-390.png`).

## Baseline

| Check | Before | After |
| --- | --- | --- |
| Site QA (64 pages × 4 variants, 938–1,079 links) | **FAIL**: `/registry` largest content 2,856 ms on slow 4G (budget 2,500) | **PASS** (`/registry` 1,716 ms, shift 0.016) |
| `/registry` HTML | 1.39 MB (412 rows, each with an evidence tag) | 0.46 MB (100 rows a page) |
| `/registry` at 390px | 45,353px tall | 13,498px |
| `/compare` at 390px | 17,376px (figures broke as "KES 75.27 / bn") | 13,897px |
| Footer at 390px | fifth column alone on the left, half the width | spans both columns, links in two |

## Findings, ranked (trust and conversion first)

1. **`/registry` failed the speed budget and was a 45,000px scroll on a phone.** Every one of 412 institutions was
   rendered at once. *Fixed:* 100 rows a page, A to Z, with numbered pages above and below the table (each page's
   name range in its label); the CSV and Excel downloads still give the full list. On a phone the kind chips sit in
   one sideways row and the downloads on their own line: wrapped, they re-flowed when the web font arrived late,
   which alone pushed layout shift to 0.102 once the page got faster.
2. **Stale and contradictory copy an institution would catch.** The Open reader tier promised "the DFI pipeline,
   signals" (both removed; `/signals` redirects to `/`); the app manifest still said "DFI pipelines"; `/markets/tbills`
   said "Every market's full record is a free download" while every download says "latest 12 months free; full
   history with a key". *Fixed* (removed or corrected; no price or figure changed).
3. **Timing overclaims.** "The moment they land / it lands" on `/pack`, `/for-institutions` (twice) and the
   `/markets/tbills` alert box: the data is read by scheduled jobs and `/status` publishes lateness. The Morning was
   "Africa's markets before 7am" on `/morning`, `/subscribe` and in search, but the job starts at 07:00 Nairobi, and
   Today and `/pricing` already said "before 07:30". *Fixed:* claims removed or reworded ("Get each result by alert");
   the Morning says "before 07:30" everywhere.
4. **Breadcrumbs disagreed with the navigation.** 78 pages began "Home /", 12 "Today /", and on a phone a Receipt's
   long title wrapped onto its own line behind a stray "/". *Fixed in `components/ui/Breadcrumbs.tsx`:* the first
   crumb is always "Today"; a current-page crumb over 28 characters (it repeats the h1) is hidden below 640px.
5. **Figures broke across lines in tables** ("KES 75.27 / bn" on `/compare`, `/registry` and other `.data-table`s on
   phones). *Fixed:* `td[data-num]` never wraps (`app/globals.css`); the table scrolls sideways as designed.
6. **Bond market cards on `/data/frontier-local-debt` mixed links and notes in one cramped row** (24px link targets,
   "CSV and API: latest 12 months free" wedged between links). *Fixed:* links on one row, 44px on phones (Source
   notice · CSV · API, then the full-history link), publisher and the free-tier note as one quiet line beneath.
7. **The lead chart's reference label ran through a bar** ("100%: the whole year's profit" over the 2023 bar on Today
   and the Receipt). *Fixed:* the label has a halo in the card colour (`components/charts/BarChart.tsx`).
8. **Tap targets under 44px** in this week's pages: `/morning` (Kiswahili, low-data and WhatsApp links, 14px tall),
   `/receipts` filter chips (36px). *Fixed* (44px on phones, as before from 640px).
9. **Footer on phones:** the fifth column (Company) sat alone in the left half under four paired columns. *Fixed:* an
   odd last column spans both phone columns with its links in two (176px shorter on every page).
10. **Smaller label and hierarchy fixes.** Phone menu "Pro" → "Reader plans"; the tab bar's "More" lights up while the
    menu is open; `/pricing` "Why this cheap" → "Why the price is low"; `/record` section headings used two weights
    (`font-serif` 600 and `t-h2`), now all `t-h2`; `/markets/bonds` Kenya card read "19 Oct 2026 / settles" under
    "Newest settlement", now "still to settle"; `/morning` title shortened to stay under 65 characters.

## Left, and why

- **Body font swaps in late on slow phones (known).** Archivo (`display: optional`) still arrives after first paint
  under the slow-4G profile and re-flows text: `/receipts` 0.058, `/rates/kenya` 0.078, `/registry` 0.016 after this
  pass. Font strategy is out of scope for this pass; the registry fix only removes the wrapping that amplified it.
- **USD approximations disagree:** Team reader plan is "About $49" on `/pricing` (`lib/site.ts`, hard-coded) and
  "about $45" on `/for-institutions` (computed from `KES_PER_USD = 129` in `lib/billing/ratecard.ts`). Prices and
  conversions are the founder's call; one source for both is the fix.
- **Draft Receipt on Today in preview builds.** Production hides drafts (`VERCEL_ENV`), so readers never see it, but
  every preview and this QA run show "Draft, not public" as Today's lead. Worth a production-like QA run with
  `AF_HIDE_DRAFTS=1` to see Today's real empty state.
- **`/reference` promises "Reply within the hour on a working day"**; everywhere else the desk says one working day.
  A service promise, not a layout defect: for the founder.
- **Breadcrumb links are 21px tall** (WCAG 2.5.8 spacing exception; QA does not count them). Raising them would add a
  44px row to every page head on phones; better done in the 7b redesign.
- **`/pricing` is still one 10,000px column on a phone** (previous pass, finding 10); the Institutions/Readers switch
  belongs with the 7b template work. `docs/rebuild/phase-7b-plan.md` does not exist yet on `main`.
- **Pinned first columns are wide on some phone tables** (`/receipts/<slug>` "Who gets the money", `/reference`
  definitions): the 8rem minimum plus long labels leaves one figure column visible. A per-table `mobile="cards"`
  (`components/ui/DataTable.tsx`) would read better.
- **`/data/frontier-local-debt` Kenya card lists two "30y" rows** (two different bonds of the same tenor) with no
  issue code; a buyer cannot tell them apart. Needs the bond name in the row (data shape), not a style change.

## Changed in code

`app/registry/page.tsx`, `components/ui/Breadcrumbs.tsx`, `app/globals.css`, `components/data/BondMarketCard.tsx`,
`components/charts/BarChart.tsx`, `components/layout/Footer.tsx`, `components/layout/Header.tsx`,
`app/morning/page.tsx`, `app/receipts/page.tsx`, `app/record/page.tsx`, `app/markets/bonds/page.tsx`,
`app/markets/tbills/page.tsx`, `app/pack/page.tsx`, `app/for-institutions/page.tsx`, `app/pricing/page.tsx`,
`app/subscribe/page.tsx`, `app/manifest.ts`, `lib/site.ts`, `lib/search.ts`.

Checks: `npx tsc --noEmit -p .`, `npx eslint` on changed files, `python3 -m pytest -q tests/site` (98 passed, 2
skipped), `next build`, `scripts/site-qa.mjs --serve` PASS including the speed pass.

---

# Weekly pass 3: 22 October 2026 (ISO week 43, slice s–z)

**Scope.** (a) Header, phone menu and tab bar, footer, Today, `/pricing` (with the pilot form), the pilot path
(`/data/frontier-local-debt#pilot`, `/thank-you`), `/data/frontier-local-debt`, `/markets/bonds`. (b) Pages changed in
the last 7 days, led by the Redesign v3 work (PR #216, 21 Oct): `components/home/FrontPage.tsx` (board, lead story,
story columns, tool tiles), `components/ui/ToolIcon.tsx`, `components/layout/SectionNav.tsx`, `app/(home)/page.tsx`,
`app/tools/page.tsx`, `app/globals.css`; plus `/markets/kenya-tbills` (and its calculator), the `/rates/kenya/*`
calculators, `/record`, `/morning`, `/markets/tbills`, `/markets/ipo-calculator`, `/for-institutions`, `/explainers`,
`/diaspora`, `/receipts`, `/legal/privacy`. (c) Slice s–z (the fourth of a–f, g–l, m–r, s–z): `/search`, `/status`,
`/stories`, `/subscribe`, `/sw`, `/thank-you`, `/tools`, `/topics`, `/trust`, `/weekly`, `/widgets`. All at 390px and
1280px, light and dark, on a production build with `SUPABASE_URL` pointed at a dead port. (d) The latest Site QA run on
`main` (run 39726693313, 22 Oct 05:12 UTC) passed; its artifact could not be downloaded from this sandbox, so
`scripts/site-qa.mjs --serve` was run locally.

Screenshots: session scratchpad, `…/scratchpad/uiux-2026-10-22/` (`before-…`, `after-…`, `week-…` for the pages of
(b) audited once, `before-menu-390.png` / `after-menu-390.png`).

## Baseline

| Check | Before | After |
| --- | --- | --- |
| Site QA (78 pages × 4 variants, 1,062 links) | PASS, but the two "dark" variants rendered **light** (finding 1) | PASS with real dark runs |
| axe WCAG A/AA, horizontal scroll at 390px | none on the 44 pages audited, both themes | none |
| Today at 390px | 7,257px; Tools block five rows of 90px tiles | 7,153px; five rows of 56px tiles |
| Phone menu: first sight of the pilot | below the fold, after reader links and the theme switch | first screen, under the five sections |

## Findings, ranked (trust and conversion first)

1. **The QA gate's dark runs were not dark.** The theme follows the reader's clock (`lib/theme.ts`), not
   `prefers-color-scheme`, so emulating the scheme did nothing: every daytime CI run checked light twice. *Fixed:*
   `scripts/site-qa.mjs` sets the theme the way a reader does (`af-theme` in localStorage) for each variant; noted in
   `docs/qa.md`. All 78 pages pass in true dark.
2. **The pilot fell below the fold of the phone menu again** (Redesign v3 ordered Sections, For readers, Theme, then
   the institutional block). *Fixed* (`components/layout/Header.tsx`): the "For boards, banks, SACCOs and funds" block
   follows the sections on phones; on desktop it stays in the right column and no longer stretches to the row height.
3. **Timing claims for the Morning drifted back to "7:00"** (`/morning` "In your inbox at 7:00" and its newsletter band,
   the `/subscribe` kicker, the shared `NewsletterBand` and `FollowUp`, the subscribe success message). The job starts
   at 07:00 Nairobi, so mail cannot be in the inbox at 7:00; the title and Today already say "before 07:30". *Fixed:*
   "before 07:30" everywhere on the site.
4. **Internal jargon and stale labels in reader copy.** `/topics` opened with "A short shelf for the ninety-day wedge";
   `/subscribe` linked "Pro" (renamed Reader plans last week); the topic label read "Saccos" where every other surface
   says "SACCOs". *Fixed.*
5. **Today's figure board cut the source to "Central …" on phones** (date and publisher on one 11px line). *Fixed:* date
   and publisher on two lines; every cell keeps the same height, so nothing shifts.
6. **"See all →" floated above its section head** on every Today section (centred in a 44px box beside a
   bottom-aligned head). *Fixed:* bottom-aligned with the head.
7. **Tool tiles were bulky on phones and left two orphans on desktop.** The icon sat above the title (90px tiles, 450px
   for ten links); on desktop ten tiles in four columns left a half row. *Fixed:* icon beside the title on phones (56px
   tiles); five across on desktop when the count fills the rows.
8. **The institutional band on Today hid its price on phones and melted into the dark page.** *Fixed:* the "from USD
   250 a month; Kenyan institutions from KES 16,000" line (rate-card figures, unchanged) shows at every width, and the
   band has the night hairline ring used by `ActionTile`.
9. **Today's first-visit line was truncated on phones** ("…what changed si…"). *Fixed:* a shorter invitation that fits.
10. **`/thank-you` without a payment was a dead end** (carried over from pass 1). *Fixed:* "Back to pricing" and "Start a
    free 30-day pilot" buttons, invoice link at 44px.
11. **Tap targets and cramped tables.** `/explainers`, `/weekly`, `/topics/*` cards had 20px topic chips and full-width
    21px "Read →" links with identical names. *Fixed:* chips 36px on phones (28px from 640px), "Read" 44px on phones with
    the title for screen readers. The `/morning` results table broke "91-day", "+155 bps" and dates over two lines; now
    one line each (the table scrolls with its edge shadow).

## Left, and why

- **Welcome email still says "every weekday at 7:00"** (`lib/welcome-email.ts`): email copy, outside a UI pass.
- **"Five minutes on 54 economies"** for the Weekly (`/subscribe`, `/weekly` description): its sections are Kenya-led
  auctions, currencies, prints and capital; whether it spans 54 economies is an editorial call.
- **`/markets/bonds` pilot tile: "Every market, delivered daily"**: a pilot is an API key over data read every two hours
  on weekdays; "delivered daily" reads as a push feed. Worth rewording with the founder.
- **Header on phones has no pilot or "For institutions" entry** (search and Menu only, by the v3 design). Finding 2 puts
  the pilot on the menu's first screen rather than adding a third control to the bar.
- **Lead-story source line truncates** ("Safaricom, Fuliza page (charge…") at both widths; the full source is in the
  chart foot and on the Receipt. A two-line source needs the board's fixed-height treatment.
- **`/stories` filter chips**: "NSE disclosures" sits alone on a second row at 1280px. Cosmetic.
- **Table date links on `/markets/kenya-tbills`** (14px tall, about 60 rows): inline table links, exempt in QA; a
  whole-row link would be the fix.
- Carried over: `/pricing` Institutions/Readers switch on phones; Egypt's two "1.5y" and Kenya's two "30y" rows without
  issue codes; USD approximations from two sources; breadcrumb height.

## Changed in code

`scripts/site-qa.mjs`, `docs/qa.md`, `components/layout/Header.tsx`, `components/home/FrontPage.tsx`,
`components/home/SinceLastVisit.tsx`, `app/(home)/page.tsx`, `app/morning/page.tsx`, `app/subscribe/page.tsx`,
`app/topics/page.tsx`, `app/thank-you/page.tsx`, `lib/taxonomy.ts`, `components/ui/ArticleCard.tsx`,
`components/ui/TopicChips.tsx`, `components/ui/FollowUp.tsx`, `components/ui/SubscribeForm.tsx`,
`components/data/NewsletterBand.tsx`. No prices or figures changed; the only claims changed are timing claims made
consistent with the 07:00 job.

Checks: `npx tsc --noEmit -p .`, `npx eslint` on changed files, `python3 -m pytest -q tests/site` (219 passed, 13
skipped), `next build`, `scripts/site-qa.mjs --serve` PASS (78 pages × 4 variants, 1,062 links, speed pass in budget).

---

# Weekly pass 4: 29 October 2026 (ISO week 44, slice a–f)

**Scope.** (a) Header, phone menu and tab bar, footer, Today, `/pricing` (with the pilot form), the pilot path
(`/data/frontier-local-debt#pilot`, `/thank-you`), `/data/frontier-local-debt`, `/markets/bonds`. (b) Pages changed in
the last 7 days, led by the new `/benchmarking`, `/benchmarking/sample`, `/for-institutions`, `/developers#webhooks`,
`/method#source-registry`, `/editorial-standards`, `/legal/privacy` and the brief
`/brief/kenya-budget-2025-26-revenue-short-pending-bills`; also `/data`, `/data/poverty-premium`, `/diaspora`,
`/markets/bill-index` (and its method), `/morning` and `/morning/sw`, `/pack`, `/press`, the `/rates/kenya/*` pages,
`/rates/remittances`, `/reference`, `/subscribe`, `/sw`, `/thank-you`, `/topics`, `/trust`. (c) This week's slice, a–f
(week 44 mod 4 = 0, the first of a–f, g–l, m–r, s–z): all 140 sitemap pages under `/about`, `/advertise`, `/advisory`,
`/alerts`, `/archive`, `/benchmarking`, `/brief/*` (29), `/buying`, `/chama`, `/compare`, `/contact`, `/corrections`,
`/countries/*` (55), `/data/*` (26), `/data-api`, `/developers`, `/diaspora`, `/east-africa`, `/editorial-standards`,
`/explainers/*` (12), `/for-institutions`. Every page at 390px and 1280px, light and dark, on a production build
(`SUPABASE_URL` pointed at a dead port, as before), read as a pension-fund or SACCO treasurer and as a Kenyan reader on
a phone. (d) The latest Site QA run on `main` (run 40816355578, 29 Oct 04:11 UTC) passed; its artifact could not be
downloaded from this sandbox (the artifact store answers 403), so `scripts/site-qa.mjs` was run locally on the usual list
and on a second list of the 163 pages in (b) and (c).

Screenshots: session scratchpad, `…/scratchpad/uiux-2026-10-29/` (`before-<page>-<width>[-dark].png`, `after-…`).
`/weekly` and `/markets/kenya-tbills` have after shots only (one line of copy changed there).

## Baseline

| Check | Before | After |
| --- | --- | --- |
| Site QA, usual list (84 pages × 4 variants) | PASS apart from 2 links to `/api/data/*`, which answer 503 only because this sandbox cannot reach the World Bank | PASS (1,090 links; speed pass in budget) |
| Site QA, slice and this week's pages (163 × 4) | **FAIL, 41**: 37 tap targets, 2 axe (`scrollable-region-focusable`), 2 copy | PASS (626 links) |
| `/benchmarking/sample` at 390px | 556px wide (source addresses did not wrap) | 390px |
| Brief cards at 390px (`/brief`, `/archive`, `/explainers`, `/topics`) | up to three lines of spaced capitals ("WATCH 3 MIN KENYAN TAXPAYERS, GOVERNMENT…") above each headline | one short sentence-case line |

## Findings, ranked (trust and conversion first)

1. **Timing overclaims on the alert and API pages.** `/alerts` was headed "The result on your phone, the minute it
   lands" (its description said "the moment each central bank publishes it", its search entry the same) while its own
   lede says "usually within minutes". `/developers#webhooks` was headed "each auction result as it lands". The pilot
   tile on `/markets/bonds` said "Every market, delivered daily" (flagged last week): a pilot is an API key, not a
   daily feed. *Fixed:* "The auction result on your phone, with its source"; "soon after the central bank publishes
   it"; "Webhooks: an event for each new auction result"; "Every market's full history, by API".
2. **The newsletter band contradicted itself on 59 pages.** Under "Free · a two-minute read before 07:30, every
   weekday" and the title "The Afronomics Morning", the 55 country files, `/markets/kenya-bonds`,
   `/markets/kenya-tbills` and their dated pages said "in one Monday email" (and "53 other economies", an editorial
   claim flagged last week); `/weekly` presented the Weekly as "The Afronomics Morning". One sign-up gets both editions
   (`lib/welcome-email.ts`). *Fixed:* the ledes name both ("the Morning every weekday, and the Weekly every Monday");
   `/weekly`'s band is titled "The Afronomics Weekly" with its own kicker (`NewsletterBand` now takes `kicker`).
3. **The benchmarking sample scrolled sideways on a phone.** `/benchmarking/sample` (linked from `/benchmarking` and the
   sales kit) was 556px wide at 390px: the CBK source addresses are unbroken URLs. *Fixed* in the shared document styles
   (`lib/documents/design.ts`, phone screens only; print and the PDFs are unchanged).
4. **`/benchmarking`'s main action was a text link.** "See a sample page" was an underlined link under the price; the
   yardstick table broke "2026-10-26" over two lines on a phone. *Fixed:* a kit button (primary until checkout is live,
   then secondary under "Order this quarter"); figures and dates never wrap.
5. **The shared enquiry form was off-kit** (`/benchmarking`, `/for-institutions`, `/developers`, `/contact`,
   `/advertise`, `/advisory`, `/licensing`, `/pack`, `/prices`): 42px fields, a 39px select and a laterite "Send" where
   every other form uses the ink primary button. *Fixed:* 44px fields and `buttonClass({ variant: "primary" })`. The
   pilot and invoice form selects (43px) are 44px too.
6. **Brief cards were cluttered.** The card meta ran urgency, reading time and audience in 11px spaced capitals (up to
   three lines), and "Watch 3 min" read like a video. *Fixed:* category and date stay in capitals; urgency, "3 min read"
   and who it is for sit on their own sentence-case line (`ArticleCard`, `DeskMeta`).
7. **Tap targets under 44px** in the parts every visitor sees and in this week's pages: `/markets/bonds` "All …
   results →" (41px), the `DataTerms` links on `/developers` and `/data-api` (21px), `/for-institutions` "Start the
   trial" (23px), `/pricing` "Local institution in Africa? See local prices" (20px), the brief's "In this story" links
   (25px), the country files' jump links (20px), `/alerts` market names (25px), `/rates/remittances` country chips (31px,
   QA failure), `/morning/sw` "Jisajili" (36px, QA failure; now the kit button). *Fixed* (44px on phones; unchanged
   from 640px).
8. **Keyboard access to wide tables** (axe, QA failure): the 36 corridor tables on `/rates/remittances` and two tables on
   `/reference` were scroll regions a keyboard could not reach. *Fixed* with the kit's `TableScroll` (labelled,
   focusable, pinned first column).
9. **Copy-rule failures.** `/method` "compares with the best money market fund" and "the best fund after 15%
   withholding tax" (the rule asks what it ranks by): now "highest-yielding", which is what the tools compare with. `/advertise` quotes the search query
   "best money market fund Kenya" in a sponsorship line: allowlisted with the reason (`tests/site/allowlist.json`).
10. **Smaller consistency fixes.** Footer on phones: the sixth link ("Kiswahili") sat alone on a second row; now three
    to a row. Legal row: short links were centred in their 44px boxes, so the gaps looked uneven. "Reply within one
    business day" in five places against "working day" in 32: now "working day" throughout.
    `/data/frontier-local-debt` coverage table: the bond column wrapped "1,287 results since Feb 2020" over three lines
    on a phone; now one line, and the rows are shorter.

## Left, and why

- **D-028 and fund ordering (for the founder).** Public pages order named institutions by a figure: Today's board shows
  "Top money market fund by yield, after tax" (Zimele); `/east-africa` says its fund table is "ranked by yield after
  the 15% withholding tax" and links "This month's ranking"; `/rates/remittances` names the "Cheapest surveyed" firm
  per corridor; `/rates/kenya/best-money-market-fund` exists. These are published figures sorted, not grades, and the
  QA rule accepts "best … by yield"; but `/benchmarking` promises fund yields "in alphabetical order, never ranked", and
  this pass's brief reads D-028 as "facts only, A–Z". Re-ordering live tables is a product decision, not polish.
- **Country files when the World Bank does not answer** (seen here because the sandbox has no internet): every card says
  "Not published by source" and the lede "0 of 22 tracked series are published for this country". In production that
  happens only on a failed fetch, but then the page blames the source. The fix (an honest "did not load this hour"
  state, as pass 1 finding 9 proposed for Today) needs the fetcher to tell "empty" from "failed".
- **Pinned first column still tall on `/data/frontier-local-debt`** (the publisher under each market wraps to two or
  three lines on a phone). Cards per row (`DataTable mobile="cards"`) would read better; the table has two row shapes
  (covered and uncovered markets), so it is a template change.
- **Service promises to confirm:** "If we get one wrong, we correct it publicly within a day" (`/for-institutions`); the
  footer and `/about` promise "from the source, the day it is published" for every series, including annual World Bank
  data. Neither is a layout defect; both are the founder's to word.
- **Brief index pages are long on a phone** (`/brief` and `/archive` about 32,000px; 101 topic chips at 36px). A shorter
  card on index pages (no teaser bullets) is a template decision.
- **`/about` "Who publishes" table**: right-aligned labels wrap ("Published / from") on a phone. Cosmetic.
- Carried over: Kenya's two "30y" rows and Egypt's two "1.5y" rows without issue codes; USD approximations from two
  sources; breadcrumb height; `/pricing` Institutions/Readers switch; lead-story source truncation; welcome email
  "every weekday at 7:00".

## Changed in code

`app/alerts/page.tsx`, `app/benchmarking/page.tsx`, `app/countries/[slug]/page.tsx`,
`app/data/frontier-local-debt/page.tsx`, `app/developers/page.tsx`, `app/for-institutions/page.tsx`,
`app/markets/bonds/page.tsx`, `app/markets/kenya-bonds/page.tsx` and `[date]`, `app/markets/kenya-tbills/page.tsx` and
`[date]`, `app/method/page.tsx`, `app/morning/sw/page.tsx`, `app/pricing/page.tsx`, `app/rates/remittances/page.tsx`,
`app/reference/page.tsx`, `app/weekly/page.tsx`, `components/article/ArticleTemplate.tsx`,
`components/billing/{CheckoutNotice,DataTerms,InvoiceRequestForm,PilotForm}.tsx`, `components/data/NewsletterBand.tsx`,
`components/layout/Footer.tsx`, `components/ui/{ArticleCard,DeskMeta,EnquiryForm}.tsx`, `lib/documents/design.ts`,
`lib/search.ts`, `lib/billing/record.ts`, `tests/site/allowlist.json`. No prices or figures changed; the claims changed
are the timing overclaims above, the newsletter cadence lines and one "best" without its measure.

Checks: `npx tsc --noEmit -p .`, `npx eslint` on changed files, `python -m pytest -q tests/site` (292 passed, 13
skipped), `npm run build`, `scripts/site-qa.mjs --serve` PASS on the usual list (84 pages × 4 variants) and on the
slice and this week's pages (163 × 4), both with `--skip-links '^/api/data/'` because this sandbox has no internet.

---

# Weekly pass 5: 3 December 2026 (ISO week 49, slice g–l)

**Scope.** (a) Header, phone menu and tab bar, footer, Today, `/pricing` (with the pilot form and reader plans), the pilot
path (`/data/frontier-local-debt#pilot`), `/data/frontier-local-debt`, `/markets/bonds`. (b) Pages changed in the last 7
days: Today (`app/(home)/page.tsx`, `lib/front-page.ts`, `lib/today-board.ts`), the data pages that gained the pilot
offer next to their download (#269: `/markets/kenya-tbills`, `/markets/kenya-bonds`, `/markets/tbills/*`,
`/markets/bonds/*`), this week's briefs (Ghana policy rate, Nigeria one-year bill, KES 100,000 over 12 months,
Senegal, Quickmart) and `/data/poverty-premium`. The desk (`/desk`) changed too but is key-gated and not a visitor page.
(c) Slice g–l (week 49 mod 4 = 1, the second of a–f, g–l, m–r, s–z): all 38 sitemap pages, i.e. `/guides/*`, `/imprint`,
`/institutions` and its six pages, `/learn` and its 24 language pages, `/legal/*`, `/licensing`. All at 390px and
1280px, light and dark, on a production build, read as a pension-fund treasurer and as a Kenyan reader on a phone.
(d) The latest Site QA run on `main` (run 47041733407, 3 Dec 05:27 UTC, on `a5b57d1`) passed; its artifact could not be
downloaded from this sandbox (the artifact store's host is not reachable), so `scripts/site-qa.mjs` was run locally on
the usual list and on a second list of the slice and this week's pages.

Screenshots: session scratchpad, `…/scratchpad/uiux-2026-12-03/` (`NN-before-…` / `NN-after-…`, deviceScaleFactor 2).

## Baseline

| Check | Before | After |
| --- | --- | --- |
| Site QA, usual list (84 pages × 4 variants) | PASS (links to `/api/data/*` skipped: no internet here) | PASS |
| Site QA, slice and this week's pages (51 × 4) | **FAIL, 20**: tap targets (language chips on `/learn/{fr,pt,ar,sw}`, 33px) | PASS |
| Pilot links beside each market download (anonymous reader) | 2 in a row ("Full history: free 30-day pilot", then the PilotOffer line) | 1 |

## Findings, ranked (trust and conversion first)

1. **`/pricing` sold the free Morning and free alerts as paid features.** The reader-plan comparison said Open gets the
   Morning "On the site" and Pro gets it "By email"; the Pro card listed "the Morning note by email"; the section said
   "paid plans add the Morning note, alerts…". Every subscriber already gets the Morning by email free (the home page
   form, `/api/send/morning`, the welcome email), and `/alerts` offers push and email alerts free. A Kenyan reader who
   has the free Morning reads Pro as padded. *Fixed:* both comparison rows are ticks for every plan; the Pro copy lists
   briefs, alerts, tools and downloads; "paid plans add full analysis and seats". The same claim is gone from
   `lib/site.ts` (Open now "the Morning and the Weekly by email"), the Pro rate-card line (`lib/billing/ratecard.ts`,
   which also said "the moment each market reports": now "as each market reports") and the Kenyan reader survey option.
   No price changed. **For the founder:** if email delivery of the Morning or of alerts is meant to become Pro-only,
   the sign-up form and `/alerts` need changing instead.
2. **The pilot was offered twice back to back beside every market download** (added this week, #269): "Full history:
   free 30-day pilot · Excel workbook", then directly under it "Need every auction as CSV or API? … free 30-day pilot".
   *Fixed:* `FullHistoryLink` takes `whenSignedOut="none"` on the market pages, so a reader without a key sees the Excel
   link and the PilotOffer line; a signed-in key holder still gets "Full history CSV". The PilotOffer (the deliberate
   addition) is unchanged.
3. **T-bill market pages showed a pale slab in dark mode.** `/markets/tbills/<country>` still used a hand-rolled
   `bg-ink text-paper` tile ("CSV download"), which inverts in dark (pass 1, finding 7). *Fixed:* the kit `ActionTile`,
   titled "The table as CSV" like every other market page.
4. **`/guides/where-your-shilling-earns-most` was hard to read on a phone.** The pinned first column wrapped each fund name
   and its source over four to six lines, and the third column ("KES 100,000 earns in a…") was cut off. *Fixed:* kit
   `DataTable mobile="cards"` (one card per option, rate and earnings as label and value); the table is unchanged from
   640px, now with a labelled, keyboard-focusable scroll region. The closing link no longer repeats the page title
   ("Kenya savings and loan rates").
5. **`/markets/bonds` at desktop left Morocco alone under two full rows**, with two empty columns beside it. *Fixed:* a last
   card alone on its row spans the row and lays its four facts out in one line (computed from the count, so it stays
   right as markets are added).
6. **`/institutions` was an off-kit page.** No breadcrumbs, square cards, a jargon headline ("Cite the right primary"),
   "pieces" for stories, and SASRA's mandate in lower case ("saccos"). *Fixed:* `PageShell` on the index and the six
   institution pages (breadcrumbs, kit heading), rounded cards two across from 640px, "Who publishes what", "22
   stories", "SACCOs"; the institution pages' "Official site ↗" link is 44px on phones.
7. **`/markets/kenya-tbills` yearly totals broke on a phone** ("KES / 1236.0bn" over two lines, no thousands separator).
   *Fixed:* one line, 20px on phones (24px from 640px), "KES 1,236.0bn"; the same formatter fixes the auction cards.
8. **Language chips on `/learn/fr`, `/learn/pt`, `/learn/ar`, `/learn/sw` were 33px** (the QA failure in this slice).
   *Fixed:* 44px on phones as on `/learn`, and the current language is marked `aria-current="page"`.

## Left, and why

- **The pilot form and the page survey ask the same question.** On `/pricing` and `/data/frontier-local-debt` the pilot
  form asks "Which would you pay for next? FX / Eurobonds / Inflation" and the footer survey then asks "What would you
  pay for next?" with the same options. Both feed the founder's demand data, so dropping one is the founder's call.
- **`/pricing` hero lede runs nine lines on a phone** and the frontier-debt lede eleven; trimming them means rewording
  positioning copy.
- **Section chart labels read "Jan 25 27.13%"** on the frontier-debt market cards (January 2025, not 25 January).
- **Today's "Companies & IPOs" leads with the Quickmart offer that closed on 30 October.** Editorial ordering, not layout.
- **`/markets/bonds` counts 3,852 bond results; `/data/frontier-local-debt` says 19,899** (bonds and bills). Both are
  right; a buyer comparing the two pages may not see why.
- **`/institutions/*` lists every story in full** (CBK: 22 cards with bullets, about 18,000px on a phone). A compact card
  for index pages is the same template decision as `/brief` and `/archive` (pass 4).
- Carried over: D-028 fund ordering ("Top money market fund by yield", "Highest published, after tax" on the guide);
  Kenya's two "30y", Nigeria's two "5y" and Egypt's two "1.5y" rows without issue codes; USD approximations from two
  sources; breadcrumb height; `/pricing` Institutions/Readers switch; welcome email "every weekday at 7:00"; country
  files blaming the source when the World Bank does not answer.

## Changed in code

`app/pricing/page.tsx`, `lib/site.ts`, `lib/billing/ratecard.ts`, `components/ui/MicroSurvey.tsx`,
`components/data/FullHistoryLink.tsx`, `app/markets/kenya-tbills/page.tsx`, `app/markets/kenya-bonds/page.tsx`,
`app/markets/tbills/[country]/page.tsx`, `components/bonds/BondMarketView.tsx`, `app/markets/bonds/page.tsx`,
`app/guides/where-your-shilling-earns-most/page.tsx`, `app/institutions/page.tsx`, `app/institutions/[slug]/page.tsx`,
`lib/taxonomy.ts`, `app/learn/[lang]/page.tsx`. No prices or figures changed; the claims changed are the Morning and
alerts presented as paid-only, and one "the moment each market reports".

Checks: `npx tsc --noEmit -p .`, `npx eslint` on changed files, `pytest tests/readers -q` (82 passed), `pytest tests/site
-q` (304 passed, 13 skipped), `npx next build`, `scripts/site-qa.mjs` PASS on the usual list (84 pages × 4 variants) and
on the slice and this week's pages, both with `--skip-links '^/api/data/'` because this sandbox has no internet.

# Weekly pass 6: 10 December 2026 (ISO week 50, slice m–r)

**Scope.** (a) Header, phone menu and tab bar, footer, Today, `/pricing` (with the pilot form), the pilot path
(`/data/frontier-local-debt#pilot`, `/thank-you`), `/data/frontier-local-debt`, `/markets/bonds`, `/for-institutions`.
(b) Pages changed in the last 7 days. `main`'s history was squashed on 5 Dec (the root commit touches every file), so
the week's real changes were read from the later commits: the pilot copy for personal email addresses
(`components/billing/PilotForm.tsx`, `/pricing` FAQ, #308), the sample-pack link in Today's institutions band (#276),
the five new Receipts (`/receipts/2026-12-06…` to `2026-12-10…`), the Malawi and Tanzania briefs, `/pulse` and its six
items, `/stories`, `/weekly`, `/casebook`. (c) Slice m–r (week 50 mod 4 = 2): every fixed sitemap page under `/markets`,
`/method`, `/morning`, `/news`, `/numbers`, `/pack`, `/press`, `/prices`, `/pricing`, `/pulse`, `/rates`, `/record`,
`/reference`, `/registry`, with the dynamic families sampled (14 bond markets and WAEMU issuers, 2 dated bond auctions,
12 bill markets and 1 dated bill auction, every `/markets/kenya-tbills/*` tool, 2 currency pairs, all 18 `/rates/kenya/*`
tools plus one page per sub-family, 3 of 412 registry pages): 91 pages. 106 pages in all, at 390px and 1280px, light and
dark, on a production build (`SUPABASE_URL` pointed at a dead port; `NODE_USE_ENV_PROXY=1` so upstream fetches fail
fast instead of hanging the build). (d) The latest Site QA run on `main` (run 48444018344, 10 Dec 00:55 UTC) passed; its
`site-qa-report` artifact could not be downloaded here (the artifact store answers 403 from this sandbox), so
`scripts/site-qa.mjs` was run locally on the 106 pages.

Screenshots: session scratchpad, `…/scratchpad/uiux-w50/` (`before-<page>-<width>[-dark].png`, `after-…`,
`before-menu-*.png`, `before-pilot-form-*.png`, `before-frontier-first-screen-*.png` and their `after-` pairs, and
`compare-*.png` side by sides).

## Baseline

| Check | Before | After |
| --- | --- | --- |
| Site QA, 106 pages × 4 variants (1,694 links) | **FAIL, 102**: 82 tap targets, 13 axe, 4 meta, 3 copy | PASS (speed pass in budget) |
| Pilot action on `/data/frontier-local-debt`, phone | first seen after about 8,000px (the form at the foot of the page) | on the first screen, under the lede |
| Coverage table on `/data/frontier-local-debt`, phone | 2 of 6 columns visible (market and index weight); results, dates and bond coverage off-screen | one short card per market with every figure |
| Tap targets under 44px (390px, own scan) | `/prices` 57, `/markets/auction-week` 48, WAEMU pages 12–13 | 25, 15, 4–5 (the rest inline text links) |
| `/receipts` and Receipt pages in `sitemap.xml` | absent (0 of 23) | `/receipts` and every published Receipt, dated |

## Findings, ranked (trust and conversion first)

1. **The institutional product page hid its pilot.** `/data/frontier-local-debt` is where every "Start a pilot" in the
   header, menu, Today and footer lands, yet a buyer who arrives from search or a shared link saw the lede, share icons
   and seven market cards before any action; on a phone the pilot form began about 8,000px down. `/markets/bonds` already
   had a pilot tile at the top. *Fixed:* the same kit `ActionTile` in the page head ("Start a free 30-day pilot · An API
   key with the full history; no payment details. Paid plans from USD 250 a month", rate-card figure), jumping to the
   form. The `/markets/bonds` tile said "Request a 30-day pilot", which reads as a wait for approval; it now uses the
   wording of the header, menu and form.
2. **The coverage table showed a phone two of six columns.** On "What we hold, market by market" the pinned market column
   and the long "GBI-EM Edge weight (reported)" header filled the screen; results held, first and latest dates and bond
   coverage were off to the right (flagged in passes 2 and 4). *Fixed:* the table is now the kit's `DataTable` with
   `mobile="cards"` and a new `card` slot (`components/ui/DataTable.tsx`): one card per market on phones — weight, then
   "Bills: 3,244 results since Jun 2002, latest 8 Dec 2026", then "Bonds: …" — and the table, keyboard-scrollable, from
   640px. Covered and not-yet-covered markets share one row shape.
3. **The pilot form's own question was asked twice.** On `/data/frontier-local-debt` and `/pricing` the anonymous survey
   "What would you pay for next?" (FX rates, Eurobonds, Inflation) sat straight under the pilot form, which already asks
   "Which would you pay for next?" with the same options. *Fixed* in `components/ui/MicroSurvey.tsx`: no page question on
   the two pages that carry the form (the after-download question still shows).
4. **Price-guide copy contradicted the price ladder.** `/prices` opened "Prices are set in Kenyan shillings … a desk in
   London or Lagos pays the same" above Analyst, Data API and Enterprise "Priced in dollars", and its aside ended "still
   be the best value on any desk in the world". Pro promised "auction alerts the moment each market reports" (here and on
   `/pricing` via `lib/site.ts`), the branded widget was "updated the moment each result lands", and the SMS line said
   "the best money-market yield". *Fixed:* "Most prices are set in Kenyan shillings…; the institutional data plans
   (Analyst, Data API, Enterprise) are priced in US dollars"; the superlative removed; "as each market reports", "as each
   result is read", "the highest money-market yield". No price changed.
5. **Fund superlatives without the measure** (QA copy rule): `/rates/kenya/savings-goal` and every page using
   `lib/savings-places.ts` said "Best money market fund we track"; now "Highest-yielding money market fund we track",
   which is what it is sorted by. The rate-card sponsor line on `/prices` quotes the search query "best money market fund
   Kenya": allowlisted with the same reason as `/advertise`.
6. **Tap targets on the slice's own pages** (QA failures): WAEMU issuer chips (31px, on all eight WAEMU pages), the
   `/markets/eurobonds` country chips (31px), `/prices` group chips (31px) and its "Request an invoice / Ask for a quote /
   Open it" buttons (39px), the `/rates/what-readers-paid` mode buttons (35px) and Send (43px), the `/markets/auction-week`
   card links (20px; axe `target-size`). *Fixed* with a new kit `chipClass` (`components/ui/Button.tsx`: 44px on phones,
   32px from 640px, `active` state) and `buttonClass`; the auction-week link row is 44px on phones. The mode buttons now
   expose `aria-pressed`.
7. **Contrast on the selected WAEMU issuer chip** (axe, 4.4:1): the result count was white at 80% opacity on laterite.
   *Fixed* (full white).
8. **Five wide tables a keyboard could not reach** (axe `scrollable-region-focusable`): `/markets/eurobonds` (each
   country), the dated Kenya bill page, the dated bill page of every other market, `/markets/kenya-tbills/auction`, and
   both tables on `/rates/nigeria/savings-bond`. *Fixed* with the kit's `TableScroll` (labelled, focusable, pinned first
   column on phones).
9. **The flagship was missing from the sitemap.** `app/sitemap.ts` listed stories, briefs and pulses but not `/receipts`
   or any Receipt, the daily verdict Today leads with. *Fixed:* `/receipts` and every published Receipt (never drafts),
   each dated by its own date.
10. **Smaller fixes.** Lender pages and the monthly fund ranking had titles of 68–79 characters and descriptions of
    229–249 (QA meta): now through `fitTitle` / `fitDescription`. Today's institutions band on a phone left "Sample pack
    (PDF)" alone on a third line; the two reading links now wrap as a pair, and the button reads "Start a free pilot".
    `/pricing` showed the free reader tier as "$0" beside shilling prices; it reads "Free". The three "Request an
    invoice" buttons on `/data/frontier-local-debt` and `/pricing` now name their plan for screen readers.

## Left, and why

- **"Within minutes" promises for alerts** (`/alerts` "usually within minutes", the WhatsApp tier "within minutes of the
  CBK posting it"): `/data/frontier-local-debt` itself reports a median delay of 6.3 hours after the issuer publishes,
  over the 43 results measured since 13 Oct (`lib/data/latency.ts`). Kenya bill alerts may well be faster, but nothing on
  the site shows it. For the founder to confirm or reword.
- **Today's topic rows read as stale.** In this week's render most row items were dated 15 Oct (eight weeks old) beside
  a Receipt from today, because rows rotate every 3 hours across all Receipts (`lib/rotation.ts`). It is a deliberate
  editorial rule, so not changed; a "newest first, then rotate" rule would make the front page look as live as it is.
- **Personal-email pilots and the form's label.** Since #308 personal addresses get a key (once migration 0052 is
  applied), but the field is still labelled "Work email" with the placeholder `you@yourfirm.com`, and the `webmail` reply
  still says "If you have a work address, send the form again". Correct until 0052 is applied in production; after that,
  the label and that reply should change together.
- **`/data/frontier-local-debt` lede: "JPMorgan's new frontier … index"**, launched end of September 2026 per the page's
  own sources; "new" will date. Editorial.
- **`/prices` aside: "Launch rates hold for twelve months for anyone who signs during 2026"**: three weeks of 2026 left.
  An offer term, for the founder.
- **`/markets/bonds` "Results are being compiled and will appear here shortly"** for a market with no rows: not shown
  today (every listed market has rows), but "shortly" has no date if it does show.
- Carried over: Egypt's two "1.5y" rows and Kenya's two same-tenor rows without issue codes; USD approximations from two
  sources (`lib/site.ts` "About $49" against `KES_PER_USD`); breadcrumb height; `/pricing` Institutions/Readers switch on
  phones; lead-story source truncation; footer "the day it is published"; D-028 fund ordering; country files when the
  World Bank does not answer.

## Changed in code

`app/data/frontier-local-debt/page.tsx`, `app/markets/bonds/page.tsx`, `app/(home)/page.tsx`, `app/pricing/page.tsx`,
`app/prices/page.tsx`, `app/markets/eurobonds/page.tsx`, `app/markets/kenya-tbills/[date]/page.tsx`,
`app/markets/kenya-tbills/auction/page.tsx`, `app/markets/tbills/[country]/[date]/page.tsx`,
`app/rates/nigeria/savings-bond/page.tsx`, `app/rates/kenya/loan-apps/[lender]/page.tsx`,
`app/rates/kenya/best-money-market-fund/[month]/page.tsx`, `app/sitemap.ts`, `components/ui/{Button,DataTable,MicroSurvey,ReaderReportForm}.tsx`,
`components/bonds/BondMarketView.tsx`, `components/auctionweek/MarketWeekCard.tsx`,
`components/billing/InstitutionalBuy.tsx`, `lib/billing/ratecard.ts`, `lib/site.ts`, `lib/savings-places.ts`,
`tests/site/allowlist.json`. No prices or figures changed; the claims changed are the overclaims and the shilling/dollar
contradiction above.

Checks: `npx tsc --noEmit -p .`, `npx eslint` on changed files, `python3 -m pytest -q tests/site`, `next build`,
`scripts/site-qa.mjs` PASS on the 106 pages × 4 variants of this pass and on the usual list (`tests/site/pages.json`),
both with `--skip-links '^/api/data/'` because this sandbox has no internet.

# Weekly pass 7: 17 December 2026 (ISO week 51, slice s–z)

**Scope.** (a) Header, phone menu and tab bar, footer, Today, `/pricing` (with the pilot form), the pilot path
(`/data/frontier-local-debt#pilot`, `/thank-you`), `/data/frontier-local-debt`, `/markets/bonds`, `/for-institutions`.
(b) Pages changed in the last 7 days. `main` was squashed again on 12 Dec (`5a93fb4`, 1,313 files), so the week was
read from the later commits: the Investment Committee Pack offer on the Kenya auction pages (`PackOffer`, #353) and
`/markets/kenya-tbills`, `/markets/kenya-bonds` and their dated pages; `/markets/ipo-calculator` (closed offers marked
closed); `/status` (DataTable cards); the fund tools behind `/rates/kenya*` and `/rates/remittances` (a fund whose yield
has stopped moving is never "the best option"); Today's board; the five new Receipts (13–17 Dec), `/pulse` and four
pulses, the Mozambique brief, `/morning`, `/weekly`, `/markets/tbills/{tanzania,mozambique}`, `/markets/eurobonds`
(CBK redesign reader). (c) Slice s–z (week 51 mod 4 = 3): every sitemap page whose first segment starts s–z —
`/status`, `/stories`, `/subscribe`, `/sw`, `/tools`, `/topics` and its nine topics, `/trust`, `/weekly` and
`/weekly/listed-bank-results-week-checklist`, `/widgets` (19 pages; `/search` and `/thank-you` reviewed too). 53 pages in
the pass list, at 390px and 1280px, light and dark, on a production build (`SUPABASE_URL` pointed at a dead port,
`NODE_USE_ENV_PROXY=1`). (d) The latest Site QA run on `main` (run 49982686549, 17 Dec 05:19 UTC, on `f2c5f61`)
**failed in `next build`**, before the QA step: "Failed to build /countries/[slug]/page: /countries/algeria after 3
attempts" (each attempt over Next's 60-second page limit; `/markets/borrowing-costs` and `/weekly` also needed retries).
It uploaded no artifact. The run before it (49944086070, 00:43 UTC) failed QA with one overflow (the Receipt tile at
390px, fixed in #358) and the one on 16 Dec (49686981820) with one axe finding; both artifacts are on GitHub but the
artifact store answers 403 from this sandbox, so the failures were read from the job logs.

Screenshots: session scratchpad, `…/scratchpad/uiux-w51/` (`before-<page>-<width>[-dark].png` and the matching
`after-…`; `before-menu-*` / `after-menu-*`).

## Baseline

| Check | Before | After |
| --- | --- | --- |
| Site QA on `main` (CI) | **FAIL**: `next build` timed out on `/countries/algeria` (slow World Bank reads, 2 × 15–20s per read) | each read in a build capped at one 9s try (was up to 2 × 20s); the stall cannot be reproduced here, where the proxy refuses at once |
| Site QA, usual list (84 pages × 4 variants, 1,107 links) | PASS | PASS |
| Site QA, slice and this week's pages (53 × 4, 499 links) | **FAIL, 3**: 1 copy (`/weekly/listed-bank-results-week-checklist` "guaranteed"), 2 console (`/widgets` embeds, sandbox only) | 2 console (`/widgets`, sandbox only); PASS without `/widgets` |
| Menu and footer links to the Investment Committee Pack (`/pack`, the lead product, D-035) | 0 and 0 | 1 and 1 |
| Kenya bill history chart at 390px | axis labels drawn at about 4px, end labels overlapping | 10–11px, drawn at the phone's width |
| Tap targets under 44px on dated Kenya auction pages (390px, own scan) | 6 (bills), 9 (bonds) | 4, 7 (the rest inline text links) |
| `/status` "Detail" for a publisher that timed out | raw Python error, about 230 characters | "madison.co.ke did not answer in time" |

## Findings, ranked (trust and conversion first)

1. **The QA gate on `main` was red because the build died on a slow publisher.** Every upstream read in a build could
   take 15–20 seconds twice (`lib/data/fetcher.ts`), and a country page makes several; when the World Bank stalled,
   `/countries/algeria` passed Next's 60-second limit three times and the whole build, so the deploy check, failed.
   *Fixed:* during `next build` (`NEXT_PHASE`) each read gets one try of 9 seconds; a page built without the data shows
   its fallback and is regenerated within its revalidate window. Live renders keep their own timeouts and retries. 9s
   rather than 8s so `series.ts` still treats a slow failure as "publisher down" and does not fan out.
2. **The lead product had no way in from the site's navigation.** D-035 made the Investment Committee Pack the lead
   product and #353 notes `/pack` had 0 visitor-days in 30 days, yet neither the menu's institutional block (Overview,
   Pricing, Data API, "Watch pack sample") nor the footer's "For institutions" column linked to it. *Fixed:* "Committee
   pack" in both (`components/layout/Header.tsx`, `lib/site.ts`); the menu's fourth slot was the SACCO Watch pack
   sample, which `/for-institutions` still links.
3. **`/status` showed raw stack text** to the risk and data teams it is written for (`/trust` sends them there):
   "not read on the last run: error: ConnectTimeout: ConnectTimeoutError(<HTTPSConnection(host='www.madison.co.ke',
   port=443) at 0x78a98e73c2f0>, …)" and "pattern not found". *Fixed:* `plainDetail` (`lib/data/health.ts`) says it in
   words ("madison.co.ke did not answer in time", "the figure was not found where it usually is on the publisher's
   page"); the desk keeps the raw text (`HealthList raw`).
4. **History charts were unreadable on a phone.** `LineChart` drew at 820 units and scaled down, so at 390px the axis
   labels were about 4px and the three end labels ("364d 8.98%…") overlapped (`/markets/kenya-tbills`,
   `/markets/tbills/<market>`, `/markets/bill-index`, `/rates/kenya`, `/rates/kenya/money-market-funds`). *Fixed:*
   under 640px the chart is drawn at the measured width, 240px tall (set in CSS, so measuring shifts nothing), with
   fewer year labels; from 640px it is unchanged.
5. **The page feedback question broke on every market and data page at 390px.** "Did you find what you were looking
   for? [Yes]" then "[Not quite]" alone on the next line, in square off-kit buttons; the follow-up field and select had
   no label and a 36px Send. *Fixed* (`components/ui/PageFeedback.tsx`): the question above two kit chips, kit fields
   (44px on phones, labelled) and a kit button.
6. **Dated bill auction pages spoke ISO.** "← Auction of 2026-11-30" and a breadcrumb "2026-12-07" under a headline
   that says "7 December 2026"; the links were 17px tall. *Fixed* (`AuctionNav`, both dated bill templates): "←
   Previous auction, 30 Nov 2026", "Next auction, … →" as on the bond pages, breadcrumb "7 Dec 2026", 44px on phones.
   The bond auction pages' row of the same links is 44px on phones too.
7. **`/data/frontier-local-debt` at desktop left WAEMU alone under two full rows**, two empty columns beside it (the
   problem pass 5 fixed on `/markets/bonds`). *Fixed:* a lone last card spans the row, results on the left, trend and
   links on the right. The card trend labels read "Jan 2025 27.13%", not "Jan 25 27.13%" (left open since pass 5).
8. **A copy rule failure in the slice:** `/weekly/listed-bank-results-week-checklist` lists the words the series will
   not use, "guaranteed" among them. The allowlist entry `docs/qa.md` quotes for exactly this page was missing from
   `tests/site/allowlist.json`; *added* with its reason.

## Left, and why

- **`/widgets` console errors in this sandbox.** The FX and headlines widget previews answer 503 because their
  publishers (`open.er-api.com`, the wire feeds) are unreachable here; the route serves a styled "updating" note with
  a 503 on purpose. On CI, with internet, the page is expected to pass; if it does not, the 503 should become a 200.
- **Two sales asides back to back above the Kenya bill and bond rates on a phone** (the Committee Pack line from #353,
  then the PilotOffer line), after the CSV tile and Excel link: about 250px of offers before the first rate. #353 is a
  measured money-sprint experiment (`pricing_cta_click` with `,pack` / `,pilot`); moving it now would confound the
  count. Revisit with its numbers.
- **Today's institutional band says "Kenyan institutions from KES 16,000"** (the local Analyst tier) while the pack it
  mentions starts at KES 12,000 on the rate card. Both true; which price leads is the founder's call.
- **`/data/frontier-local-debt` repeats "Full history: free 30-day pilot" on all seven cards**, under a pilot tile in
  the page head and the form at the foot. Conversion copy; left for the founder with finding 2 of pass 5 as precedent.
- **Data freshness visible on the shared pages:** `/status` lists 11 figures late or not read, including Kenya bills
  (latest value date 7 Dec), Kenya bonds (23 Nov), WAEMU (11 Nov, after UMOA-Titres' redesign) and four money market
  funds. The readers were rewritten this week (CBK and UMOA-Titres redesigns); the pages say so honestly, nothing to
  change in the UI.
- **`/pricing` still shows the pack only in the small print** under Reader plans; the institutional ladder is the USD
  API. A KES pack row on `/pricing` is a pricing-page structure decision.
- **Receipt chart actions wrap "Share" onto a line of its own at 390px** (Download PNG, Download CSV, Embed, Share).
  Cosmetic.
- **Topic chips are 36px on phones** (`/topics/*`, `/weekly`, `/stories`, briefs) against the kit's 44px `chipClass`; set
  deliberately in pass 3 as card metadata, not CTAs, and QA does not count them.
- Carried over: `/pricing` hero lede length; Nigeria's two "5y" and Egypt's two "1.5y" rows without issue codes; USD
  approximations from two sources; breadcrumb height; `/pricing` Institutions/Readers switch; welcome email "every
  weekday at 7:00"; "Within minutes" alert promises; personal-email pilot label; "five minutes on 54 economies";
  JPMorgan "new" index; launch rates "during 2026" (two weeks left); Today's Companies & IPOs led by October items.

## Changed in code

`lib/data/fetcher.ts`, `lib/data/health.ts`, `lib/site.ts`, `components/layout/Header.tsx`,
`components/ui/PageFeedback.tsx`, `components/data/{LineChart,BondMarketCard,HealthList,AuctionStory}.tsx`,
`components/bonds/BondAuctionView.tsx`, `app/data/frontier-local-debt/page.tsx`,
`app/markets/kenya-tbills/[date]/page.tsx`, `app/markets/tbills/[country]/[date]/page.tsx`, `app/desk/OpsPanels.tsx`,
`tests/site/allowlist.json`. No prices, figures or claims changed.

Checks: `npx tsc --noEmit -p .`, `npx eslint` on changed files, `python3 -m pytest -q tests/site` (308 passed, 13
skipped), `next build` (1,988 pages), `scripts/site-qa.mjs` PASS on the usual list (84 × 4) and on this pass's 53
pages except the two sandbox-only `/widgets` console errors (52 × 4 PASS), all with `--skip-links '^/api/data/'`.

# Weekly pass 8: 24 December 2026 (ISO week 52, slice a–f)

**Scope.** (a) Header, phone menu and tab bar, footer, Today, `/pricing` (with the pilot form), the pilot path
(`/data/frontier-local-debt#pilot`, `/thank-you`), `/data/frontier-local-debt`, `/markets/bonds`, `/for-institutions`,
`/pack`. (b) Pages changed in the last 7 days. `main` was squashed again on 19 Dec (`19b8982`, 1,344 files), so the week
was read from the later commits and the merged pull requests (REST API): the pilot offer on every dated T-bill auction
page (`PilotOffer` with `?from=tbills-<market>-<date>`, D-039, #397), seven new Receipts (18–24 Dec), five Pulses
(`/pulse/*`), the Tanzania and Uganda briefs, `/morning`, `/weekly`, the ASBI release (`/markets/bill-index/release`)
and the refreshed sample PDFs. The /about, /advertise, /advisory, /alerts and homepage files appear in the 7-day log only
because of the squash; they are in the slice or the shared list anyway. (c) Slice a–f (week 52 mod 4 = 0): every
sitemap page whose first segment starts a–f — `/about`, `/advertise`, `/advisory`, `/alerts`, `/archive`,
`/benchmarking`, `/brief` and its 37 briefs (4 checked), `/buying`, `/chama`, `/compare`, `/contact`, `/corrections`,
`/countries` and its 54 files (5 checked), `/data`, `/data-api`, the 25 `/data/*` pages (every template: indicator,
frontier local debt and its monitor, poverty premium), `/developers`, `/diaspora`, `/east-africa`,
`/editorial-standards`, `/explainers` and its 11 (2 checked), `/for-institutions`. 64 pages in the pass list (slice
and this week's pages), at 390px and 1280px, light and dark, on a production build (`SUPABASE_URL` pointed at a dead
port, `NODE_USE_ENV_PROXY=1`). (d) The latest Site QA runs on `main` (51512884619 on `ba88d0a`, 51477890725 on
`9fa1272`, both 24 Dec) **passed** (84 pages × 4, then 56 config tests). The artifact list is readable but the download
(`productionresultssa2.blob.core.windows.net`) still answers 403 from this sandbox; the job log says PASS with no
failures, so there was nothing to fix from CI.

Screenshots: session scratchpad, `…/scratchpad/uiux-w52/` (`before-<page>-<width>[-dark].png` and the matching
`after-…`; `before-menu-*`).

## Baseline

| Check | Before | After |
| --- | --- | --- |
| Site QA on `main` (CI, two runs) | PASS | (unchanged) |
| Site QA, usual list (84 pages × 4 variants, 1,120 links) | PASS | PASS |
| Site QA, slice and this week's pages (64 × 4, 676 links) | PASS | PASS |
| Data-table cells marked `text-right` / `text-center` that actually rendered so (own scan, 1280px) | 0 of 20 on a dated T-bill page, 0 of 72 on `/status`, 0 on any page | all |
| Plans visible beside the feature list on `/pricing` "What each plan includes" at 390px | 2 of 4 (Team and Embeds off-screen) | 4 of 4 |
| Timing promises the site's own latency data contradicts (`/alerts`, WhatsApp tier) | 3 ("usually within minutes", twice "within minutes"; Kenya bills median 5.7h, p90 25.6h in `data/latency.json`) | 0 |
| Stories under "Kenya desk" on `/countries/kenya` that are about Kenya | 0 of 4 (Tanzania, Uganda, Mozambique, Nigeria) | 4 of 4 |
| ISO dates in reader copy on `/alerts`, `/chama`, `/benchmarking`, `/for-institutions` | 21, 6, 8, 10 | 0 |
| Pulse pages with a next step (another story, a sign-up) after the sources | 0 of 19 | 19 of 19 |

## Findings, ranked (trust and conversion first)

1. **Every figure column on the site was set flush left.** `.data-table th, td { text-align: left }` sat outside any
   CSS layer in `app/globals.css`, and in Tailwind 4 an unlayered rule beats every utility, so each `text-right` on a
   number column (the `DataTable` kit's `numeric` columns, the auction tables, `/status`, the coverage tables) and the
   `text-center` on the `/pricing` plan grid did nothing. At 1280px a dated T-bill page spread six columns of figures
   with ragged left edges under right-aligned intent; a treasury reader compares rates down a column. *Fixed:* the
   `.data-table` rules moved into `@layer components`, so cell utilities win; nothing else in the rules changed.
2. **Alert timing promises the site's own numbers contradict.** `/alerts` said "usually within minutes" and the
   WhatsApp tier "within minutes of the CBK posting it" (on `/alerts` and in the rate card) while `data/latency.json`
   measures Kenya bill results a median 5.7 hours after the CBK publishes (p90 25.6h, 8 timed). Left for the founder in
   passes 4 and 6; removing an overclaim is within this pass's rules. *Fixed:* the sentences say what happens (read,
   checked, sent with the source) and no longer promise a time; the WhatsApp line reads "once the site has read and
   checked the CBK release". The price is unchanged.
3. **The dated T-bill pages (this week's D-039 pages) contradicted this week's Receipt and brief.** The 16 Dec
   Tanzania page said bids were "TZS 147.5bn against TZS 438.8bn on offer, 34% of the amount sought"; the Receipt and the
   Wednesday brief say TZS 162.5bn of TZS 488.7bn, 33.25%. Both are right: the Bank of Tanzania also sold a 35-day bill
   (TZS 49.9bn offered, TZS 15bn bid) that the bill dataset does not carry (`billTenors`). *Fixed* in words, no figure
   changed (`lib/data/market-stories.ts`): "on the 91-, 182- and 364-day bills, bids totalled …", so the page says what
   it adds up. The pilot offer itself is untouched.
4. **`/pricing`'s plan comparison hid half the plans on a phone.** The table was 36rem wide, so at 390px Team and
   "Embeds and research" sat off-screen behind a scroll shadow; a reader saw Open and Pro only. *Fixed:* on phones the
   four plans fit beside the feature (header "Embeds", the full name kept for screen readers; tighter cells); from
   `sm` the plan columns share the width equally (`table-fixed`, feature column 44%) instead of crowding left under a
   wide feature column.
5. **"Kenya desk" on `/countries/kenya` listed other countries' stories.** It took the newest four articles of any
   kind, so this week it showed Tanzania's bill auction, Uganda's diesel price, Mozambique's bills and Nigeria's bill.
   *Fixed:* the newest four whose title or summary is about Kenya, without briefs past their `expires` date (the
   Quickmart offer that closed on 30 Oct).
6. **Pulse pages were dead ends.** Five new Pulses this week, each ending at its sources: no other story, no sign-up,
   no way to get the next one, on pages LinkedIn sends readers to every day. *Fixed* (`app/pulse/[slug]/page.tsx`):
   "More Pulse" (three, the same country first, 44px rows) and the Morning band used on the auction pages.
7. **ISO dates in reader copy.** `/alerts` ("next expected 2026-12-28", "on 2026-12-07" on every market card),
   `/chama` ("CBK auction of 2026-12-07", "read 2026-12-23", "CBK, 2026-10"), the `/benchmarking` yardstick table and
   the `/for-institutions` coverage table. Pass 7 fixed the same on the dated auction pages. *Fixed:* "28 Dec 2026",
   "Oct 2026".
8. **Prose tables had no styling.** `/about` "Who publishes Afronomics" and `/method` "Sources" are direct children of
   `.article-body`, which the prose table rule (`.article-body :not(.table-box) > table`) never matched, so the row
   labels were centred browser defaults and "Published from" ran into "Nairobi, Kenya" at 390px. *Fixed:* the rule
   also matches `.article-body > table`.
9. **Smaller consistency fixes:** dollar approximations without thousands separators ("about $1160", "about $5810" on
   `/advertise`, `/for-institutions`, `/prices`) now "about $1,160"; `/for-institutions` labelled its bill-only count
   (16,125) "auction results in one history" beside pages that say 19,997 results with bonds, now "Treasury bill
   results in one history"; "KES 1325.1bn" on `/markets/kenya-bonds` now "KES 1,325.1bn"; `/buying` "About Afronomics :"
   (space before each colon); the footer pilot button reads its day count from the rate card.

## Left, and why

- **"Launch rates hold for twelve months for anyone who signs during 2026"** (`/prices`) and "sponsors who sign during
  launch" (`/advertise`): true for seven more days and wrong from 1 January. It is a pricing promise, so the founder
  decides before 31 Dec whether to extend it (e.g. "during the launch, to 31 March 2027") or drop it.
- **Kenya bill and bond figures are late across the shared pages.** Today's first tile, `/alerts`, `/chama`,
  `/benchmarking` and `/east-africa` all show the 7 Dec bill auction (two weekly results missing) and the Kenya bond card
  on `/data/frontier-local-debt` the 23 Nov sale. Each figure carries its date, and `/status` lists them; the CBK reader
  is a data fix, not a UI one.
- **The two offers above the Kenya rates on a phone** (#353 pack line, then the PilotOffer line) and the PilotOffer on
  the dated T-bill pages (D-039, #397) stay where they are: measured money-sprint experiments. On the dated pages the
  offer sits under a row whose AlertButton shows "Notifications are blocked…" in a headless browser (sandbox only).
- **The bill dataset drops non-standard tenors** (Tanzania's 35-day bill), so dated pages and the T-bill monitor
  understate an auction's size against the Receipts. Adding a tenor touches the index, the API and the CSVs; for the
  data desk.
- **`/pack` shows no checkout button** under its Committee prices in this sandbox (`paystackConfigured` false); the
  invoice form is there. Check on production that a buyer can pay from the page.
- **Today's Companies & IPOs row** is still led by October items (20 Oct, 15 Oct, 5 Sept); the rotation is deliberate
  (pass 6), but the row reads stale beside today's Receipt.
- **`/east-africa` repeats a sign-up** (the Kenya rate-alert form, then the Morning band) and prints the CBK's own date
  string ("bank's date \"07/10/2026\""). Cosmetic.
- **Country files in this sandbox** show "Could not be read just now" for every World Bank series and "—" on
  `/advertise` "Publishers on the Wire": the upstreams are unreachable here; CI renders them.
- Carried over: `/data/frontier-local-debt` repeats "Full history: free 30-day pilot" on every card; `/pricing` hero
  lede length and the pack only in the small print; Today's "KES 16,000" against the pack's KES 12,000; Receipt chart
  actions wrapping "Share"; 36px topic chips; Nigeria's two "5y" and Egypt's two "1.5y" rows without issue codes; USD
  approximations from two sources; breadcrumb height; welcome email "every weekday at 7:00"; personal-email pilot label;
  "five minutes on 54 economies"; JPMorgan "new" index; `/developers` webhooks "within minutes of the result reaching
  the site" (true of the webhook, kept).

## Changed in code

`app/globals.css`, `app/pricing/page.tsx`, `app/alerts/page.tsx`, `lib/billing/ratecard.ts`,
`lib/data/market-stories.ts`, `app/countries/[slug]/page.tsx`, `app/pulse/[slug]/page.tsx`, `app/chama/page.tsx`,
`app/benchmarking/page.tsx`, `app/for-institutions/page.tsx`, `app/buying/page.tsx`, `app/markets/kenya-bonds/page.tsx`,
`components/layout/Footer.tsx`. No prices or figures changed; two timing claims removed.

Checks: `npx tsc --noEmit -p .`, `npx eslint` on changed files, `python3 -m pytest -q tests/site` (311 passed, 13
skipped), `next build` (2,021 pages), `scripts/site-qa.mjs` PASS on the usual list (84 × 4) and on this pass's 64 pages
(64 × 4), all with `--skip-links '^/api/data/'`.

## Follow-up, same day (24 Dec): the items left above

- **Phone pricing grid** (`/pricing` "What each plan includes"): the four plan columns were sized by their content at
  390px (Open, Pro and Team bunched, the last column wide). The table is now fixed-layout at every width (feature
  column 34% on phones), text cells 11px on phones and hyphenated, so "Summaries" and "By agreement" fit unbroken.
- **Today's Companies & IPOs row**: Markets-desk Receipts about the share market (NSE, shares, listings, CDSC) were filed
  under "Borrowing" with the bills and the shilling, so the row got nothing new after October (the 24 Dec NSE share
  levy Receipt sat under Borrowing). They now go to Companies & IPOs (`receiptTopic`, `lib/front-page.ts`), and a row
  whose newest story is over 30 days old is placed below the fresh rows. On 24 Dec the levy Receipt is the lead story,
  so the row still shows October items, now last.
- **Central banks' own dates** ("07/10/2026", "30-11-2026", "2026-10-05") read "7 Oct 2026" on `/east-africa` and the
  `/rates/policy` board (`eaBankDate`; day-first, as every bank on the board prints them; anything else, e.g. "4th
  Quarter 2026", as printed). A reader abroad could not tell 7 October from 10 July.
- **`/pack` checkout on production**: both Paystack buttons ("Subscribe the committee", "Subscribe with alerts") render on
  the live deployment; sandbox only.
- **Kenya figures late**: not a reader bug. Since early December centralbank.go.ke answers automated requests, GitHub's
  included, with a Sucuri firewall JavaScript challenge (status 307, "Javascript is required", read with the Probe
  workflow on 24 Dec), so the bill and bond readers and the CBK policy-rate read get no page. Getting around a
  publisher's bot check is not something the site does; the routes are CBK allowlisting `AfronomicsBot`, or the desk
  entering results from the published notices. For the founder.
- Still left: the 2026 launch-rate line (the founder will handle it); `/east-africa`'s alert box and Morning band
  (different products, kept).

# Weekly pass 9: 31 December 2026 (ISO week 53, slice g–l)

**Scope.** (a) Header, phone menu (opened, light and dark) and tab bar, footer, Today, `/pricing` (with the pilot and
invoice forms), the pilot path (`/data/frontier-local-debt#pilot`, the footer and menu pilot buttons, `/thank-you`, and
the address a prospect would type, `/pilot`), `/data/frontier-local-debt`, `/markets/bonds`, `/for-institutions`, `/pack`.
(b) Pages changed in the last 7 days. `main` was squashed again on 26 Dec (`9ead0a1`, 1,378 files), so the week was
read from the later commits: Today's country switch and plainer headlines (#437: `/`, `/about`, `/editorial-standards`,
`/record`, `/pricing`, `/markets/bonds`, `/data/frontier-local-debt`, the Receipt view), South Africa's bond auctions
(`/markets/bonds/southafrica` and its dated pages), the 2026 borrowing report (`/reports/what-africa-paid-to-borrow-2026`,
#438), the pilot key's no-code route (D-041, `PilotForm`), six new Receipts (26–31 Dec), five Pulses and the 28 Dec
fix to tables in a Receipt's night panel. (c) Slice g–l (week 53 mod 4 = 1): every sitemap page whose first segment
starts g–l — `/guides/where-your-shilling-earns-most`, `/imprint`, `/institutions` and its 6 files (all checked),
`/learn` and its 4 languages with 20 lessons (each index and 3 lessons, one per template, checked), the 4 `/legal/*`
pages, `/licensing` — plus `/lite`, which is not in the sitemap. 63 pages in the pass list, at 390px and 1280px, light
and dark, on a production build (`NODE_USE_ENV_PROXY=1`; Supabase and the upstreams unreachable from the sandbox).
(d) Site QA on `main`: the latest run (52899802913, `59e827f`) and the one before it passed; run 52876263253 (01:09 UTC,
`3929619`) **failed** with one copy finding on `/markets` 1280-light only. The artifact download
(`productionresultssa*.blob.core.windows.net`) still answers 403 here, so the job log was read: no site change came
between that run and the next green one, and `/markets` is the page that shows the Wire, other publishers' live
headlines (the allowlist already carried one such headline, "10% rental guarantee"). Not reproducible on the tip; the
cause is fixed below (finding 8).

Screenshots: session scratchpad, `…/scratchpad/uiux-2026-12-31/` (`before-<page>-<width>-<theme>.png` and the matching
`after-…`, 2x).

## Baseline

| Check | Before | After |
| --- | --- | --- |
| Site QA on `main` (CI, three runs) | 2 PASS, 1 FAIL (copy, `/markets`, a live Wire headline) | the Wire is outside the copy rules |
| Site QA, usual list (86 pages × 4, 1,131 links; after: 87 with `/lite`, 1,132) | PASS | PASS |
| Site QA, this pass's pages (63 × 4, 390 links; before on a build of `59e827f`) | FAIL, 2 (`/lite` has no site header or footer, by design) | PASS (allowlisted with the reason) |
| `/institutions/cbk` height at 390px | 18,226px (22 full story cards, the newest 21 Oct) | 5,566px (5 Receipts to 31 Dec, then 22 one-line rows) |
| `/learn` loan calculator figures visible at 390px | 1 of 3 per method (monthly; total interest and total repaid off-screen) | 3 of 3 |
| `/learn` savings rate box on load | `2.7624999999999997` | `2.76` |
| ISO dates on `/lite` (bill table and next auctions) | 15 | 0 |
| `afronomicsfeed.com/pilot` | 404 | the pilot form (`/data/frontier-local-debt?from=short-pilot#pilot`) |
| Share bars on the legal pages (terms, privacy, cookies, disclaimer, imprint) | 5 | 0 |

## Findings, ranked (trust and conversion first)

1. **The pilot address a prospect would type was a 404.** Every pilot button goes to
   `/data/frontier-local-debt#pilot`, but "afronomicsfeed.com/pilot", the address someone would say on a call or in a
   WhatsApp message, answered "This file is not on the desk". *Fixed:* `/pilot` is a short address (like `/pay`) that
   lands on the pilot form, tagged `?from=short-pilot` so the form records where the request came from.
2. **The loan calculator hid the totals on a phone.** On `/learn` (and the four language indexes) the result was a
   four-column table; at 390px only "Monthly payment" was on screen, and "Total interest" (in bold) and "Total repaid",
   the figures the lesson beside it tells readers to ask a lender for, sat behind a sideways scroll. *Fixed:* below
   `sm` each method is one block with its three figures side by side, in whole shillings; the table stays from `sm`.
3. **The savings calculator opened on a floating-point artefact.** The rate box read `2.7624999999999997` (the bank
   savings average × 0.85) while its button said 2.76%. *Fixed:* the opening value is rounded as the buttons round it.
4. **Institution pages were an 18,000px wall of cards, two months stale.** `/institutions/cbk` listed 22 briefs as full
   cards (summary, three bullets, two rows of chips each), the newest from 21 October, while twenty Receipts this
   quarter cite the CBK's own releases. *Fixed* (`app/institutions/[slug]/page.tsx`): "Latest Receipts citing CBK" (the
   five newest whose sources link to the institution's own site; 31, 28, 26 and 24 Dec on CBK today), then the briefs
   and explainers as one-line rows (kind, date, reading time, title; 44px targets). 18,226px → 5,566px on a phone.
5. **The Arabic lessons printed their source date backwards.** The ISO date after each source ("· 2026-10-05") was
   reordered by the right-to-left text into "-2026 05-10". *Fixed:* dated in the lesson's language like the "data to"
   line under it ("5 أكتوبر 2026", "5 octobre 2026"), inside `<bdi>`.
6. **`/lite`, the page for small data bundles, printed ISO dates** in its Treasury-bill table and its next-auctions
   list ("2026-12-28", "2027-01-04"), as passes 7 and 8 removed elsewhere. *Fixed:* "28 Dec 2026" (Kiswahili "28 Des
   2026").
7. **Today's first-visit line looked like an empty text field.** Under the five rates, a full-width bordered box held
   only "Come back tomorrow to see what changed since this visit." in muted text: the shape of an input, with nothing
   to do. *Fixed:* the invitation keeps the line's height (nothing below moves when a return visit fills it) but drops
   the border and fill; the box frames only a real "since your last visit" line.
8. **Site QA could go red on another publisher's headline.** The copy rules read the whole page, including the Wire's
   live headlines on `/markets`, `/news` and the country files; the 01:09 failure on `main` was one finding there,
   gone at the next run. *Fixed:* `WireList` marks its list `data-third-party`, and `scripts/site-qa.mjs` hides marked
   elements while it reads the copy (documented in `docs/qa.md`). Our own copy is still checked everywhere.
9. **Smaller fixes:** the "Branded live-rates widget" was "updated the moment each result lands" (`lib/billing/ratecard.ts`,
   on `/prices` and `/advertise`); results are read and checked first (pass 8, `data/latency.json`), so it now says
   "updated as each result is read and checked" (price unchanged). `/licensing` headed its plans "Licences / Licences"
   (kicker "Plans" now). The local-price country picker in the pilot and invoice forms was cut off at 390px ("Choose the
   country your institution is incorp…"; now "Choose the country of incorporation"). The legal pages and the imprint
   carried the six-button share bar under their title (removed: `ProsePage` takes `share={false}`). On `/learn` at
   1280px the one-lesson Borrowing track stretched into a box two-thirds empty beside Saving (`items-start`). A
   Receipt's chart tools wrapped "Share" alone onto a second line on a phone (two by two now).

## Left, and why

- **For the founder, today: the 2026 launch-rate promise goes wrong tomorrow.** `/prices` says "Launch rates hold for
  twelve months for anyone who signs during 2026." and `/advertise` "Rates hold for twelve months for sponsors who sign
  during launch"; the Morning sponsor line in the rate card says "sponsors who sign at launch keep the launch rate for a
  year". From 1 January the first offer has expired on the page that makes it. Not changed: the founder will handle it.
- **"less than this year's rewritten bill"**: the 30 Dec Receipt "Nigeria budgets NGN 19.5trn for its lenders in 2027,
  less than this year's rewritten bill" is on Today's Government borrowing row; from tomorrow "this year" reads as 2027.
  Editorial copy that is already in the social log; for the desk ("than 2026's rewritten bill").
- **Today's "Kenyan institutions from KES 16,000"** against the Committee pack's KES 12,000 a month (carried over from
  pass 8): a price line, so the founder's call.
- **`/licensing` has three forms in a row** (pilot, local-price invoice, "Request a licence or a trial feed"); the last
  overlaps the first. Kept: each feeds a different desk queue.
- **The borrowing report's charts** (`lib/reports/borrowing-2026.ts`) draw 12.5-unit text in a 440-unit SVG, about 9px on
  a phone, and the same function draws the committed PDF; enlarging it means reprinting the documents.
- **South Africa's bond card** leads `/markets/bonds` with a newest auction of 29 Sept 2026; the gap is disclosed
  ("South Africa's newest auctions arrive weeks late because its Treasury updates the workbook then").
- **The measured experiments** (PilotOffer placement, the #353 pack line, D-039, D-041) untouched; the only change in
  the pilot form is the country picker's placeholder text.
- Carried over: `/data/frontier-local-debt` "Full history: free 30-day pilot" on every card; `/pricing` hero lede length;
  the plan grid's feature column on phones; Nigeria's two "5y" rows without issue codes; JPMorgan's "new" index;
  `/east-africa`'s alert box and Morning band; the `/markets` "10% rental guarantee" allowlist entry, now redundant.

## Changed in code

`next.config.ts`, `components/learn/LoanCalculator.tsx`, `components/learn/SavingsCalculator.tsx`,
`app/institutions/[slug]/page.tsx`, `app/learn/[lang]/[slug]/page.tsx`, `app/learn/page.tsx`, `app/lite/route.ts`,
`components/home/SinceLastVisit.tsx`, `components/data/WireList.tsx`, `scripts/site-qa.mjs`, `docs/qa.md`,
`lib/billing/ratecard.ts`, `app/licensing/page.tsx`, `components/billing/PilotForm.tsx`,
`components/billing/InvoiceRequestForm.tsx`, `components/data/ProsePage.tsx`, `app/legal/{terms,privacy,cookies,disclaimer}/page.tsx`,
`app/imprint/page.tsx`, `components/charts/ChartTools.tsx`, `tests/site/pages.json` (`/lite`), `tests/site/allowlist.json`
(`/lite` has no site header or footer by design). No prices or figures changed; one timing claim removed.

Checks: `npx tsc --noEmit -p .`, `npx eslint` on changed files, `python3 -m pytest -q tests/site` (326 passed, 13
skipped), `next build` (2,145 pages), `scripts/site-qa.mjs` PASS on the usual list (87 × 4) and on this pass's 63 pages
(63 × 4), all with `--skip-links '^/api/data/'`.
