---
title: "Tanzania asked for TZS 488.7bn in bills, was offered TZS 162.5bn, and took every bid up to 9.00%"
date: "2026-12-17"
type: verdict
status: published
sector: markets
entities:
  - "Government of Tanzania Treasury bills (auctions run by the Bank of Tanzania)"
series: tanzania-borrowing-costs
verdict: "In our view, the 7.40% six-month rate is a headline written by seven bids; the number that matters is that Tanzania's government asked for TZS 488.7bn, was offered a third of it, and took every bid at every price, up to 9.00% for a year, after raising its ask by TZS 200bn since September."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2026-12-17"
summary: "At the Bank of Tanzania's Treasury bill auction of 16 December 2026, the government offered TZS 488.7bn across four bills and received bids for TZS 162.5bn, 33.25% of the amount, the lowest share since October 2024. All 36 bids were accepted. The 182-day rate jumped 1.49 points to 7.40%, above the one-year bill's 7.10%, on TZS 15.5bn of bids. The lowest accepted one-year bid works out at 9.00%. On 2 December, bids covered 47.27%; on 18 November, 108.33%."
desk: "Afronomics Markets Desk"
disclosure: "Afronomics and its founder have no financial interest in this matter."
sources:
  - name: "Bank of Tanzania, Treasury Bill Auction Summary, Auction No. 1212 (16 December 2026)"
    url: "https://www.bot.go.tz/Tbills/getTbillsDetails?au_no=1212"
    date: "2026-12-16"
  - name: "Bank of Tanzania, Treasury Bills Auction Results (list of auctions)"
    url: "https://www.bot.go.tz/TBills?lang=en"
    date: "2026-12-16"
  - name: "Afronomics Tanzania T-bill file (Bank of Tanzania auction summaries)"
    url: "https://www.afronomicsfeed.com/markets/tbills/tanzania"
    date: "2026-12-16"
  - name: "TanzaniaInvest, Financial markets report, 4 December 2026 (from the Bank of Tanzania's Domestic Financial Markets Weekly Report)"
    url: "https://tanzaniainvest.com/finance/capitalmarkets/financial-markets-report-4-december-2026"
    date: "2026-12-07"
  - name: "Afronomics policy rates file (Bank of Tanzania, Central Bank Rate, 4th Quarter 2026)"
    url: "https://www.afronomicsfeed.com/rates/policy"
    date: "2026-12-16"
  - name: "Bank of Tanzania, Monetary Policy Committee meetings calendar 2026/27 (Afronomics MPC calendar file, read 9 November 2026)"
    url: "https://www.bot.go.tz/webdocs/Other/MPC_Calendar.pdf"
    date: "2026-11-09"
  - name: "Afronomics, Tanzania's one-year bill rose 0.41 points to 6.66%"
    url: "https://www.afronomicsfeed.com/briefs/tanzania-one-year-bill-rises-to-6-66"
    date: "2026-12-07"
calls:
  - statement: "At the Bank of Tanzania's next Treasury bill auction after 16 December 2026, total bids are again less than the total amount offered"
    measure: "Sum of 'Amount Tendered' divided by sum of 'Amount Offered' across all tenors, first Treasury bill auction held after 16 December 2026, in percent"
    comparator: "<"
    threshold: 100
    unit: "% of amount offered"
    check_source: "Bank of Tanzania, Treasury Bills Auction Results (bot.go.tz/TBills), auction summary of the first auction after No. 1212"
    check_date: "2027-01-31"
  - statement: "The one-year bill's weighted average yield at the first Treasury bill auction of January 2027 is above 6.66%, its level of 2 December 2026"
    measure: "364-day 'Weighted Average Yield', first Bank of Tanzania Treasury bill auction held in January 2027"
    comparator: ">"
    threshold: 6.66
    unit: "% a year"
    check_source: "Bank of Tanzania, Treasury Bills Auction Results (bot.go.tz/TBills), first January 2027 auction summary"
    check_date: "2027-01-31"
  - statement: "The 182-day bill's weighted average yield at the first Treasury bill auction of January 2027 is above the 6.25% Central Bank Rate"
    measure: "182-day 'Weighted Average Yield', first Bank of Tanzania Treasury bill auction held in January 2027"
    comparator: ">"
    threshold: 6.25
    unit: "% a year"
    check_source: "Bank of Tanzania, Treasury Bills Auction Results (bot.go.tz/TBills), first January 2027 auction summary"
    check_date: "2027-01-31"
followUps:
  - { date: "2027-01-07", what: "Bank of Tanzania decision on the Central Bank Rate (6 and 7 January 2027 on its published calendar)" }
  - { date: "2027-01-31", what: "Bid cover and the 182-day and 364-day rates at the first Treasury bill auctions after 16 December, against the three calls" }
tiles:
  - label: "Bids at Tanzania's Treasury bill auction of 16 December 2026, against the amount offered"
    value: "TZS 162.5bn"
    note: "Of TZS 488.7bn offered: 33.25%. Every one of the 36 bids was accepted"
    source: "Bank of Tanzania, Treasury Bill Auction Summary, Auction No. 1212 (16 December 2026)"
  - label: "Lowest accepted one-year bid, as a yield"
    value: "9.00%"
    note: "Weighted average for the one-year bill: 7.10%. Our arithmetic from the Bank's lowest successful price, 91.7639"
    source: "Bank of Tanzania, Treasury Bill Auction Summary, Auction No. 1212 (16 December 2026)"
charts:
  - type: line
    title: "Bids fell from more than twice the amount on offer to a third of it in seven auctions"
    unit: "Total bids as % of the total amount offered, all four bills, by auction date"
    source: "Afronomics Tanzania T-bill file (Bank of Tanzania auction summaries)"
    data:
      - { label: "9 Sep", value: 239.18 }
      - { label: "23 Sep", value: 132.37 }
      - { label: "7 Oct", value: 79.62 }
      - { label: "21 Oct", value: 117.72 }
      - { label: "18 Nov", value: 108.33 }
      - { label: "2 Dec", value: 47.27 }
      - { label: "16 Dec", value: 33.25 }
    highlight: ["16 Dec"]
  - type: bar
    title: "The six-month bill drew the thinnest bids: 15.52% of the amount offered"
    unit: "Bids as % of the amount offered, auction of 16 December 2026"
    source: "Bank of Tanzania, Treasury Bill Auction Summary, Auction No. 1212 (16 December 2026)"
    data:
      - { label: "91-day", value: 57.22 }
      - { label: "364-day", value: 34.2 }
      - { label: "35-day", value: 30.06 }
      - { label: "182-day", value: 15.52 }
    highlight: ["182-day"]
keyNumbers:
  - value: "TZS 162.5bn"
    label: "Bids at the 16 December auction, against TZS 488.7bn offered"
    source: "Bank of Tanzania, Treasury Bill Auction Summary, Auction No. 1212 (16 December 2026)"
  - value: "9.00%"
    label: "The lowest one-year bid the government accepted, as a yield"
    source: "Bank of Tanzania, Treasury Bill Auction Summary, Auction No. 1212 (16 December 2026)"
  - value: "7.40%"
    label: "The 182-day rate, up 1.49 points in two weeks and above the one-year bill's 7.10%"
    source: "Bank of Tanzania, Treasury Bill Auction Summary, Auction No. 1212 (16 December 2026)"
forYou:
  - "A TZS 1,000,000 six-month bill cost TZS 964,425 on 16 December and pays back TZS 1,000,000 in June: TZS 35,575, against TZS 28,630 two weeks earlier."
  - "The 7.40% average rests on seven bids worth TZS 15.5bn. The next auction will show whether it is a price or a blip."
  - "Dates to watch: the Bank of Tanzania's next rate decision, 6 and 7 January 2027 on its published calendar, and the next bill auction."
verify: []
---

Tanzania's government put **TZS 488.7bn** of Treasury bills up for sale on 16 December. Investors bid **TZS 162.5bn**: 33.25% of it. The government took every bid.

All 36 of them, including a one-year bid that works out at **9.00%**. The six-month rate jumped **1.49 points** to 7.40%, now above the one-year bill. It is the second auction in a row with fewer bids than bills on offer, and the bills on offer have grown by TZS 200bn since early September.

**The Afronomics verdict: in our view, the 7.40% six-month rate is a headline written by seven bids; the number that matters is that Tanzania's government asked for TZS 488.7bn, was offered a third of it, and took every bid at every price, up to 9.00% for a year, after raising its ask by TZS 200bn since September.**

## What happened

(Facts) The Bank of Tanzania held Treasury Bills Auction No. 1212 on 16 December 2026. It offered TZS 49.9bn of 35-day bills, TZS 69.9bn of 91-day, TZS 99.9bn of 182-day and TZS 269.0bn of 364-day: TZS 488.7bn in all.

(Facts) Its auction summary shows bids of TZS 15.0bn, TZS 40.0bn, TZS 15.5bn and TZS 92.0bn, in 2, 2, 7 and 25 bids. "Successful Bids" equals "Number of Bids" in every column, and the lowest bid equals the minimum successful price. Weighted average yields: 4.12% (35-day), 4.93% (91-day), 7.40% (182-day) and 7.10% (364-day).

(Facts) At the auction before, on 2 December, the same TZS 488.7bn was offered and TZS 231.0bn bid, all of it allotted, TanzaniaInvest reported from the Bank's weekly markets report. Rates then were 4.10%, 4.52%, 5.91% and 6.66%. The Bank's Central Bank Rate is 6.25% for the fourth quarter. Its published calendar gives 6 and 7 January 2027 for the next decision.

## What the numbers show

| Auction | Offered | Bids | Bids as % of offer | 182-day | 364-day |
| --- | --- | --- | --- | --- | --- |
| 3 Dec 2025 | TZS 174.95bn | TZS 341.19bn | 195.02% | 5.91% | 6.24% |
| 18 Nov 2026 | TZS 388.7bn | TZS 421.09bn | 108.33% | 5.58% | 6.25% |
| 2 Dec 2026 | TZS 488.7bn | TZS 231.0bn | 47.27% | 5.91% | 6.66% |
| **16 Dec 2026** | **TZS 488.7bn** | **TZS 162.5bn** | **33.25%** | **7.40%** | **7.10%** |

*Source: Bank of Tanzania auction summaries (Afronomics Tanzania T-bill file; No. 1212 opened on the Bank's site on 17 December 2026). Percentages are our arithmetic.*

(Analysis) The 33.25% is the thinnest cover since 9 October 2024, when bids came to 24.02% of the offer. The 7.40% is the highest six-month rate since 13 August 2025 (7.85%). And the 182-day bill paid 0.30 points more than the 364-day, which last happened on 25 March 2026.

(Analysis) An average hides the tail. The Bank's lowest accepted prices, turned into yields the same way the Bank's averages are worked out, are 8.10% for six months and 9.00% for a year. The best one-year bid was 6.10%. When every bid is accepted, the borrower is not choosing a price. It is collecting them.

(Analysis) For a saver: a TZS 1,000,000 six-month bill cost TZS 964,425 at the weighted average price and pays TZS 1,000,000 on 17 June 2027. That is TZS 35,575, against TZS 28,630 for the same bill two weeks earlier: TZS 6,945 more. On the one-year bill the gain is TZS 66,081, TZS 3,785 more than on 2 December.

## History

(Facts) A year ago, at the auction of 3 December 2025, the government offered TZS 174.95bn and was bid TZS 341.19bn. In mid-2026 bids reached 273.81% of the offer on 17 June and 239.18% on 9 September. The offer was raised from TZS 288.7bn to TZS 388.7bn on 23 September, and to TZS 488.7bn on 2 December, most of it in one-year bills (TZS 169.0bn to TZS 269.0bn).

(Analysis) Of the six auctions since the first increase, bids fell short of the offer three times: 7 October, 2 December and 16 December. Across the two December auctions the government offered TZS 977.4bn and raised TZS 393.5bn, 40.26%.

(Facts) Our 7 December brief covered the 2 December rise in the one-year rate to 6.66%. This is the next chapter: the rate kept rising, and the bids kept shrinking.

## Our verdict

(Opinion) **In our view, the 7.40% six-month rate is a headline written by seven bids; the number that matters is that Tanzania's government asked for TZS 488.7bn, was offered a third of it, and took every bid at every price, up to 9.00% for a year, after raising its ask by TZS 200bn since September.**

(Opinion) Seven bids worth TZS 15.5bn, against TZS 99.9bn offered, should not set anyone's view of six-month money. The one-year bill is the better guide: 25 bids, a 7.10% average, and a tail that reached 9.00%.

(Opinion) Taking every bid fills more of the gap today, and tells bidders that a high-yield bid gets filled. A borrower that wants more money than investors offer at its usual rates has two choices: ask for less, or pay more. On 16 December it kept the ask and paid more on the tail.

(Opinion) None of this is a crisis yet. The 91-day bill, at 4.93%, still costs less than the 6.25% Central Bank Rate. But a one-year bill that sells a third of its offer is a price signal, and the next two auctions will show whether the ask or the price gives way.

### What would change our mind

Bids at or above the full offer at the next auction, at a one-year rate at or below 6.66%, would say 16 December was a year-end dip, not a trend.

### What we could not confirm

- **Why bids fell.** The Bank's summary shows amounts and prices, not who bid or why. Year-end cash needs, bank liquidity and the larger offer are all possible; none is shown in the documents we opened.
- **The Bank's own commentary on this auction.** Its weekly markets report for the week of 16 December was not yet published; the 2 December figures come from TanzaniaInvest's summary of that report, and match our file.
- **What the government will do about the shortfall.** Neither document says whether the unfilled TZS 326.2bn will be offered again, borrowed elsewhere or not borrowed.

*Kwa Kiswahili: Serikali ya Tanzania iliomba TZS 488.7bn kwenye mnada wa Dhamana za Serikali za Muda Mfupi wa 16 Desemba; wawekezaji walitoa zabuni za TZS 162.5bn tu, na zote zilikubaliwa.*

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

- Totals, 16 December (TZS millions): offered 49,900 + 69,900 + 99,900 + 269,000 = 488,700; bids 15,000 + 40,000 + 15,500 + 92,000 = 162,500; short 488,700 − 162,500 = 326,200, which matches the Bank's "Under Subscribed" row (34,900 + 29,900 + 84,400 + 177,000).
- Cover = bids ÷ offered × 100: 162,500 ÷ 488,700 = 33.25%. By bill: 35-day 15,000 ÷ 49,900 = 30.06%; 91-day 40,000 ÷ 69,900 = 57.22%; 182-day 15,500 ÷ 99,900 = 15.52%; 364-day 92,000 ÷ 269,000 = 34.20%.
- Earlier auctions: 2 December 231,000 ÷ 488,700 = 47.27%; 18 November 421,090 ÷ 388,700 = 108.33%; 3 December 2025 341,185 ÷ 174,950 = 195.02%.
- Yield from price, the Bank's convention: (100 − P) ÷ P × 365 ÷ days × 100. It reproduces the Bank's weighted average yields from its weighted average prices to four decimals (for example 182-day: (100 − 96.4425) ÷ 96.4425 × 365 ÷ 182 = 7.3977%).
- Lowest accepted prices to yields: 182-day 96.1179 → 8.10%; 364-day 91.7639 → 9.00%. Best bids: 182-day 96.7500 → 6.74%; 364-day 94.2656 → 6.10%.
- Changes since 2 December: 182-day 7.3977 − 5.9110 = 1.49 points; 364-day 7.0951 − 6.6617 = 0.43; 91-day 4.9251 − 4.5210 = 0.40. 182-day over 364-day: 7.3977 − 7.0951 = 0.30.
- Saver's sum on TZS 1,000,000 face: cost = price × 10,000. 182-day: 96.4425 → TZS 964,425, gain TZS 35,575; on 2 December 97.1370 → TZS 971,370, gain TZS 28,630; difference TZS 6,945. 364-day: 93.3919 → gain TZS 66,081; 93.7704 → gain TZS 62,296; difference TZS 3,785. Before any tax.
- December total: offered 488,700 × 2 = 977,400; raised 231,000 + 162,500 = 393,500; 393,500 ÷ 977,400 = 40.26%.
- "Since" claims are from our file of every auction since 2012 (1,102 rows): lowest cover since No. 1162 (9 October 2024, 24.02%); highest 182-day since No. 1182 (13 August 2025, 7.85%); last 182-day above 364-day at No. 1195 (25 March 2026).

### Auction by auction since September (Bank of Tanzania, TZS bn and %)

- **9 Sep 2026:** offered 288.7, bids 690.5 (239.18%), 182-day 4.92%, 364-day 6.47%.
- **23 Sep 2026:** offered 388.7, bids 514.5 (132.37%), 182-day 5.29%, 364-day 6.29%.
- **7 Oct 2026:** offered 388.7, bids 309.5 (79.62%), 182-day 5.63%, 364-day 6.28%.
- **21 Oct 2026:** offered 388.7, bids 457.6 (117.72%), 182-day 5.57%, 364-day 6.13%.
- **18 Nov 2026:** offered 388.7, bids 421.1 (108.33%), 182-day 5.58%, 364-day 6.25%.
- **2 Dec 2026:** offered 488.7, bids 231.0 (47.27%), 182-day 5.91%, 364-day 6.66%.
- **16 Dec 2026:** offered 488.7, bids 162.5 (33.25%), 182-day 7.40%, 364-day 7.10%.

*Source: Afronomics Tanzania T-bill file, from the Bank of Tanzania's auction summaries. Rates are weighted average yields; cover is our arithmetic.*

### Notes

- In the week to 4 December, TanzaniaInvest reported from the Bank's weekly report, the 7-day interbank rate closed at 6.41%, up from 6.34%, and the Bank injected TZS 652.00bn through 7-day reverse repos at the 6.25% Central Bank Rate. We show these as context; neither document links them to the auction.

### Trackers

- **Calls:** next auction's cover below 100%; January's one-year rate above 6.66%; January's six-month rate above the 6.25% Central Bank Rate.
- **Earlier:** Tanzania's one-year bill rose 0.41 points to 6.66% (brief, 7 December).
