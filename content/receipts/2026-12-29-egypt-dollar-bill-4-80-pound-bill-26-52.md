---
title: "Egypt borrows a year in dollars at 4.80% and in pounds at 26.52%: the pound can lose 17.17% first"
date: "2026-12-29"
type: verdict
status: published
sector: africa
entities:
  - "Egypt's one-year US dollar Treasury bill, ISIN EGT9980SCR27, auctioned 28 December 2026, issued 29 December 2026, maturing 28 December 2027"
  - "Egypt's one-year Egyptian pound Treasury bill, ISIN EGT9980SCR19, auctioned 24 December 2026, issued 29 December 2026, maturing 28 December 2027"
series: egypt-borrowing-costs
verdict: "In our view, Egypt's 4.80% dollar bill is cheap only for as long as the pound holds: a pound bill for the same year, issued the same day, cost 26.517%, so the dollar loan stays the cheaper one unless the pound loses more than 17.17% of its value by 28 December 2027, to about EGP 65.14 a dollar. Every dollar bill is the government taking the other side of that bet."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2026-12-28"
summary: "On 28 December 2026 Egypt sold USD 791.6m of one-year dollar bills at 4.800%. Four days earlier it sold EGP 202.37bn of one-year pound bills, issued the same day and maturing the same day, at 26.517%. The gap is 21.717 points, and it has sat between 21.526 and 21.751 at the last three dollar auctions. The break-even arithmetic, the auction tables and three dated calls."
desk: "Afronomics Africa Desk"
disclosure: "Afronomics and its founder have no financial interest in this matter."
sources:
  - name: "Central Bank of Egypt, USD T-Bills: announcement and results of the USD Treasury bill auction of 28 December 2026, ISIN EGT9980SCR27 (read via our Probe workflow)"
    url: "https://www.cbe.org.eg/en/auctions/usd-t-bills"
    date: "2026-12-28"
  - name: "Central Bank of Egypt, EGP T-Bills: results of the auctions of 24 and 27 December 2026, issue date 29 December 2026 (page updated 27 December 2026; read via our Probe workflow)"
    url: "https://www.cbe.org.eg/en/auctions/egp-t-bills"
    date: "2026-12-27"
  - name: "Central Bank of Egypt, CBE official exchange rates for 28 December 2026 (read via our Probe workflow)"
    url: "https://www.cbe.org.eg/en/economic-research/statistics/cbe-exchange-rates"
    date: "2026-12-28"
  - name: "Afronomics Egypt T-bill file (Central Bank of Egypt, EGP T-bills historical data)"
    url: "https://www.afronomicsfeed.com/markets/tbills/egypt"
    date: "2026-12-22"
  - name: "The Edge, Egypt raises $926 million in dollar T-bills as yield rises to 4.6% (auctions of 30 November and 9 November 2026, from the CBE's USD T-Bills page)"
    url: "https://edgeconsultancykw.com/egypt-dollar-t-bill-auction-926-million-364-day-4-6-percent/"
    date: "2026-11-30"
  - name: "Asharq Al-Awsat, Egypt sells $926 million in one-year dollar T-bills at 4.6% yield"
    url: "https://english.aawsat.com/business/5347393-egypt-sells-926-million-one-year-dollar-t-bills-46-yield"
    date: "2026-11-30"
  - name: "The Rio Times, Egypt December dollar debt sale costs 4.8% (auctions of 28 December, 30 November and 9 November 2026)"
    url: "https://www.riotimesonline.com/egypt-dollar-t-bill-auction-yield-4-8-percent-december-2026"
    date: "2026-12-28"
  - name: "Afronomics, Egypt held its rate at 20% after prices rose 1.7% in one month: a 22.42% pace for a year"
    url: "https://www.afronomicsfeed.com/receipts/2026-12-18-egypt-holds-20-monthly-pace-22-42"
    date: "2026-12-18"
calls:
  - statement: "The pound is still stronger than EGP 65.14 a dollar on 28 December 2027, the day both bills fall due, so the dollar bill turns out the cheaper loan"
    measure: "Central Bank of Egypt official US dollar sell rate for 28 December 2027, EGP per USD"
    comparator: "<"
    threshold: 65.14
    unit: "EGP per USD"
    check_source: "Central Bank of Egypt, CBE official exchange rates (cbe.org.eg/en/economic-research/statistics/cbe-exchange-rates), rate for 28 December 2027"
    check_date: "2027-12-28"
  - statement: "Egypt's next one-year dollar bill sells at 4.80% or more"
    measure: "Weighted average yield of accepted bids at the first Central Bank of Egypt USD Treasury bill auction held after 28 December 2026, % a year"
    comparator: ">="
    threshold: 4.8
    unit: "% a year"
    check_source: "Central Bank of Egypt, USD T-Bills results (cbe.org.eg/en/auctions/usd-t-bills)"
    check_date: "2027-01-31"
  - statement: "The gap between Egypt's one-year pound bill and its one-year dollar bill stays above 20 points at the next dollar auction"
    measure: "364-day EGP bill weighted average accepted yield minus the USD bill weighted average accepted yield, for the bills issued on the issue date of the first USD bill auction after 28 December 2026, in points"
    comparator: ">"
    threshold: 20
    unit: "points"
    check_source: "Central Bank of Egypt, EGP T-Bills and USD T-Bills results (cbe.org.eg/en/auctions)"
    check_date: "2027-01-31"
followUps:
  - { date: "2027-01-31", what: "The first dollar bill of 2027: does the yield stay at 4.80% or more, and does the pound bill still pay more than 20 points over it?" }
  - { date: "2027-12-28", what: "Both bills fall due. Was the pound stronger than EGP 65.14 a dollar, so the dollar loan really was the cheaper one?" }
tiles:
  - label: "Egypt's one-year dollar bill, auctioned 28 December 2026"
    value: "4.800%"
    note: "USD 791.6m taken; USD 750m offered"
    source: "Central Bank of Egypt, USD T-Bills: announcement and results of the USD Treasury bill auction of 28 December 2026, ISIN EGT9980SCR27 (read via our Probe workflow)"
  - label: "Egypt's one-year pound bill, same issue date and maturity"
    value: "26.517%"
    note: "EGP 202.37bn taken; EGP 80bn offered"
    source: "Central Bank of Egypt, EGP T-Bills: results of the auctions of 24 and 27 December 2026, issue date 29 December 2026 (page updated 27 December 2026; read via our Probe workflow)"
charts:
  - type: bar
    title: "Three dollar auctions, three gaps over 21 points: lending pounds for a year costs Egypt far more"
    unit: "One-year pound bill yield minus one-year dollar bill yield, same issue date, in points"
    source: "Afronomics Egypt T-bill file (Central Bank of Egypt, EGP T-bills historical data)"
    data:
      - { label: "10 Nov 2026", value: 21.526 }
      - { label: "1 Dec 2026", value: 21.751 }
      - { label: "29 Dec 2026", value: 21.717 }
    highlight: ["29 Dec 2026"]
  - type: bar
    title: "The pound bill took 2.53 times its offer; the dollar bill a little over its own"
    unit: "Amount accepted as % of the amount offered, one-year bills issued 29 December 2026"
    source: "Central Bank of Egypt, EGP T-Bills: results of the auctions of 24 and 27 December 2026, issue date 29 December 2026 (page updated 27 December 2026; read via our Probe workflow)"
    data:
      - { label: "Pound bill", value: 252.96 }
      - { label: "Dollar bill", value: 105.55 }
    highlight: ["Pound bill"]
keyNumbers:
  - value: "21.717 points"
    label: "How much more Egypt pays to borrow pounds for a year than dollars, on bills issued 29 December 2026"
    source: "Central Bank of Egypt, EGP T-Bills: results of the auctions of 24 and 27 December 2026, issue date 29 December 2026 (page updated 27 December 2026; read via our Probe workflow)"
  - value: "17.17%"
    label: "How far the pound can fall against the dollar by 28 December 2027 before the dollar bill stops being cheaper"
    source: "Central Bank of Egypt, CBE official exchange rates for 28 December 2026 (read via our Probe workflow)"
  - value: "EGP 65.14"
    label: "The break-even rate a dollar would cost on 28 December 2027, from EGP 53.9566 on 28 December 2026"
    source: "Central Bank of Egypt, CBE official exchange rates for 28 December 2026 (read via our Probe workflow)"
forYou:
  - "A pound bill pays EGP 265.17 a year on EGP 1,000; a dollar bill USD 48.00 on USD 1,000. The difference is the price of holding pounds."
  - "For the government the cheap rate has a catch: the dollar loan is repaid in dollars, at whatever the pound is worth on 28 December 2027."
  - "Rates here are the annual yields the central bank prints, before tax."
verify: []
---

On 28 December Egypt borrowed **USD 791.6m** for one year at **4.800%**. Four days earlier it borrowed **EGP 202.37bn** for the same year, at **26.517%**.

Same borrower. Same issue date, 29 December 2026. Same maturity, 28 December 2027. One loan in dollars, one in pounds, and **21.717 points** between them.

That gap is the whole story. It says the dollar loan is the cheaper one only if the pound loses less than **17.17%** of its value in the next twelve months. At the central bank's official rate of EGP 53.9566 a dollar on 28 December, that line sits at about **EGP 65.14**.

**The Afronomics verdict: in our view, Egypt's 4.80% dollar bill is cheap only for as long as the pound holds: a pound bill for the same year, issued the same day, cost 26.517%, so the dollar loan stays the cheaper one unless the pound loses more than 17.17% of its value by 28 December 2027, to about EGP 65.14 a dollar. Every dollar bill is the government taking the other side of that bet.**

## What happened

(Facts) The Central Bank of Egypt auctioned a 364-day US dollar Treasury bill, ISIN EGT9980SCR27, on Monday 28 December 2026. It offered USD 750m. It received 25 bids for USD 921.6m, at yields from 4.80% to 5.900%, a weighted average of 4.938%.

(Facts) It accepted 19 bids for USD 791.6m, all at 4.800%: the lowest, highest and weighted average accepted yields are each 4.800%. The bill is issued on 29 December 2026 and matures on 28 December 2027.

(Facts) On Thursday 24 December the central bank auctioned a 364-day pound bill, ISIN EGT9980SCR19, also issued on 29 December and maturing on 28 December 2027. It offered EGP 80bn and received 1,148 bids for EGP 289.19bn. It accepted 1,041 bids for EGP 202.37bn, at a weighted average yield of 26.517% and at most 26.549%.

(Facts) The central bank's official rate on 28 December 2026 was EGP 53.8180 to buy a dollar and EGP 53.9566 to sell one.

(Facts) The last two dollar bills sold at 4.600% (auction of 30 November, USD 926m accepted) and 4.500% (auction of 9 November, USD 1,520.3m accepted), The Edge reports from the central bank's page; Asharq Al-Awsat and The Rio Times give the same yields.

## What the numbers show

| One-year bill, issued 29 December 2026 | Offered | Bid | Accepted | Accepted as % of offer | Yield (accepted, weighted average) |
| --- | --- | --- | --- | --- | --- |
| Dollar bill, EGT9980SCR27 | USD 750m | USD 921.6m | USD 791.6m | 105.55% | 4.800% |
| Pound bill, EGT9980SCR19 | EGP 80bn | EGP 289.19bn | EGP 202.37bn | 252.96% | 26.517% |

*Source: Central Bank of Egypt, USD T-Bills and EGP T-Bills results pages, read 28 and 29 December 2026.*

(Analysis) On EGP 1,000 the pound bill pays EGP 265.17 a year at its quoted yield. On USD 1,000 the dollar bill pays USD 48.00. To end the year level, the pound bill's 1.26517 has to match the dollar bill's 1.048 plus whatever the dollar gains on the pound. They match when a dollar costs 20.72% more pounds than it does today, which is the pound losing 17.17% of its dollar value. From EGP 53.9566, that is EGP 65.14.

(Analysis) The gap has barely moved. On bills issued 10 November it was 21.526 points (26.026% against 4.500%), on 1 December 21.751 points (26.351% against 4.600%), and now 21.717. Both yields rose about the same amount: the dollar bill by 0.300 points since November, the pound bill by 0.491.

(Analysis) The pound bill carried most of the borrowing. At the official selling rate, the dollar bill's USD 791.6m comes to about EGP 42.71bn. The pound bill raised 4.74 times that, and the central bank took EGP 202.37bn against an offer of EGP 80bn: 2.53 times what it asked for.

## History

(Facts) A year ago Egypt's one-year pound bill paid 24.73%, on the issue of 30 December 2025, in our file. It has risen 1.787 points since.

(Analysis) In our Receipt of 18 December we showed annual inflation at 14.3% in November, with the overnight deposit rate at 20.0%. The pound bill pays 12.217 points over that inflation rate. A lender in pounds is well paid in pounds. The 21.717-point gap over the dollar bill is, in our reading, the price lenders put on holding pounds rather than dollars.

## Our verdict

(Opinion) **In our view, Egypt's 4.80% dollar bill is cheap only for as long as the pound holds: a pound bill for the same year, issued the same day, cost 26.517%, so the dollar loan stays the cheaper one unless the pound loses more than 17.17% of its value by 28 December 2027, to about EGP 65.14 a dollar. Every dollar bill is the government taking the other side of that bet.**

(Opinion) The 4.800% looks like a bargain in the results table. It is a bargain with a condition attached, and the condition is printed nowhere on the results page. If the pound stays near EGP 54, the government saved a great deal. If it slides past EGP 65.14 in the next twelve months, the cheap loan was the dear one, and the bill lands on the public purse in dollars.

(Opinion) The steadiness of the gap is the useful signal. Lenders have charged a little over 21.5 points for holding pounds at three auctions running, through a rate hold and a jump in monthly prices. In our reading that is the market's price for the pound's risk, and it has not come down.

### What would change our mind

If the pound weakens past EGP 65.14 a dollar before 28 December 2027, the dollar bill was the costlier loan and the verdict's first half is wrong. If the gap at the next dollar auction falls well below 20 points, lenders are charging less for the pound than this Receipt says.

### What we could not confirm

- **How the yields are worked out.** The central bank prints annual yields but not, on these pages, the day-count or whether the dollar bill is sold at a discount. Our break-even uses the printed annual yields as they stand; on the same 364-day term, a different convention moves it only slightly.
- **Tax.** Both yields are before tax. We did not find the tax treatment of the dollar bill on the central bank's pages, so the comparison is gross.
- **The earlier dollar auctions.** The 9 and 30 November results come from The Edge, Asharq Al-Awsat and The Rio Times, which agree; the central bank's historical page did not open for us.
- **How much Egypt owes in dollar bills.** The results pages do not say, so we do not size the currency risk in total.

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

- **The gap:** pound yield − dollar yield, for bills with the same issue date. 26.517 − 4.800 = 21.717 points (29 December 2026). 26.351 − 4.600 = 21.751 (1 December). 26.026 − 4.500 = 21.526 (10 November). Pound yields for 10 November and 1 December are from our Egypt T-bill file, read from the central bank's historical data.
- **Break-even:** (1 + 0.26517) ÷ (1 + 0.048) = 1.26517 ÷ 1.048 = 1.20722. A dollar must cost 20.72% more pounds for the two loans to come out level. The pound's loss of value is 1 − 1 ÷ 1.20722 = 17.17%.
- **Break-even rate:** 53.9566 × 1.20722 = EGP 65.14 a dollar (central bank official selling rate, 28 December 2026). On the buying rate of 53.8180 it is EGP 64.97.
- **Per 1,000:** 26.517% × EGP 1,000 = EGP 265.17. 4.800% × USD 1,000 = USD 48.00. At the quoted annual yields, before tax.
- **Accepted as % of offer:** dollar bill 791.6 ÷ 750 = 105.55%; pound bill 202,365.3 ÷ 80,000 = 252.96% (2.53 times). Bids as % of offer: 921.6 ÷ 750 = 122.88%; 289,187.1 ÷ 80,000 = 361.48%.
- **Share of bids accepted:** dollar bill 791.6 ÷ 921.6 = 85.89%; pound bill 202,365.3 ÷ 289,187.1 = 69.98%.
- **Size in pounds:** USD 791.6m × 53.9566 = EGP 42,712.04m (EGP 42.71bn). 202,365.3 ÷ 42,712.04 = 4.74.
- **Over a year:** 26.517 − 24.73 = 1.787 points (pound bill issued 30 December 2025, our file). Dollar bill since 10 November: 4.800 − 4.500 = 0.300 points. Pound bill since 10 November: 26.517 − 26.026 = 0.491 points.
- **Over inflation:** 26.517 − 14.3 = 12.217 points (November inflation, from our 18 December Receipt).

### The three dollar auctions, side by side

| Issue date | Dollar bill accepted | Dollar yield | Pound bill accepted | Pound yield | Gap |
| --- | --- | --- | --- | --- | --- |
| 10 November 2026 | USD 1,520.3m | 4.500% | EGP 89,357.48m | 26.026% | 21.526 points |
| 1 December 2026 | USD 926m | 4.600% | EGP 64,079.05m | 26.351% | 21.751 points |
| **29 December 2026** | **USD 791.6m** | **4.800%** | **EGP 202,365.30m** | **26.517%** | **21.717 points** |

*Sources: dollar bills, Central Bank of Egypt (29 December) and The Edge, Asharq Al-Awsat and The Rio Times (November); pound bills, Afronomics Egypt T-bill file and the Central Bank of Egypt EGP T-Bills page.*

### The other pound bills issued 29 December

| Tenor | Offered | Bid | Accepted | Yield (accepted, weighted average) |
| --- | --- | --- | --- | --- |
| 91 days | EGP 50bn | EGP 133.17bn | EGP 76.73bn | 24.96% |
| 182 days | EGP 50bn | EGP 145.04bn | EGP 57.19bn | 25.806% |
| 273 days | EGP 80bn | EGP 162.29bn | EGP 86.56bn | 26.249% |
| 364 days | EGP 80bn | EGP 289.19bn | EGP 202.37bn | 26.517% |

*Source: Central Bank of Egypt, EGP T-Bills results, auctions of 24 December (182 and 364 days) and 27 December (91 and 273 days).*

### Trackers

- **January 2027:** the first dollar bill of the year; our calls are that it sells at 4.80% or more and that the pound bill still pays over 20 points more.
- **Every month:** the central bank's official dollar rate against the EGP 65.14 line, on /markets/tbills/egypt.
- **28 December 2027:** both bills fall due; the call on the pound is settled by the official rate that day.
