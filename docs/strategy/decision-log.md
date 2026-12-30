# Decision log

One entry per decision or experiment: what we believed, what we did to test it, what happened (with evidence), and
what we changed. Newest at the bottom. Read this first every week.

---

### D-001 · 12 Oct 2026 · Consumer tools would bring paying readers
- **Believed:** free consumer tools (pay and rent check, loan-cost scorecard, reader price reports, chama planner,
  diaspora desk) would build an audience that converts to paid.
- **Did:** built and launched them between 9 and 12 Oct.
- **Happened:** 1 reader report in total across all crowd tools; 88 people since 7 Oct; Google sent 10 views in 14
  days; USD 0 collected. (VERIFIED, our database.)
- **Changed:** these move to PARK: kept live, no more building or promotion until there is traffic. No new
  consumer features before the wedge's paid gate.

### D-002 · 12 Oct 2026 · Tender alerts as a quick paid product
- **Believed:** Kenyan SMEs would pay KES 500 a month for daily tender alerts from the regulator's open data.
- **Did:** built the reader, /tenders, alerts and Paystack payment.
- **Happened:** the regulator's OCDS file is a monthly snapshot (30 Sep; 97 open of 4,830 releases); the live list
  returns 429 to every automated request. Daily alerts can't be delivered honestly.
- **Changed:** wording corrected (no "every morning"); product moved to PARK. A request to PPRA for daily open data
  would revive it (founder action).

### D-003 · 12 Oct 2026 · "Paystack is still in test mode"
- **Believed (wrongly):** Paystack only took test payments, because the only payment recorded was a test.
- **Did:** checked the live site's key type through the tender-alert sender, without exposing the key.
- **Happened:** `paid: true`, so a live key is set. The founder had said so.
- **Changed:** state facts only after checking them. Payments are not the constraint; demand is.

### D-004 · 12 Oct 2026 · The wedge: African local-currency debt data for frontier-debt investors
- **Believe:** frontier and EM local-debt teams will pay USD 1,500 a month for a checked, same-day African
  auction feed, because JPMorgan's GBI-EM Edge (launched end-Sep 2026) puts about 44.5% of its weight on Africa.
- **Evidence so far:** the index and its weights as reported by Reuters (via Kitco), CNBC Africa and Enterprise;
  terminal prices around USD 32k a seat (NeuGroup). We cover 6 of the 7 African index markets for bills; bonds
  only for Kenya. No buyer has been asked yet.
- **Test (proposed, awaiting approval):** 25 qualified contacts by week 2 (≥ 5 replies); ≥ 3 pilot keys and
  ≥ 2 weekly users by week 4; ≥ 1 payment by week 8; 2 list-price licences by week 12.
- **Kill:** no pilot after 25 qualified contacts, or no payment after 3 used pilots. Next candidate: the pension and
  SACCO Investment Committee Pack.

### D-005 · 12 Oct 2026 · Stop shipping to production until the founder approves the plan
- **Decided:** paused the Wednesday money sprint (it merged code on its own). Built nothing new for production while
  preparing the Phase 0–2 report.
- **Waiting on:** the founder's go-ahead (see section 8 of `phase-0-2-report.md`).
### D-006 · 12 Oct 2026 · Wedge refined by competitive research: bonds first, a price ladder, all index markets
- **Believed:** the wedge was "African auction data", led by our T-bill coverage, at USD 1,500 a month.
- **Did:** five parallel research passes (`competitive-landscape.md`).
- **Happened:** GBI-EM Edge holds only bonds of more than 2.5 years; T-bills are context, not the product. Its
  African markets include Morocco (8%), Tunisia (5.3%), Côte d'Ivoire and Angola, which we did not list; Senegal is
  not confirmed. USD 1,500 a month is terminal-seat money for a feed that has Kenyan bonds only. The empty band is
  USD 3–20k a year. The buyer pool is about 100–180 institutions (E).
- **Changed:** the product page now shows every African Edge market with honest status, and a ladder (Analyst
  USD 250, Team and API USD 1,500, Enterprise from USD 5,000). Bond readers built in the order Zambia, Egypt,
  UMOA-Titres (8 WAEMU countries), Nigeria, South Africa, Uganda, then Morocco, Tunisia, Angola. 55 prospects logged.
- **Test:** pilot conversations should confirm or move the Analyst price; 10–15 portfolio-manager interviews.

### D-007 · 12 Oct 2026 · Consumer side: sponsorship and remittance referrals, not subscriptions; a legal check
- **Evidence:** Stears' consumer tier gave way to B2B (75% of revenue by 2022); Proshare asked readers for
  donations; only remittance firms run public affiliate programmes (WorldRemit about GBP 30 a customer).
- **Changed:** no consumer paywall. Consumer tools stay parked except remittance referrals once you have joined
  those programmes.
- **Risk flagged:** Kenya's CIS Regulations 2023 (LN 173/2023) restrict advertising of collective investment
  schemes to licensed persons. The fund "Open an account" buttons and any paid fund listing need a lawyer's view.

### D-008 · 12 Oct 2026 · Bond coverage: Zambia and Egypt added (3 of 9 African Edge markets for bonds)
- **Did:** built readers for the Bank of Zambia (JSON:API plus results PDFs) and the Central Bank of Egypt
  (historical-data workbooks), checked on GitHub's network before scheduling.
- **Happened:** Egypt gives 1,577 bond auctions back to 2005 (fixed, zero-coupon and floating-rate), with
  required, submitted and accepted amounts, yield range and coupon. Zambia gives yields and ISINs per tenor; amounts
  parse from the newer notice PDFs only (20 of the 43 newest results), older layouts left null rather than guessed.
  (VERIFIED, inspect runs on 12 Oct.)
- **Changed:** both readers on the two-hourly schedule; `/api/v1/bonds` serves Kenya, Zambia and Egypt in one shape
  (bid-to-cover = bids / amount accepted in every market). Next: UMOA-Titres (8 WAEMU countries), then Nigeria.
- **Outreach:** a draft note and follow-up plan are in `outreach-draft.md`, waiting for the founder's approval.
  Nothing has been sent.

### D-009 · 12 Oct 2026 · WAEMU (8 markets, including Côte d'Ivoire) added through UMOA-Titres
- **Did:** mapped UMOA-Titres' issue listing (1,711 issues, 3,854 security lines since 2017) and each issue's
  results panel; built `umoa_bonds.py`, which pairs each result with its security line and drops any it cannot pair.
- **Happened (VERIFIED, live inspect on 12 Oct):** the five newest issues (Senegal, Burkina Faso, Côte d'Ivoire,
  Niger, Mali) read with tenor, coupon, bids, accepted amount, prices and weighted average yield.
- **Changed:** scheduled (250 new issue pages a run, newest first, so the history fills in about 7 runs);
  `/api/v1/bonds/waemu?issue=senegal`. Bond coverage now: Kenya, Zambia, Egypt and the 8 WAEMU markets. Next:
  Nigeria (DMO), then South Africa and Uganda.

### D-010 · 12 Oct 2026 · Nigeria and Uganda bonds added; South Africa deferred
- **Did:** Nigeria from the DMO's 144 monthly auction summaries (Feb 2013 to Sep 2026); Uganda from the Bank of
  Uganda's 112 bond notices (text, or OCR for image-only notices), each row cross-checked against the notice's own
  bid-to-cover.
- **Happened (VERIFIED, live inspect on 12 Oct):** Nigeria Jul–Sep 2026 and Feb 2013 parse fully; Uganda's 7 Oct
  2026 auction parses fully; image-only Uganda notices need the OCR the scheduled run installs.
- **Changed:** bond coverage is now Kenya, Nigeria, Uganda, Zambia, Egypt and the 8 WAEMU markets: every African
  GBI-EM Edge market except Morocco, Tunisia, Ghana (0.3%) and Angola. South Africa is deferred: it is not in Edge,
  and the Reserve Bank's results search was failing on 12 Oct. Next: Morocco (8%) and Tunisia (5.3%).

### D-011 · 12 Oct 2026 · Morocco (8% of GBI-EM Edge) added; Tunisia blocked for now
- **Did:** Bank Al-Maghrib blocks GitHub's network (CloudFront 403); the Ministry of Economy and Finance's communiqués
  page carries the Treasury's weekly "Résultat de l'adjudication" PDFs and answers. Built `morocco_bonds.py`: one line
  per security with bids (amount, average price and rate) and accepted (amount, price, TMP, previous TMP).
- **Happened (VERIFIED, live inspect on 12 Oct):** the four newest auctions parse after one fix (a missing colon);
  lines the Treasury rejected keep their bids with nothing accepted. The year filter works but each year page lists
  only its latest ~5 PDFs, so deep history needs paging (not done yet).
- **Tunisia:** the Treasury domain does not resolve and the central bank's site shows no auction results; only press
  reports found. Left as a gap, shown honestly on the product page.

### D-012 · 12 Oct 2026 · Check against the prompt: building has run ahead of proof
- **Observed:** since the go-ahead, the work has been Phase 4 (build): bond coverage went from 1 to 15 markets
  (Kenya, Nigeria, Uganda, Zambia, Egypt, Morocco, 8 WAEMU). Phase 3 (prove that someone pays) has not started: 0 of
  55 prospects contacted, 0 pilots, USD 0 collected. The prompt says build what is proven; coverage was built ahead of
  proof, on the reasoning that a pilot offer with Kenya alone was too thin to test the wedge fairly.
- **Changed:** coverage is now enough to run the D-004 test. No new markets until the outreach note has gone to
  the first 10 prospects (founder action) and the first replies are in. Build work in the meantime is limited to
  what makes the pilot convincing (the "Latest results" cards, the sample pack) and keeping readers healthy.
- **Kill rule stands:** no pilot after 25 qualified contacts, or no payment after 3 used pilots.

### D-013 · 13 Oct 2026 · Outreach wave 2 sent; daily desk and sale watch running
- **Did:** 15 more pilot notes sent on 13 Oct (14 wave-2 institutions plus Allan Gray), each address confirmed on the
  institution's own page first (probe run); 5 unconfirmed addresses dropped. Claims trimmed to what the site shows
  (Morocco left out until its data landed; "alerts" removed from the pilot offer). Ninety One's send was blocked by the
  session's safety check and waits in the founder's Gmail drafts.
- **Happened (VERIFIED):** 21 institutions now "contacted" in `deals`; one follow-up each on 21–22 Oct, then stop.
  Payments: 0 real (1 test). Leads: 0.
- **Changed:** the founder delegated day-to-day management. Routines: sale watch every 2 hours (07–21 Nairobi) with
  a FIRST SALE alert; desk operator and customer support three times each weekday; weekly money sprint re-enabled.

### D-014 · 13 Oct 2026 · Country pricing approved (docs/strategy/country-pricing.md)
- **Decided by the founder:** all three recommendations.
  1. Local-institution prices in local currency at 60% of the USD list (South Africa, Egypt, Morocco), 50% (Kenya,
     Nigeria, Ghana, XOF) and 40% (Uganda, Tanzania, Rwanda, Zambia, Malawi, Mozambique), only for organisations
     incorporated, headquartered, licensed and ultimately owned in that country, users in-country, no redistribution.
     Global managers, sell-side desks (including Standard Bank and Absa CIB) and DFIs pay the USD list.
  2. Payment phase 1: one Kenyan Paystack account (KES incl. M-Pesa, and USD cards); other markets see their local
     price and pay a fixed USD equivalent by card, institutions by invoice. Local accounts (Paystack NG/GH/ZA,
     Flutterwave) only when sales in a market justify a local entity.
  3. Timing: the local-institution price sheet is offered now, with the pilot offer and on request; the
     country-priced reader page waits until the first payments. Reader prices unchanged for now (global stays USD 12).
- **Re-pricing rule:** review quarterly; re-price a market when its 30-day average FX is more than 10% off the table
  rate, at once above 20%; increases with 30 days' notice, at most every 6 months.
- **Test:** local-institution pilots requested from Kenya/Uganda/Nigeria within 60 days; if none, drop the sheet.

### D-015 · 13 Oct 2026 · Institutional checkout charged in KES
- **Decided by the founder:** Analyst and Team & API are charged in Kenyan shillings at the rate card's KES 129 to the
  dollar (KES 32,250 and KES 193,500 a month), so M-Pesa, cards and Pesalink all work. PAYSTACK_CURRENCY stays KES
  (verified 13 Oct: set to KES in Vercel for production and preview, the same as the code's default; the live test
  payment settled in KES by M-Pesa). USD list prices stay on the page.
- **Open:** confirm in the Paystack dashboard that M-Pesa accepts KES 193,500 in one payment; until Paystack plan
  codes are set (none are set in Vercel as of 13 Oct), each purchase is one month and does not renew (the page says so).

### D-016 · 13 Oct 2026 · Master plan v2 approved (docs/strategy/master-plan-v2.md)
- **Decided by the founder:** the plan and its 90-day build list, with F1 as follows. Free for everyone: reading the
  site, every table and chart, citing with credit, and the API for the latest 12 months at up to 100 rows a call. A key
  (pilot or paid) is needed for full history, bulk downloads over 100 rows, and any commercial use including internal
  use at a fund, bank or firm. Redistribution is Enterprise only (the "from KES 7,500" line goes).
- **Build now:** (1) measured publication latency per market, (2) bond-result email alerts for key holders,
  (3) API key issued automatically on a Team payment, expiring with the paid period, (4) one set of free/paid terms
  across /developers, /licensing, /data-api and the rate card. The money sprint routine is pointed at this list and the
  D-004 numbers (F6).
- **Gated:** items 5–10 wait for their evidence (first pilot key, first payment, a request, or the D-004 result).
- **Test:** within 30 days, at least 3 pilot keys used on 5+ days; if 0 after 25 contacts, the D-004 kill rule applies.

### D-017 · 13 Oct 2026 · Sales guardrails approved; sales operator switched on
- **Decided by the founder ("approve sales guardrails"):** (A1) the email texts in `docs/sales/sequences.md` are
  approved, so the sales operator may send them (not only draft) to people allowed by `docs/sales/sales-operator.md`
  §2: those who requested a pilot, hold a key, paid, or replied. (A3) One 15-day pilot extension per organisation,
  only if its key was used on at least 5 distinct days. (A4) A deal is set to `won` automatically when a real checkout
  payment (status <> 'test') arrives, with the payment date as `signed_at`.
- **Unchanged guardrails (`docs/sales/playbook.md` §6):** rate-card prices only; the local-institution price only after
  written confirmation of the D-014 eligibility points; Enterprise, discounts, contract terms, liability, exclusivity,
  redistribution, legal, invoices/POs, refunds, new cold contacts and anything uncertain go to the founder.
- **Operational:** weekday sales-operator routine 09:23 Nairobi plus a Friday pipeline report. If Gmail sending is
  blocked by the session's safety check, the operator saves a draft and lists it for the founder.
- **Test:** by 13 Nov, at least 3 pilots used on 5+ days and 1 payment; if 0 pilots after 25 contacts, D-004's kill
  rule applies.

### D-018 · 14 Oct 2026 · Rebuild brief adopted; Phase 1 (Shell) approved and released
- **Decided by the founder:** the rebuild brief (`docs/rebuild/BRIEF.md`) is the plan for the front of the site and
  the Desk layer; the data engine stays. Phase 1 plan approved "with your recommendations": hubs link to existing
  pages (no mass move of addresses), Casebook stays out of the navigation until Phase 2 ships real cases, parked
  routes redirect permanently except `/chama` (live until end of October), Kiswahili Today in Phase 2.
- **Released:** PR #129 merged 14 Oct after build, tests and site QA passed and the founder said "release it".
- **Next:** Phase 2 (Casebook) plan in `docs/rebuild/phase-2-plan.md`, for approval before any code.

### D-019 · 14 Oct 2026 · Receipts adopted; interface standard; editorial calls ledger rules
- **Decided by the founder:** `docs/rebuild/RECEIPTS.md` is the plan for the daily verdict (phases R1 to R6), built
  together with the interface redesign (`docs/rebuild/phase-7-plan.md`). Phase 7a and Receipts R1 approved with the
  recommendations and released as PR #137. Named-company verdicts are allowed under RECEIPTS.md section 2; until the
  first 30 have run cleanly, each needs the founder's one-tap approval, and a Receipt on a live public offer gets a
  Kenyan securities lawyer's read first.
- **Speed budget:** layout shift budget set to 0.1 (Google's "good" threshold) instead of the plan's 0.05;
  `/rates/kenya`, `/registry` and `/receipts` come under 0.05 in 7b.
- **Editorial calls ledger (R2, `docs/rebuild/receipts-r2-plan.md`):**
  - A narrow exception to D-005: a pull request may merge without the founder's approval when it touches only
    `data/forecasts/editorial.json`, every check passes, and each outcome it adds quotes its source and links to it.
  - A call whose check date has passed when its Receipt is published is never written (no credit for hindsight); it
    is listed as not recorded.
  - A void call (the event could not happen) stays visible with its source and is left out of the hit rate.

### D-020 · 15 Oct 2026 · Quickmart Receipt published; legal read waived by the founder
- **Decided by the founder:** publish the Quickmart IPO Receipt as written, without the Kenyan securities lawyer's
  read that D-019 requires for a verdict on a live offer. The founder takes responsibility for its Opinion paragraphs.
  This waiver is for this Receipt only; the D-019 rule stands for later ones.
- **Disclosure confirmed by the founder:** Afronomics and its founder hold no Quickmart shares and earn nothing from
  the offer.
- **Checks done first:** every figure checked against the information memorandum (`docs/rebuild/quickmart-source-checks.md`).
- **Until R3:** the full file shows as "Coming with Pro", listing what it will hold; nothing is sold as already
  delivered. (The R3 paywall decision becomes D-021.)

### D-023 · 15 Oct 2026 · Infrastructure bond and 2024 Eurobond Receipts published; Safaricom held for a legal read
- **Decided by the founder:** both verdicts approved and published ("approved, disclosure confirmed, publish the bond
  and eurobond"). Both are verdicts on government borrowing, not on a named company, so the D-019 legal read does not
  apply.
- **Disclosures confirmed by the founder:** Afronomics and its founder hold no IFB1/2024/8.5 bonds and no Kenya
  Eurobonds.
- **Checks done first:** the bond against the CBK results notice and prospectus; the Eurobond against the offering
  circular, CBK weekly bulletins and the Republic's tender-result notices (`docs/rebuild/*-source-checks.md`). Claims
  that could not be confirmed from a source page were removed or attributed, not published as fact: the tendered
  amount and settlement date of the 2024 tender, the October 2025 coupons, a maturity day, and an "ever" in the bond
  verdict (now "in more than a decade", which our auction file supports).
- **Not published:** the Safaricom stake-sale Receipt stays a draft until a legal read, because the sale is in active
  litigation (High Court ruling of 15 Sep 2026; Court of Appeal refused a stay on 13 Oct 2026).

### D-024 · 16 Oct 2026 · Four data-led Receipts published; three named-company Receipts held for a legal read
- **Decided by the founder:** four verdicts approved and published ("Approved"; disclosures confirmed one by one):
  the T-bill party is over, the shilling that stopped falling, SACCO savings and the deposit guarantee fund, and where
  the Housing Levy money went. None is a verdict on a named company, so the D-019 legal read does not apply.
- **Disclosures confirmed by the founder:** Afronomics and its founder hold no Kenyan Treasury bills or money market
  fund units; no US-dollar loans, deposits or currency positions; no deposits or shares in any SASRA-regulated SACCO;
  and no contracts, units or allocations under the Affordable Housing Programme.
- **Checks done first:** each Receipt was drafted against primary documents and then re-checked independently
  (`docs/rebuild/*-source-checks.md`, "Second check"). The second check corrected: T-bill withholding tax paid upfront;
  the shilling's stability band (KES 128.55 to 129.96); "cannot pay" softened to SASRA's "yet to be operationalised";
  and the Housing Levy headline narrowed to the 142 affordable housing projects the Auditor-General site-checked.
  Claims resting on press reports alone were cut or attributed.
- **Not published:** Fuliza (Safaricom, NCBA, KCB, Sidian), banks and government securities (KCB, Equity, Co-op) and
  Kenya Airways stay drafts until a legal read; Kenya Airways also has three open checks and should carry KQ's dispute
  of the Treasury's default figures.

### D-025 · 16 Oct 2026 · Banks and government securities Receipt published after the in-house legal read
- **Decided by the founder:** verdict approved and published ("approved, disclosure confirmed, publish the banks
  story"). It names KCB, Equity and Co-operative Bank, so D-019 applied; the in-house legal read
  (`docs/legal/read-2026-10-16-held-receipts.md`) rated it low risk once its wording edits were made.
- **Disclosure confirmed by the founder:** Afronomics and its founder hold no shares in KCB Group, Equity Group
  Holdings or the Co-operative Bank of Kenya, and no Kenya government securities.
- **Still held:** Fuliza until Safaricom has had a right of reply; Kenya Airways until KQ has had a right of reply and
  the three open checks are closed; the Safaricom stake sale until an advocate has reviewed it (the six questions in
  the legal read, section 6). Their wording edits from the legal read are merged; they stay drafts.

### D-026 · 16 Oct 2026 · Signature look: Laterite, with Kente Gold's double-underlined totals
- **Believed:** the site had no signature look (navy, jacaranda and generic cards), so a screenshot or a WhatsApp or
  LinkedIn thumbnail was not recognisably Afronomics.
- **Did:** built three token-level options on a preview branch (`rebuild/signature-look-preview`) with Today, a
  Receipt, the share card at 1200x630 and at 300px wide, light and dark: A Kente Gold (gold on ink, double-ruled
  totals), B Laterite (terracotta masthead, "Receipt" stamp, torn-slip frames) and C Malachite (banded green).
- **Decided by the founder:** **B, Laterite**, with **A's double-underlined totals** on key figures (in laterite,
  instead of B's highlighter swipe). A and C rejected.
- **Changed:** Laterite `#B3401F` (text `#A33A1C` on light, `#F2916D` on dark) is the site's only signature: a
  laterite masthead, laterite section rules, double-ruled key figures, the stamp on every Receipt, torn-slip chart
  frames, the stamp-disc "Af" mark (favicon and app icons too) and the cream-slip share card. The "down" red moved
  from `#C2352B` to crimson `#C4263E` (dark mode `#FF8A7A` to `#FF7F98`) so a fall never reads as the brand. Card and
  email colours live in `lib/brand/card-style.ts`. Built on `rebuild/signature-look`; not merged until approved.

### D-022 · 15 Oct 2026 · Dangote refinery IPO Receipt published; legal read waived by the founder
- **Decided by the founder:** verdict approved (one tap, D-019) and the Receipt published without the securities
  lawyer's read. The founder takes responsibility for its Opinion paragraphs. The waiver is for this Receipt only; the
  D-019 rule stands for later ones. (D-021 stays reserved for the R3 paywall, per D-020.)
- **Disclosure confirmed by the founder:** Afronomics and its founder hold no Dangote shares and earn nothing from this
  offer.
- **Checks done first:** every figure checked against the prospectus and the Kenyan GDR memorandum
  (`docs/rebuild/dangote-source-checks.md`). The KES 535 minimum and the 27 October close are attributed in the text to
  Business Today and Capital FM, which say we have not yet seen the amended memorandum; we confirm them when we do.

### D-021 · 15 Oct 2026 · What is free and what is paid; growth order; Auto theme
- **Decided by the founder:** what people share or cite is free; people pay for time saved, being first, and depth.
  - Free: every verdict, call, chart and latest number; the Morning on the site; the latest 12 months of data (CSV and
    Excel); calculators, rankings and share cards.
  - Free with an email address: a Receipt's fact sheet, an alert for its next date, the weekly scorecard of our calls.
  - Pro: a Receipt's full file; the Morning by email and every auction alert; full history, bulk Excel, the API and
    PDF packs; team seats.
- **No hard paywall yet.** Until about 1,000 email sign-ups or 10,000 readers a month, only the full file is Pro.
  After that, what is read to the end but rarely shared is the next candidate for Pro.
- **Order:** the Auto theme; share cards (7b-2), then the T-bill vs money market fund vs SACCO calculator and a weekly
  ranking; My markets, your own alerts and Call it (7b-4); referrals (a month of Pro for three sign-ups). Pro sign-in
  (R3) applies this line.
- **Auto theme:** light from 06:00 and dark from 19:00 by the reader's clock, with Auto, Light and Dark in the menu.


### D-027 · 17 Oct 2026 · Fuliza and Kenya Airways Receipts published without waiting for a right of reply

- **Decided by the founder:** "post the stories, nothing we waiting for". Both go live today and are posted to the
  company page. The legal read (`docs/legal/read-2026-10-16-held-receipts.md`) had recommended a 3-working-day right of
  reply to Safaricom and Kenya Airways first; the founder chose not to wait. Its wording edits were already applied.
- **Disclosure confirmed by the founder:** Afronomics and its founder hold no shares in Safaricom, NCBA, KCB, Sidian
  Bank or Kenya Airways.
- **Kenya Airways check list closed as follows:** the ch-aviation date is confirmed as 1 November 2022 (`datePublished`,
  Probe run 39054162190). Not checked against primary documents, and said so in the text: the half-year 2026 figures
  (attributed to tech-ish and Kenyans.co.ke, unaudited, "we have not checked these figures against the filing"), and the
  48.90% shareholding (attributed to KQ's statement as reported by The Star, with the 50.1% report it disputed). The two
  publication dates stay as recorded in the sources.
- **If either company writes:** under the Defamation Act s.7A a correction or reply runs in the next edition with similar
  prominence. Quote any reply on the Receipt the same day.
- **Still held:** the Safaricom stake sale, until the judgment is read and an advocate has reviewed it (the founder gave no
  instruction to release it).

### D-028 · 22 Oct 2026 · One rule for named companies, institutions and people
- **Believed:** the repository said two things: `README.md`, `AFRONOMICS_BUILD_PLAN.md` and `BRIEF.md` forbade a
  public verdict on a named institution, while `RECEIPTS.md`, D-019 to D-027 and five live Receipts published them.
  `RECEIPTS.md` also said no human approves a Receipt; D-019 required the founder's tap for the first 30.
- **Decided by the founder:** "approve the rule". `docs/editorial/named-institutions.md` is the one rule, and the four
  files now point to it. Data, sector and government-borrowing Receipts are autonomous behind the confirming agent. A
  verdict naming a company, institution or person needs the confirming agent and the founder's one-tap approval on
  `/desk` until 30 have run with no correction (the count starts at 5), a 3-working-day right of reply through
  `desk@` (facts-only may publish first for breaking events), and an advocate's read for a live offer or anything in
  litigation; a waiver is logged as its own decision. Ratings or scores of named institutions follow the same gate,
  with the method public first.
- **Not changed:** the Safaricom stake-sale Receipt stays held. No retroactive right-of-reply emails for Fuliza or
  Kenya Airways (outgoing email is on hold).
### D-029 · 22 Oct 2026 · U2 "Shillings found" plan approved
- **Decided by the founder:** "approve U2 plan" (`docs/rebuild/upgrade-U2-plan.md`), with decisions A to E as
  recommended: count only options a reader can take (never the gap to an average); start the public counter on
  release day with no back-filling; cap each result (KES 500,000 a year; USD 2,000 a year on sending money home);
  ship the line and counter in Kiswahili too; "Shillings found" on Kenya pages, "Money found" elsewhere.
- **Next:** one pull request for the phase; migration 0046 is applied only after the founder approves that pull
  request.

### D-030 · 22 Oct 2026 · No follow-up emails to the wave 2–4 contacts
- **Decided by the founder:** "dont send the follow ups". The one follow-up planned for 21–22 Oct (D-013, D-017) is
  cancelled for every contacted organisation that has not replied (27 in wave 2–4, plus Ashmore and William Blair).
  None was sent. No routine sends one later; a contact who writes to us is answered as usual.
- **Replies on file:** Meristem and ICEA Lion (customer service, passed to their teams); NSSF Uganda, ARM and
  Afrinvest (automatic receipts only).

### D-031 · 22 Oct 2026 · Stories for 27, 29 and 30 Oct approved
- **Decided by the founder:** "approve all three stories": Uganda's one-year bill (#227, Tue 27 Oct), Kenya's 2025/26
  budget review (#228, Thu 29 Oct) and Quickmart's offer closing (#229, Fri 30 Oct).
- Each is released by its scheduled task at 06:45 Nairobi on its day (merge, check live, company-page post, log),
  not before: the Quickmart brief says "closes today".
- The Quickmart brief is facts only, from the company's offer announcement, with no verdict. D-028 rule 4 (advocate's
  read for live offers) is read as covering verdicts; the founder's approval of this facts-only brief is logged here.
- The budget brief does not repeat the Treasury's remark on the Safaricom divestiture (held topic, in litigation).

### D-032 · 22 Oct 2026 · U2 "Shillings found" approved and migration 0046 applied
- **Decided by the founder:** "approve U2 and apply migration 0046". The U2 pull request (#232) is merged and
  `supabase/migrations/0046_shillings_found.sql` is applied to production (new table `found_daily` and the functions
  `af_found_add` and `af_found_total`; nothing existing changed).
- The counter shows once the first result is counted; "since" is the first counted day (no back-filling, D-029 B).
- Differences from the plan, accepted with the pull request: Ghana and Nigeria compared before tax on both sides (no
  tax rule held); "from" prices never used as the cheapest option; the default share card carries no personal figures.

### D-033 · 22 Oct 2026 · U3, U4, U6 and U7 approved as recommended
- **Decided by the founder:** "approve U3, U4, U6 and U7 as recommended". Each pull request (#235, #234, #236, #233)
  is merged with every decision taken at its plan's recommended option.
- **U3 Kenya Poverty Premium** (`upgrade-U3-plan.md` §7): name "The Kenya Poverty Premium"; household examples as
  built; published now with the SACCO-loan and deposit-cover gaps marked and the remittance line marked old; the
  364-day T-bill as the saving comparator; no headline total; English first, `/sw` summary the following month; lives
  at `/data/poverty-premium` with `/method#poverty-premium` and links from `/data` and `/rates/kenya` to follow; the
  monthly workflow runs from the merge.
- **U4 reference rates** (`upgrade-U4-plan.md` §5): loan-app reports stay out of the KCCI; the frozen Monday release is
  the ASBI value of record, later results listed as revisions; no benchmark licences offered until an oversight panel
  exists (terms text stays, no price set); names ASBI and "Afronomics Kenya Cost of Credit Index (KCCI)"; KCCI monthly
  on the first working day; "from" prices shown, not counted; panel shape as in the governance file (names only once
  people agree in writing, any fee the founder's). **Still the founder's:** the method owner's conflicts declaration.
- **U6 Get found** (`upgrade-U6-plan.md` §4): desk@ stays the press contact; mark files offered one by one; outside
  citations listed on `/press` once logged; one WhatsApp Channel in English, Kiswahili text on the desk; the weekly
  press email stays held. **Still the founder's:** create the channel and set `WHATSAPP_CHANNEL_URL` (Vercel, needs
  his yes to the setting); submit the sitemap in Google Search Console and Bing; whether to withdraw the old navy and
  red `public/brand/logo-*` files (no recommendation was made).
- **U7 desks** (`upgrade-U7-plan.md` §7): mandates in `docs/desks/` approved; log only runs that did something, and a
  desk may merge its own docs-only log pull request; quiet lines "No story today.", "No post today.", "Data quiet.";
  escalations at the top of each routine's own report while outgoing email is on hold (sales-operator urgent email
  and D-017 A1 sends stay paused); right-of-reply emails drafted in Gmail and sent only on the founder's yes per
  message; `lib/desk/reference.ts` updated (A1, A3, A4 decided; outreach follow-ups cancelled); compliance stays as
  standing rules. **Still the founder's:** pointing each routine's prompt at its mandate file.

### D-034 · 22 Oct 2026 · No follow-ups; the desk keeps the analytics
- **Decided by the founder:** "no follow ups actually remove this communications also clean up the desk and leave the
  relevant analytics we need". Extends D-030 from the wave 2–4 contacts to everyone.
- **Follow-ups:** none, to anyone. No follow-up emails, no nudges to idle pilots, no asking pilots for payment, no
  deal next steps or next dates. A deal changes only when someone writes to us. Unsent outreach drafts in Gmail
  (Britam, Standard Bank CIB, Global Evolution, Cbonds) deleted.
- **Routines:** the sales operator is switched off. The desk operator and the sale watch never send email: replies
  to people who wrote, and a welcome email on a payment, are left as Gmail drafts for the founder (outgoing email
  is still on hold, D-030, D-033).
- **The desk (`/desk`):** keeps the analytics: readers today, money collected, what needs the founder (access to
  send, inbox items, setup gaps), content and campaigns, reader signals, API key usage, inbound inbox, data health,
  audience, traffic, the funnel, money by product, payments, reader reports and the admin forms. Removed: the
  pipeline board, the four lanes, the D-004 gate, the command centre and strategy board, "Build next", the desks,
  routines, decisions and casebook panels (`lib/desk/reference.ts` and `lib/strategy/board.ts` removed with them;
  the mandates in `docs/desks/` and the case files are unchanged, and cases still open at `/desk/cases/<id>`).

### D-035 · 28 Oct 2026 · The Kenya Treasury Desk leads; the global data licence goes inbound-only
- **Decided by the founder:** "approve D-035" (the recommendation in `founder-strategy-pack.md`, sections A, D and N).
- **Believed:** global funds would license African local-debt data (D-004).
- **Happened:** 35 institutions contacted 12–22 Oct; no genuine reply (customer-service and automatic receipts
  only); 3 keys issued, none used since 14 Oct; USD 0 collected. (VERIFIED, desk and payments, 28 Oct.)
- **Changed:** the lead product is the Kenya Treasury Desk: the Investment Committee Pack (Board Pack KES 18,000 a
  month), same-day auction alerts and the quarterly benchmark, sold to Kenyan SACCOs, pension schemes and their
  administrators, and fund managers. The data licence and API stay on sale at the same prices, answered when someone
  asks, with no new selling effort. Facts only: no recommendation, rating or ranking of a named institution (D-028).
- **Test and kill line:** section K of the strategy pack. Ten paying institutions and KES 300,000 a month booked by
  day 90; fewer than 3 paying after 40 qualified conversations ends the thesis in this form.

### D-036 · 28 Oct 2026 · D-034 lifted for 60 named Kenyan institutions
- **Decided by the founder:** "lift D-034 for the 60 names".
- **Scope:** the 60 institutions in `docs/sales/treasury-desk-targets.md` only. For them, first contact, a follow-up
  the prospect asked for, a named sample pack, quotes, and deal next steps and dates are allowed again. Everyone else
  stays under D-034: a deal changes only when someone writes to us.
- **Not changed:** outgoing email stays on hold (D-030, D-033). Contact goes through the founder's own channels
  (LinkedIn from the founder's own account, phone, introductions, in person); the desk prepares Gmail drafts and sample packs and
  sends nothing. No routine contacts anyone; the sales operator stays off.
- **Before the first conversation:** the CMA disclaimer on the pack pages, and a lawyer booked on the five questions
  in appendix B of the strategy pack.

### D-037 · 9 Dec 2026 · Pilot keys for personal email addresses (money sprint)
- **Found (VERIFIED, read-only SQL, 9 Dec):** 3 genuine pilot requests ever (30 Oct work address, key issued and
  expired; 22 Oct and 8 Dec personal addresses). The two personal-address requests were told "within one working day"
  and never got a key: the desk issues those by hand and has sent no email since D-030/D-034.
- **Shipped:** migration 0052 `af_trial_key_personal` (applied; additive, checked against the live schema): personal
  addresses get the same 30-day key, emailed only to the address on the form, capped at one key per address ever and
  5 a day across everyone (plus the existing 40-a-day cap). `/api/pilot` uses it; the desk inbox gets "send pilot key"
  on waiting pilot requests (the founder's click sends it, nothing scheduled). Form and `/pricing` copy no longer
  promise a desk follow-up before day 30 (D-034).
- **Why it is not a policy change on price or terms:** same pilot, same 30 days, same API limits; only who waits for it.
- **How we will know:** next Wednesday, trial keys issued to personal addresses and whether any key has calls on 2+ days.

### D-038 · 16 Dec 2026 · The committee pack is offered on the Kenya auction pages (money sprint)
- **Found (VERIFIED, read-only SQL, 16 Dec, counts only):** 0 real payments (1 test row ever); deals 90 `prospect`,
  35 `contacted`, 3 `pilot`, 1 `lost`, none changed since 8 Dec; 0 new leads 9–15 Dec; no key issued since 30 Oct and
  0 key calls in the last 7 days; 0 `checkout_start` ever; 0 pilot-form starts and 0 pricing clicks 9–15 Dec.
  `/pack` and `/for-institutions` had **0 visitor-days in 30 days**, although D-035 made the pack the lead product.
  The Kenya bill and bond pages, main and dated, are where Kenyan readers land on debt data, and they offered only
  the global data pilot (main pages) or nothing (dated pages).
- **No build-list item was open:** 5 is blocked by D-034; 6 needs a first payment; 9 needs a pilot to ask; 10 needs
  the D-004 result. 1–4, 7 and 8 have shipped.
- **Shipped:** `components/data/PackOffer.tsx` on `/markets/kenya-tbills`, `/markets/kenya-bonds` and their dated
  auction pages: one line pointing to `/pack` and the existing free sample PDF, the price read from the rate card
  (`rateItem("pack")`), "Information, not advice". `lib/track.ts` keeps which offer was clicked (`,pack`,
  `,pack_sample`, `,pilot`) after the path of `pricing_cta_click`; the live `af_event` already accepts it, so no
  migration. No price, product, Paystack or email change.
- **How we will know:** next Wednesday, `pricing_cta_click` rows ending `,pack` or `,pack_sample` and `/pack` visitor-days
  against this week's 0.

### D-039 · 23 Dec 2026 · The pilot offer on every dated T-bill auction page (money sprint)
- **Found (VERIFIED, read-only SQL, 23 Dec, counts only):** 0 real payments (1 test row ever); deals 90 `prospect`,
  35 `contacted`, 3 `pilot`, 1 `lost`, none touched since 8 Dec; 0 leads since 16 Dec (4 ever); no key issued since
  30 Oct, 0 key calls in the last 7 days; `survey_answers` 0 rows; 0 `checkout_start`, 0 `pricing_cta_click`, 0
  pilot-form events and 0 downloads 16–22 Dec. Page visitor-days 223 against 254 (US 132, Kenya 15, UK 10, Nigeria 7);
  google.com 22, bing.com 9, chatgpt 7. D-038 check: 0 `,pack` or `,pack_sample` clicks, `/pack` 0 visitor-days,
  Kenya bill and bond pages 7 visitor-days (15 the week before), while the Kenya T-bill file is still stuck at 7 Dec
  behind CBK's bot check (`data/health.json`; GitHub run of 22 Dec).
- **The leak:** over 30 days the dated T-bill pages of the ten other markets drew 45 visitor-days, 25 from outside
  the US and 10 from search or answer engines, as many as the main T-bill pages; they were the only auction pages
  with no paid offer (main bill and bond pages carry `PilotOffer`, dated bond pages a pilot card, Kenya pages D-038).
- **No build-list item was open:** 5 is blocked by D-034; 6 needs a first payment; 9 needs a pilot to ask; 10 needs
  the D-004 result. 1–4, 7 and 8 have shipped.
- **Shipped:** `PilotOffer` under the results on `/markets/tbills/[country]/[date]`; its link carries
  `?from=tbills-<market>-<date>`, which `PilotForm` already sends as the lead's source. Same pilot, same copy, no price,
  Paystack, email or migration change.
- **How we will know:** next Wednesday, `pricing_cta_click` on `/markets/tbills/<market>/<date>` paths and any lead
  whose source carries `from=tbills-`, against 0 this week. Small numbers: one click is a signal, zero is not a verdict.

### D-040 · 29 Dec 2026 · Compete globally: open on Africa, plainer headlines, full disclosure, South Africa's bonds
- **Decided by the founder:** "we need to start competing globally", then "Fix all" on six proposed changes.
- **Changed:** Today opens on five governments' one-year borrowing cost with a country switch; headlines carry at most
  two figures (checked in CI from 30 Dec); our tooling is never named to readers; the "Coming with Pro" box on Receipts
  is now "The full working", free, with no checkout beside it; /editorial-standards and /about say AI agents research,
  write and check Receipts and that most go out without a person reading them first; /record explains why the backtest
  is below its target; South Africa's fixed-rate bond auctions since 2010 are added.
- **Exception to D-004** (no new markets before used pilots): South Africa was added at the founder's direct request.
- **Not done:** Ghana's bonds. The Bank of Ghana's notices we found announce its 2026 bond sales but not their results.
  A named editor or board on /about waits for the founder: add them in `lib/people.ts`.

### D-041 · 30 Dec 2026 · Pilot keys lead with the no-code downloads route (money sprint)
- **Found (VERIFIED, read-only SQL, 30 Dec, counts only, 23–29 Dec against 16–22 Dec):** 0 real payments (1 test row
  ever); deals 90 `prospect`, 35 `contacted`, 4 `pilot`, 1 `lost`, the only change the 26 Dec self-serve pilot; 1 lead
  (5 ever; 4 genuine), 1 trial key issued (5 ever, 1 live), **0 key calls** (13 ever, last 30 Oct; no key used on more
  than 1 day); `survey_answers` 0 rows, pilot-form answers FX 2, Eurobonds 1, inflation 1; events: `checkout_start` 1
  (the first ever, `/pricing`, Kenya, 26 Dec, no payment followed), `pricing_cta_click` 6 (5 from that Kenyan reader on
  26 Dec), pilot form 1 start and 1 submit, downloads 0 (all 0 the week before); page visitor-days 293 against 212
  (US 207, UK 14, Kenya 10, Nigeria 8); `utm:linkedin/story` 49, google.com 25, chatgpt 13, bing.com 9. D-038: 0 `,pack`
  clicks. D-039: 0 clicks on dated T-bill pages, 0 leads with `from=tbills-`.
- **The leak:** of 13 keyed calls ever, 11 came from the one pilot who used a key (30 Oct), all in the browser: a
  `/downloads` sign-in and 10 full-history CSVs. The other 2 were one key on 14 Oct; the API has had 1 keyed call. Yet the key email and the form's success
  screen explained the key only as an `Authorization` header with a curl example. The 26 Dec key has 0 calls.
- **No build-list item was open:** 5 is blocked by D-034; 6 needs a first payment; 7 needs an invoice request; 9 needs a
  pilot to ask; 10 needs the D-004 result.
- **Shipped:** one sentence in `lib/billing/pilot.ts` (`PILOT_NO_CODE_LINE`), first in the key email and the success
  screen: open `/downloads`, paste the key once, every CSV gives the full history for 12 hours, the files open in Excel.
  The API comes second. The "already has a key" answer says the same. The success screen's curl line now wraps, so the
  page no longer grows to 534 px on a 390 px phone. Applies to keys issued from now on, including the desk's "send
  pilot key"; nothing is sent to the 26 Dec holder (D-034). No price, Paystack, migration or new-email change.
- **How we will know:** next Wednesday, `data_key_usage` rows on `/downloads/session` or `/data/...` for keys issued
  after today, against none since 30 Oct. Small numbers: one sign-in is a signal, zero is not a verdict.

