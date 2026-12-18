---
title: "Egypt held its rate at 20% after prices rose 1.7% in one month: a 22.42% pace for a year"
date: "2026-12-18"
type: verdict
status: published
sector: africa
entities:
  - "Central Bank of Egypt (Monetary Policy Committee)"
series: egypt-borrowing-costs
verdict: "In our view, \"sufficiently positive\" is carrying a lot of weight: Egypt's 20% deposit rate now sits 5.7 points above inflation, down from 7.3 a month earlier, and November's 1.7% monthly rise, kept up for a year, comes to 22.42%; holding was a bet that November was a one-off, and the December figure, due in early January, is where the bet gets checked."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2026-12-18"
summary: "On 17 December 2026 the Central Bank of Egypt kept its overnight deposit rate at 20.0%, its lending rate at 21.0% and its main operation and discount rates at 20.5%. Annual headline and core inflation both rose to 14.3% in November, from 12.7% headline in October; prices rose 1.7% in the month (core 1.9%). The Bank says the real interest rate margin is sufficiently positive and expects fuel price rises and a base effect to weigh on December's figure. The one-year Treasury bill cost 26.436% on 15 December."
desk: "Afronomics Africa Desk"
disclosure: "Afronomics and its founder have no financial interest in this matter."
sources:
  - name: "Central Bank of Egypt, MPC Press Release, 17 December 2026"
    url: "https://www.cbe.org.eg/en/news-publications/news/2026/12/17/15/57/mpc-press-release-17-december-2026"
    date: "2026-12-17"
  - name: "Central Bank of Egypt, Inflation Rates (November 2026, page updated 10 December 2026)"
    url: "https://www.cbe.org.eg/en/economic-research/statistics/inflation-rates"
    date: "2026-12-10"
  - name: "Central Bank of Egypt, MPC Decisions (rates effective from 1 November 2026)"
    url: "https://www.cbe.org.eg/en/monetary-policy/mpc-meetings-schedule"
    date: "2026-12-17"
  - name: "Ahram Online, CBE keeps key interest rates unchanged at final 2026 meeting"
    url: "https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=586140"
    date: "2026-12-17"
  - name: "Ahram Online (Al-Ahram Weekly), Trade-offs on inflation (February 2026 cut to 19%; October 2026 rise)"
    url: "https://english.ahram.org.eg/News/585986.aspx"
    date: "2026-12-17"
  - name: "Afronomics Egypt T-bill file (Central Bank of Egypt, EGP T-bills historical data)"
    url: "https://www.afronomicsfeed.com/markets/tbills/egypt"
    date: "2026-12-15"
  - name: "Afronomics African policy rates file (Central Bank of Egypt website, read 6 October, 29 October and 17 December 2026)"
    url: "https://www.afronomicsfeed.com/rates/policy"
    date: "2026-12-17"
  - name: "Afronomics, Egypt's one-year bill: 26.35%, up 3.57 points since February, with inflation at 12.7%"
    url: "https://www.afronomicsfeed.com/receipts/2026-12-06-egypt-one-year-bill-26-35"
    date: "2026-12-06"
calls:
  - statement: "Egypt's annual headline urban inflation for December 2026 is above November's 14.3%"
    measure: "Headline (y/y) inflation for December 2026 on the Central Bank of Egypt's Inflation Rates page, in percent"
    comparator: ">"
    threshold: 14.3
    unit: "% a year"
    check_source: "Central Bank of Egypt, Inflation Rates (cbe.org.eg/en/economic-research/statistics/inflation-rates), December 2026 figure"
    check_date: "2027-01-31"
  - statement: "The one-year Treasury bill's weighted average rate at the first auction of January 2027 is above 26.00%"
    measure: "364-day weighted average rate, first Central Bank of Egypt T-bill auction with a value date in January 2027"
    comparator: ">"
    threshold: 26.0
    unit: "% a year"
    check_source: "Central Bank of Egypt, EGP T-bills historical data (Afronomics Egypt T-bill file)"
    check_date: "2027-01-31"
  - statement: "The overnight deposit rate is not cut at the Central Bank of Egypt's first MPC meeting of 2027"
    measure: "Overnight deposit rate announced at the first MPC meeting of 2027, in percent"
    comparator: ">="
    threshold: 20.0
    unit: "% a year"
    check_source: "Central Bank of Egypt, MPC press release of the first 2027 meeting (cbe.org.eg, MPC Decisions)"
    check_date: "2027-03-31"
followUps:
  - { date: "2027-01-11", what: "Egypt's December 2026 inflation on the Central Bank of Egypt's page (November's figure was posted on 10 December), against the 14.3% call" }
  - { date: "2027-01-31", what: "The one-year bill at the first January 2027 auction, against the 26.00% call" }
  - { date: "2027-03-31", what: "The first MPC decision of 2027, against the no-cut call" }
tiles:
  - label: "Prices in Egypt, November 2026, one month"
    value: "+1.7%"
    note: "Kept up for 12 months: 22.42%, against a 20.0% deposit rate. Our arithmetic from the Bank's monthly figure"
    source: "Central Bank of Egypt, Inflation Rates (November 2026, page updated 10 December 2026)"
  - label: "Deposit rate over annual inflation"
    value: "5.7 points"
    note: "20.0% less 14.3% in November; 7.3 points against October's 12.7%"
    source: "Central Bank of Egypt, MPC Press Release, 17 December 2026"
charts:
  - type: bar
    title: "At November's monthly pace, headline and core prices would outrun the 20% rate within a year"
    unit: "November 2026 monthly rise, compounded over 12 months, % (our arithmetic)"
    source: "Central Bank of Egypt, Inflation Rates (November 2026, page updated 10 December 2026)"
    data:
      - { label: "Core", value: 25.34 }
      - { label: "Headline", value: 22.42 }
      - { label: "Deposit rate", value: 20.0 }
      - { label: "Fruit and veg", value: 19.56 }
      - { label: "Regulated items", value: 12.68 }
    highlight: ["Headline", "Core"]
  - type: line
    title: "The one-year bill has crept up since the October rise, to 26.44%"
    unit: "364-day Treasury bill, weighted average rate, % a year, by value date"
    source: "Afronomics Egypt T-bill file (Central Bank of Egypt, EGP T-bills historical data)"
    data:
      - { label: "20 Oct", value: 25.71 }
      - { label: "27 Oct", value: 25.91 }
      - { label: "3 Nov", value: 26.08 }
      - { label: "10 Nov", value: 26.03 }
      - { label: "17 Nov", value: 26.07 }
      - { label: "24 Nov", value: 26.17 }
      - { label: "1 Dec", value: 26.35 }
      - { label: "8 Dec", value: 26.36 }
      - { label: "15 Dec", value: 26.44 }
    highlight: ["15 Dec"]
keyNumbers:
  - value: "20.0%"
    label: "Egypt's overnight deposit rate, held on 17 December 2026"
    source: "Central Bank of Egypt, MPC Press Release, 17 December 2026"
  - value: "14.3%"
    label: "Annual headline and core inflation, November 2026, up from 12.7% headline in October"
    source: "Central Bank of Egypt, MPC Press Release, 17 December 2026"
  - value: "22.42%"
    label: "November's 1.7% monthly rise, kept up for 12 months (our arithmetic)"
    source: "Central Bank of Egypt, Inflation Rates (November 2026, page updated 10 December 2026)"
forYou:
  - "On EGP 1,000 for a year at 20.0%, prices rising 14.3% leave EGP 57 of the EGP 200 of interest, before tax. Against October's 12.7%, it was EGP 73."
  - "The 20.0% is the rate banks get from the central bank overnight, not what a saver is offered; check what your own bank pays against 14.3%."
  - "Dates to watch: December's inflation figure in early January, and the first MPC meeting of 2027."
verify: []
---

Prices in Egypt rose **1.7%** in November. In one month. Kept up for a year, that is **22.42%**.

On 17 December the Central Bank of Egypt held its overnight deposit rate at **20.0%**. Annual inflation is 14.3%, up from 12.7% in October, so the gap between the two shrank from 7.3 points to 5.7 without anyone touching a rate. The Bank calls what is left "a sufficiently positive real interest rate margin".

**The Afronomics verdict: in our view, "sufficiently positive" is carrying a lot of weight: Egypt's 20% deposit rate now sits 5.7 points above inflation, down from 7.3 a month earlier, and November's 1.7% monthly rise, kept up for a year, comes to 22.42%; holding was a bet that November was a one-off, and the December figure, due in early January, is where the bet gets checked.**

## What happened

(Facts) The Central Bank of Egypt's Monetary Policy Committee met on 17 December 2026 and kept its rates unchanged: overnight deposit 20.0%, overnight lending 21.0%, main operation 20.5%, discount rate 20.5%. These have applied since 1 November, after the October meeting raised them by one point, from 19.0% on the deposit rate. Ahram Online reported the same rates the same day.

(Facts) Its press release says annual headline and core inflation "both picked up to 14.3 percent in November 2026", and that monthly headline and core inflation were 1.7% and 1.9%, "reflecting transitory pressures contrary to typical seasonal patterns".

(Facts) The Bank expects "recently implemented fuel price increases" and "the unfavorable base effect" to "weigh on the December 2026 inflation print". It projects inflation to fall from the first quarter of 2027 towards its target of 7% (plus or minus 2 points) on average in the fourth quarter of 2027. Holding, it says, is meant to "mitigate potential second-round effects from recent administered price increases and keep inflation expectations anchored".

(Facts) The same release puts real GDP growth at 4.9% in the third quarter of 2026, up from 4.7%, and projects about 5.1% for 2026/27.

## What the numbers show

| November 2026 | Monthly rise | Annual rise | Monthly rise kept up for 12 months |
| --- | --- | --- | --- |
| Headline | 1.7% | 14.3% | 22.42% |
| Core | 1.9% | 14.3% | 25.34% |
| Fruits and vegetables | 1.5% | 27.8% | 19.56% |
| Regulated items | 1.0% | 10.4% | 12.68% |

*Source: Central Bank of Egypt, Inflation Rates (November 2026, page updated 10 December). The last column is our arithmetic: (1 + monthly rise)^12 − 1.*

(Analysis) The annual figure looks back. The monthly one is the newest reading the Bank has. Compounded, November's headline pace is 2.42 points above the 20.0% deposit rate, and core, the measure that leaves out the most volatile prices, is 5.34 points above it. One month is not a trend, and the Bank says these pressures are transitory. But a rate set at 20.0% is only "positive" against the annual number.

(Analysis) Put in pounds: EGP 1,000 at 20.0% for a year earns EGP 200. Prices rising 14.3% take EGP 143 of it, leaving EGP 57, before tax. Against October's 12.7%, EGP 73 was left. Against November's monthly pace kept up for a year, nothing is left: prices would take EGP 224.20.

(Analysis) The government's own borrowing cost has already moved. The one-year Treasury bill cost 26.436% on 15 December, up from 25.705% on 20 October, before the rate rise: 6.436 points over the deposit rate, and 12.136 points over November's inflation. Bids for that auction came to 160.80% of the EGP 90bn offered, and 81.32% of the offer was accepted.

## History

(Facts) Our 6 December Receipt showed the one-year bill at 26.351% on 1 December, with October's inflation at 12.7%, and the 1 November rise taking the deposit rate from 19.0% to 20.0%. This is the next chapter: inflation has since caught up by 1.6 points, and the rate has not moved.

(Facts) In February 2026 the Bank cut by one point, to a 19.0% deposit rate. In October it raised by one point, to 20.0%, which its December release calls "preemptive".

## Our verdict

(Opinion) **In our view, "sufficiently positive" is carrying a lot of weight: Egypt's 20% deposit rate now sits 5.7 points above inflation, down from 7.3 a month earlier, and November's 1.7% monthly rise, kept up for a year, comes to 22.42%; holding was a bet that November was a one-off, and the December figure, due in early January, is where the bet gets checked.**

(Opinion) The case for holding is real. The October rise was made ahead of the fuel price increases, growth is below what the economy can do, and raising again in the same quarter would lean on a recovery the Bank itself calls below potential. A 5.7-point margin is still a margin.

(Opinion) The case against is in the Bank's own release. It expects December's figure to be pushed up by fuel and by the base effect. So the margin it calls sufficient is the widest it is likely to be for a while. The cushion is being measured on the way down.

(Opinion) The bill market has not waited for January. One-year money costs the government 0.73 points more than on 20 October. Our file shows the price, not the reason. So far, it is not the price of money about to get cheaper.

### What would change our mind

A December monthly rise of 1.0% or less, and an annual figure at or below 14.3%, would say November was the blip the Bank says it was, and the hold was right.

### What we could not confirm

- **The date of the next meeting.** The Bank's page lists a 2027 schedule, but its dates load in a way we could not read. We do not give one.
- **The size and date of the fuel price increases** the Bank refers to. The release does not give them, and we did not open an official notice of them today.
- **Inflation before October from the Bank's own history.** Its historical data page did not return figures to our reader, so the comparison stops at October.

*Kwa Kiswahili: Misri imeacha riba yake kuu kwa asilimia 20, ingawa bei zilipanda asilimia 1.7 mwezi Novemba pekee, kasi sawa na asilimia 22.42 kwa mwaka.*

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

- Margin over inflation: deposit rate − annual headline inflation. November: 20.0 − 14.3 = 5.7 points. October: 20.0 − 12.7 = 7.3 points. Shrink: 7.3 − 5.7 = 1.6 points. This is the simple gap; the exact real rate, (1.200 ÷ 1.143) − 1, is 4.99%.
- Monthly rise kept up for 12 months: (1 + m)^12 − 1. Headline: 1.017^12 − 1 = 22.42%. Core: 1.019^12 − 1 = 25.34%. Fruits and vegetables: 1.015^12 − 1 = 19.56%. Regulated items: 1.010^12 − 1 = 12.68%. Headline over the deposit rate: 22.42 − 20.0 = 2.42 points; core: 25.34 − 20.0 = 5.34.
- Per EGP 1,000: interest 1,000 × 20.0% = EGP 200. Prices at 14.3%: EGP 143; left EGP 57. At 12.7%: EGP 127; left EGP 73. At 22.42%: EGP 224.20. Simple subtraction, before tax, as a picture of the margin, not a saver's return.
- One-year bill (EGP T-bills, 364-day, weighted average rate): 15 December 26.436%; 20 October 25.705%; change 0.731 points. Over the deposit rate: 26.436 − 20.0 = 6.436. Over November inflation: 26.436 − 14.3 = 12.136.
- 15 December one-year auction (EGP millions): offered 90,000; received 144,717.675 (160.80%); accepted 73,189.2 (81.32%).

### The one-year bill since the October meeting (weighted average rate, %)

- **20 Oct:** 25.705 · **27 Oct:** 25.912 · **3 Nov:** 26.076 · **10 Nov:** 26.026 · **17 Nov:** 26.073 · **24 Nov:** 26.165 · **1 Dec:** 26.351 · **8 Dec:** 26.361 · **15 Dec:** 26.436

*Source: Afronomics Egypt T-bill file, from the Central Bank of Egypt's EGP T-bills historical data, by value date.*

### Notes

- The Bank's release also says oil prices have "recently softened" and agricultural prices have "similarly softened", and lists as upside risks "escalating regional hostilities, tighter global financial conditions, and a higher-than-expected passthrough from administered price increases".
- Fruits and vegetables rose 27.8% in the year to November, the fastest of the four measures the Bank shows; regulated items, 10.4%.

### Trackers

- **Calls:** December's annual inflation above 14.3%; January's first one-year bill above 26.00%; no cut at the first MPC meeting of 2027.
- **Earlier:** Egypt's one-year bill: 26.35%, up 3.57 points since February, with inflation at 12.7% (Receipt, 6 December).
