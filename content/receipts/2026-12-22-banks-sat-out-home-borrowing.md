---
title: "Kenya's banks sat out KES 671.84bn of new home borrowing: their share fell to 32.68%"
date: "2026-12-22"
type: verdict
status: published
sector: banking
entities:
  - "Kenya's commercial banks (sector holdings of government domestic debt, as the Central Bank of Kenya reports them)"
  - "Kenya's government (domestic debt, Treasury bills and bonds)"
series: kenya-banks
verdict: "In our view, Kenya's banks have stopped growing their lending to the government: since June their share of its home debt fell from 35.72% to 32.68%, which leaves their holdings near KES 2.6 trillion while the debt grew KES 671.84bn; that is the turn borrowers wanted, but it only pays off if the money now goes to them, and lending to the private sector growing 10.6% a year, with bad loans still 13.8% of the book, is a start, not proof."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2026-12-18"
summary: "Between 30 June and 11 December 2026 Kenya's government added KES 671.84bn to its domestic debt, taking it to KES 7,999.04bn, the Central Bank of Kenya's Weekly Bulletin of 18 December shows. Over the same weeks commercial banks' share of that debt fell from 35.72% to 32.68%. Applied to the totals, that leaves banks' holdings within about KES 30bn of where they started: insurers, pension funds and other financial firms took the rest. Bank lending to the private sector grew 10.6% in the year to November. Who lent the government the money, a T-bill auction that drew three times its ask for 91 days, and three dated calls."
desk: "Afronomics Banking Desk"
disclosure: "Afronomics and its founder hold no Kenya government securities and no shares in any Kenyan bank."
sources:
  - name: "Central Bank of Kenya, Weekly Bulletin, 18 December 2026 (Tables 3, 4, 7 and 9)"
    url: "https://centralbank.go.ke/wp-content/uploads/documents/Weekly-CBK-Bulletin-December-18-2026.pdf"
    date: "2026-12-18"
  - name: "Central Bank of Kenya, Monetary Policy Committee press release, meeting of 9 December 2026"
    url: "https://centralbank.go.ke/wp-content/uploads/post/MPC-Press-Release-Meeting-of-December-9-2026.pdf"
    date: "2026-12-09"
  - name: "Afronomics, Kenya's banks earn more from the government than from you? Not yet, but the gap is closing"
    url: "https://www.afronomicsfeed.com/receipts/2026-10-15-banks-lend-to-government"
    date: "2026-10-15"
  - name: "Afronomics, Kenya's borrowing at home: KES 390.9bn in three months, 38% of the year's plan"
    url: "https://www.afronomicsfeed.com/receipts/2026-12-04-borrowing-at-home-first-quarter"
    date: "2026-12-04"
calls:
  - statement: "Commercial banks' share of Kenya's government domestic debt is below 32.68% in the first CBK Weekly Bulletin published in April 2027"
    measure: "Commercial banks' share of government domestic debt (Table 9, 'O/W Commercial Banks'), latest week shown in the first CBK Weekly Bulletin dated in April 2027, in percent"
    comparator: "<"
    threshold: 32.68
    unit: "% of domestic debt"
    check_source: "Central Bank of Kenya, Weekly Bulletin, first issue of April 2027 (centralbank.go.ke, weekly bulletins)"
    check_date: "2027-04-10"
  - statement: "Growth in commercial banks' lending to the private sector is at least 10.6% in the latest month cited after the MPC's February 2027 meeting"
    measure: "Year-on-year growth in commercial banks' lending to the private sector, latest month cited in the CBK MPC press release after the February 2027 meeting, in percent"
    comparator: ">="
    threshold: 10.6
    unit: "% a year"
    check_source: "Central Bank of Kenya, MPC press release after the February 2027 meeting (centralbank.go.ke)"
    check_date: "2027-03-15"
  - statement: "Kenyan banks' gross non-performing loans are below 13.8% of gross loans in the latest month cited after the MPC's February 2027 meeting"
    measure: "Ratio of gross non-performing loans to gross loans, latest month cited in the CBK MPC press release after the February 2027 meeting, in percent"
    comparator: "<"
    threshold: 13.8
    unit: "% of gross loans"
    check_source: "Central Bank of Kenya, MPC press release after the February 2027 meeting (centralbank.go.ke)"
    check_date: "2027-03-15"
followUps:
  - { date: "2027-01-08", what: "CBK Weekly Bulletin: domestic debt and banks' share at the end of December 2026" }
  - { date: "2027-03-15", what: "MPC press release after the February 2027 meeting: private-sector credit growth against the 10.6% call; gross NPL ratio against the 13.8% call" }
  - { date: "2027-04-10", what: "First CBK Weekly Bulletin of April 2027: banks' share of domestic debt against the 32.68% call" }
tiles:
  - label: "Added to Kenya's domestic debt, 30 June to 11 December 2026"
    value: "KES 671.84bn"
    note: "To KES 7,999.04bn; banks' share fell from 35.72% to 32.68%"
    source: "Central Bank of Kenya, Weekly Bulletin, 18 December 2026 (Tables 3, 4, 7 and 9)"
  - label: "Banks' share of each KES 1,000 of new government securities since June"
    value: "KES 35.91"
    note: "At most, on the CBK's shares; on gross debt their holdings fell KES 3.19bn"
    source: "Central Bank of Kenya, Weekly Bulletin, 18 December 2026 (Tables 3, 4, 7 and 9)"
charts:
  - type: line
    title: "Banks' share of the government's home debt has fallen at every month-end since June"
    unit: "Commercial banks' share of government domestic debt, % (CBK Table 9)"
    source: "Central Bank of Kenya, Weekly Bulletin, 18 December 2026 (Tables 3, 4, 7 and 9)"
    data:
      - { label: "26 Jun", value: 35.72 }
      - { label: "31 Jul", value: 35.42 }
      - { label: "28 Aug", value: 34.63 }
      - { label: "25 Sep", value: 34.03 }
      - { label: "30 Oct", value: 33.08 }
      - { label: "27 Nov", value: 32.72 }
      - { label: "4 Dec", value: 32.75 }
      - { label: "11 Dec", value: 32.68 }
    highlight: ["11 Dec"]
  - type: bar
    title: "Other financial firms and insurers took most of the new debt; banks took none"
    unit: "Change in holdings of government domestic debt, 30 June to 11 December 2026, KES bn (CBK shares applied to gross domestic debt; our arithmetic)"
    source: "Central Bank of Kenya, Weekly Bulletin, 18 December 2026 (Tables 3, 4, 7 and 9)"
    data:
      - { label: "Other financial firms", value: 416.45 }
      - { label: "Insurers", value: 101.66 }
      - { label: "Pension funds", value: 62.68 }
      - { label: "General government", value: 44.43 }
      - { label: "Households", value: 27.33 }
      - { label: "Non-residents", value: 20.88 }
      - { label: "Commercial banks", value: -3.19 }
    highlight: ["Commercial banks"]
keyNumbers:
  - value: "KES 671.84bn"
    label: "Added to Kenya's government domestic debt between 30 June and 11 December 2026, to KES 7,999.04bn"
    source: "Central Bank of Kenya, Weekly Bulletin, 18 December 2026 (Tables 3, 4, 7 and 9)"
  - value: "32.68%"
    label: "Commercial banks' share of that debt on 11 December, down from 35.72% on 26 June"
    source: "Central Bank of Kenya, Weekly Bulletin, 18 December 2026 (Tables 3, 4, 7 and 9)"
  - value: "10.6%"
    label: "Growth in bank lending to the private sector in the year to November 2026, up from 9.5% in October"
    source: "Central Bank of Kenya, Monetary Policy Committee press release, meeting of 9 December 2026"
forYou:
  - "Of every KES 1,000 of new government securities since June, banks' holdings took KES 35.91 at most. The rest came from insurers, pension funds and other financial firms."
  - "Insurers and pension funds added KES 164.34bn between them; unit trusts sit in a larger group the CBK does not break down, so it does not say which fund bought what."
  - "Dates to watch: the CBK Weekly Bulletin of 8 January 2027 and the MPC's first meeting of 2027, in February."
verify: []
---

Since 30 June, Kenya's government has added **KES 671.84bn** to what it owes at home. On the Central Bank of Kenya's own figures, the banks lent almost none of it.

Their share of the government's domestic debt fell from **35.72%** in late June to **32.68%** on 11 December. Applied to the totals, banks' holdings ended within about KES 30bn of where they began, near KES 2.6 trillion. Insurers, pension funds and other financial firms lent the rest.

**The Afronomics verdict: in our view, Kenya's banks have stopped growing their lending to the government: since June their share of its home debt fell from 35.72% to 32.68%, which leaves their holdings near KES 2.6 trillion while the debt grew KES 671.84bn; that is the turn borrowers wanted, but it only pays off if the money now goes to them, and lending to the private sector growing 10.6% a year, with bad loans still 13.8% of the book, is a start, not proof.**

## What happened

(Facts) The CBK's Weekly Bulletin of 18 December puts gross domestic debt at KES 7,999.04bn on 11 December, up from KES 7,327.20bn on 30 June. Treasury bonds rose from KES 6,021.15bn to KES 6,653.17bn and Treasury bills from KES 1,118.15bn to KES 1,232.24bn.

(Facts) The bulletin's Table 9 shows who holds that debt. Commercial banks held 35.72% on 26 June and 32.68% on 11 December. The share fell at every month-end in between. Insurers went from 14.06% to 14.15%. Pension funds went from 14.33% to 13.91%. All financial corporations together went from 79.90% to 80.41%.

(Facts) At the Treasury bill auction of 17 December, the government offered KES 8,000m of 91-day bills, received bids of KES 26,249.22m and accepted all of it, at an average 8.749%. Its 182-day and 364-day bills drew KES 4,962.27m and KES 6,436.06m against KES 10,000m offered for each. The overnight interbank rate, KESONIA, stayed at 8.75% all week, and banks' excess reserves averaged KES 51bn above the 3.25% cash reserve ratio.

(Facts) On 9 December the Monetary Policy Committee held the Central Bank Rate at 8.75%. Its release says bank lending to the private sector grew 10.6% in the year to November, up from 9.5% in October, and that gross non-performing loans were 13.8% of gross loans in November, down from 14.5% in August.

## What the numbers show

| Holder | Share, 26 June | Share, 11 December | Change in holdings, KES bn |
| --- | --- | --- | --- |
| Commercial banks | 35.72% | 32.68% | −3.19 |
| Insurers | 14.06% | 14.15% | +101.66 |
| Pension funds | 14.33% | 13.91% | +62.68 |
| Other financial firms | 15.79% | 19.67% | +416.45 |
| General government | 7.09% | 7.05% | +44.43 |
| Households | 6.33% | 6.14% | +27.33 |
| Non-residents | 4.18% | 4.09% | +20.88 |
| **All holders** | **100%** | **100%** | **+671.84** |

*Source: CBK Weekly Bulletin, 18 December 2026, Tables 7 and 9. Shares applied to gross domestic debt of KES 7,327.20bn on 30 June and KES 7,999.04bn on 11 December; our arithmetic. "Other financial firms" is all financial corporations less banks, insurers and pension funds, which the CBK does not break down. Smaller holders are left out of the rows.*

(Analysis) The table does not say whether its shares are of gross debt or of securities alone. On securities, banks' holdings rose KES 26.79bn of the KES 746.10bn added, KES 35.91 of every KES 1,000. On gross debt they fell KES 3.19bn. Either way, the banks took close to nothing of the new borrowing.

(Analysis) The biggest single slice, KES 416.45bn on the gross basis, went to financial firms other than banks, insurers and pension funds. That group takes in unit trusts and money market funds, but the CBK does not say who in it bought. We do not guess. Insurers and pension funds added KES 164.34bn between them.

(Analysis) The 17 December auction fits the same picture from the other end. Lenders wanted short paper: 91-day bids were 3.28 times the amount offered, while the six-month and one-year bills were left short of their offer. The bulletin shows amounts, not who bid.

## History

(Facts) Our Receipt of 15 October showed the opposite trend. In 2025, banks' holdings of government securities grew 18.2% and their loans 6.6%, CBK's Bank Supervision Annual Report shows. On 4 December we showed the government borrowing KES 390.9bn at home in July to September, 38% of the year's plan.

(Analysis) So the borrowing has not slowed; the lender has changed. In 2025 the banks were the government's growing lender. Since June they have held their position and let others fill the gap.

## Our verdict

(Opinion) **In our view, Kenya's banks have stopped growing their lending to the government: since June their share of its home debt fell from 35.72% to 32.68%, which leaves their holdings near KES 2.6 trillion while the debt grew KES 671.84bn; that is the turn borrowers wanted, but it only pays off if the money now goes to them, and lending to the private sector growing 10.6% a year, with bad loans still 13.8% of the book, is a start, not proof.**

(Opinion) Our October Receipt made the complaint: the state paid so well that, in 2025, banks grew their government holdings almost three times as fast as their loans. That pull has weakened. One-year paper now pays 8.999%, a quarter of a point over the policy rate, and the banks have stopped adding to their pile.

(Opinion) The money has gone somewhere. Private-sector lending growth went from minus 2.9% in January 2025 to 10.6% in November 2026, the MPC says. That fits the story. It does not prove it: the CBK's figures do not trace a shilling from a bond not bought to a loan made.

(Opinion) The catch is the price. Bad loans are still 13.8% of the book, and the average loan cost 14.3% in November. Banks lending more at that price, into that book, is a test of their judgement, not yet a gift to borrowers.

(Opinion) The next checks: the CBK Weekly Bulletin of 8 January 2027, and the MPC's first meeting of 2027, in February.

### What would change our mind

Banks' share climbing back above 35% while private-sector credit growth slips under 9.5%, the October figure: that would say the pause was about the calendar, not a change of course.

### What we could not confirm

- **The base of the CBK's holder table.** Table 9 gives shares, not amounts, and does not say whether they apply to gross debt or to securities. We show both; the finding holds on either.
- **The dates.** The holder table starts on 26 June; the debt table on 30 June. We apply the 26 June shares to the 30 June total.
- **Who the other financial firms are.** The CBK groups them; it does not name money market funds, unit trusts or anyone else.
- **Why banks stopped.** The figures show what banks hold, not their reasons.

*Kwa Kiswahili: Tangu Juni, serikali ya Kenya imekopa KES 671.84bn zaidi ndani ya nchi, lakini sehemu ya benki katika deni hilo ilishuka kutoka asilimia 35.72 hadi 32.68.*

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

All figures from the CBK Weekly Bulletin of 18 December 2026 (Tables 3, 4, 7 and 9) and the MPC press release of 9 December 2026, read on 22 December 2026.

- Debt added: 7,999.04 − 7,327.20 = KES 671.84bn (gross domestic debt). Securities: 7,885.41 − 7,139.31 = KES 746.10bn.
- Banks' share: 32.68 − 35.72 = −3.04 points.
- Banks' holdings, gross basis: 35.72% × 7,327.20 = 2,617.28; 32.68% × 7,999.04 = 2,614.09; change −3.19. Per KES 1,000 added: −3.19 ÷ 671.84 × 1,000 = −4.75.
- Banks' holdings, securities basis: 35.72% × 7,139.31 = 2,550.16; 32.68% × 7,885.41 = 2,576.95; change +26.79. Per KES 1,000 added: 26.79 ÷ 746.10 × 1,000 = 35.91.
- Insurers, gross basis: 14.06% × 7,327.20 = 1,030.20; 14.15% × 7,999.04 = 1,131.86; +101.66. Pension funds: 1,049.99 to 1,112.67; +62.68. General government: 519.50 to 563.93; +44.43. Households: 463.81 to 491.14; +27.33. Non-residents: 306.28 to 327.16; +20.88.
- Insurers and pension funds together: 101.66 + 62.68 = 164.34.
- Other financial firms: 79.90 − 35.72 − 14.33 − 14.06 = 15.79%; 80.41 − 32.68 − 13.91 − 14.15 = 19.67%. Holdings 1,156.96 to 1,573.41; +416.45, 61.99% of the rise.
- Auction of 17 December: 91-day bids 26,249.22 ÷ 8,000 = 3.28 times; 182-day 4,962.27 ÷ 10,000 = 49.62%; 364-day 6,436.06 ÷ 10,000 = 64.36%. All bids 37,647.55; accepted 37,621.80; the CBK reports performance of 134.5%.
- One-year bill over the policy rate: 8.999 − 8.75 = 0.249 points.

### Banks' share of domestic debt, each month-end

- **26 Jun:** 35.72% · **31 Jul:** 35.42% · **28 Aug:** 34.63% · **25 Sep:** 34.03% · **30 Oct:** 33.08% · **27 Nov:** 32.72% · **4 Dec:** 32.75% · **11 Dec:** 32.68%

*Source: CBK Weekly Bulletin, 18 December 2026, Table 9.*

### Notes

- The CBK says Table 9 uses a reclassification aligned with GFSM 2014, SNA 2008 and MFS 2016, built on the DhowCSD system, which identifies the ultimate holders of government securities and captures trades in the secondary market.
- Gross domestic debt includes an overdraft at the CBK of KES 14.74bn on 11 December, nil a week earlier, and KES 73.30bn of IMF funds on-lent to the government.

### Trackers

- **Weekly:** domestic debt and holders in the CBK Weekly Bulletin, every Friday.
- **Calls:** banks' share below 32.68% in the first bulletin of April 2027; private-sector credit growth at least 10.6%, and gross NPLs below 13.8%, after the February 2027 MPC.
