---
title: "Kenya's reserves fell US$958m in four weeks; the shilling moved KES 0.10"
date: "2026-12-08"
type: verdict
status: published
sector: markets
entities:
  - "Kenya's official foreign exchange reserves (held by the Central Bank of Kenya)"
series: kenya-fx-reserves
verdict: "In our view, Kenya's reserves are not low, they are falling fast: US$1.18 billion went in the five weeks to 3 December, leaving 5.4 months of import cover against a four-month floor, and a shilling that barely moved while it happened says more about the buffer than about the currency."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2026-12-08"
summary: "Kenya's foreign exchange reserves were US$13.56 billion on 3 December 2026, down US$1.18 billion from US$14.74 billion on 29 October, Business Daily reports from CBK data; Capital FM, from the CBK Weekly Bulletin, puts import cover at 5.4 months. The CBK's own bulletins show reserves fell US$958 million in the four weeks to 26 November, US$656 million of it in the week to 19 November, while the shilling moved from KES 129.96 to KES 130.06 to the dollar. Reserves are still US$1.53 billion above a year earlier."
desk: "Afronomics Markets Desk"
disclosure: "Afronomics and its founder have no financial interest in this matter."
sources:
  - name: "CBK Weekly Bulletin, 27 November 2026"
    url: "https://www.centralbank.go.ke/uploads/weekly_bulletin/1211997437_Weekly%20CBK%20Bulletin%20November%2027%202026.pdf"
    date: "2026-11-27"
  - name: "CBK Weekly Bulletin, 6 November 2026"
    url: "https://www.centralbank.go.ke/uploads/weekly_bulletin/1864387498_Weekly%20CBK%20Bulletin%20November%206,%202026.pdf"
    date: "2026-11-06"
  - name: "CBK Weekly Bulletin, 23 October 2026"
    url: "https://www.centralbank.go.ke/uploads/weekly_bulletin/1017471980_Weekly%20CBK%20Bulletin,%2023%20October,%202026.pdf"
    date: "2026-10-23"
  - name: "CBK Weekly Bulletin, 9 October 2026"
    url: "https://www.centralbank.go.ke/uploads/weekly_bulletin/321370149_Weekly%20CBK%20Bulletin,%20October%209,%202026.pdf"
    date: "2026-10-09"
  - name: "CBK Weekly Bulletin, 18 September 2026"
    url: "https://www.centralbank.go.ke/uploads/weekly_bulletin/1596007887_Weekly%20CBK%20Bulletin%2018%20September%202026_260918_161546.pdf"
    date: "2026-09-18"
  - name: "CBK Weekly Bulletin, 5 December 2025"
    url: "https://www.centralbank.go.ke/uploads/weekly_bulletin/508077622_Weekly%20CBK%20Bulletin%20December%205%202025.pdf"
    date: "2025-12-05"
  - name: "Business Daily, Forex reserves dip Sh154bn on shilling, debt pressure"
    url: "https://www.businessdailyafrica.com/bd/markets/currencies/forex-reserves-dip-sh154bn-on-shilling-debt-pressure-11242622"
    date: "2026-12-07"
  - name: "Capital FM via AllAfrica, Kenya: Forex Reserves Fall Sh29.4bn Amid Remittance Decline"
    url: "https://allafrica.com/stories/202612070279.html"
    date: "2026-12-07"
  - name: "The Rio Times, Central Bank Reserves in Kenya Fall US$1.2bn"
    url: "https://www.riotimesonline.com/kenya-central-bank-foreign-reserves-fall-2026"
    date: "2026-12-07"
calls:
  - statement: "Kenya's foreign exchange reserves cover 5.0 months of imports or more in the latest week shown in the CBK Weekly Bulletin of 8 January 2027"
    measure: "CBK foreign exchange reserves, months of import cover, latest week in the reserves table of the CBK Weekly Bulletin dated 8 January 2027"
    comparator: ">="
    threshold: 5.0
    unit: "months"
    check_source: "CBK Weekly Bulletin, 8 January 2027 (centralbank.go.ke, weekly bulletins)"
    check_date: "2027-01-08"
  - statement: "Kenya's foreign exchange reserves are below US$14,000 million in the latest week shown in the CBK Weekly Bulletin of 29 January 2027"
    measure: "CBK foreign exchange reserves, USD million, latest week in the reserves table of the CBK Weekly Bulletin dated 29 January 2027"
    comparator: "<"
    threshold: 14000
    unit: "USD million"
    check_source: "CBK Weekly Bulletin, 29 January 2027 (centralbank.go.ke, weekly bulletins)"
    check_date: "2027-01-29"
  - statement: "The shilling trades at KES 131.00 or fewer to the US dollar on the latest day shown in the CBK Weekly Bulletin of 8 January 2027"
    measure: "KSh per USD, CBK exchange rate, latest day in Table 1 of the CBK Weekly Bulletin dated 8 January 2027"
    comparator: "<="
    threshold: 131.00
    unit: "KES per USD"
    check_source: "CBK Weekly Bulletin, 8 January 2027 (centralbank.go.ke, weekly bulletins)"
    check_date: "2027-01-08"
followUps:
  - { date: "2027-01-08", what: "Reserves, import cover and the shilling in the CBK Weekly Bulletin of 8 January 2027" }
  - { date: "2027-01-29", what: "Reserves in the CBK Weekly Bulletin of 29 January 2027" }
tiles:
  - label: "Kenya's foreign exchange reserves, 3 December 2026"
    value: "US$13.56bn"
    note: "US$14.74bn on 29 October; 5.4 months of import cover"
    source: "Business Daily, Forex reserves dip Sh154bn on shilling, debt pressure"
  - label: "The shilling, 26 November 2026"
    value: "KES 130.06"
    note: "To the US dollar; KES 129.96 on 29 October (CBK Weekly Bulletin, 6 November)"
    source: "CBK Weekly Bulletin, 27 November 2026"
charts:
  - type: line
    title: "US$656m of a US$958m four-week fall came in the week to 19 November"
    unit: "CBK foreign exchange reserves, US$ million, weekly"
    source: "CBK Weekly Bulletin, 27 November 2026"
    data:
      - { label: "29 Oct", value: 14740 }
      - { label: "5 Nov", value: 14699 }
      - { label: "12 Nov", value: 14605 }
      - { label: "19 Nov", value: 13949 }
      - { label: "26 Nov", value: 13782 }
    highlight: ["19 Nov"]
    annotations:
      - { from: "12 Nov", to: "19 Nov", label: "US$656m in one week" }
keyNumbers:
  - value: "US$13.56 billion"
    label: "Kenya's foreign exchange reserves on 3 December 2026"
    source: "Business Daily, Forex reserves dip Sh154bn on shilling, debt pressure"
  - value: "US$1.18 billion"
    label: "How much the reserves fell in the five weeks from 29 October"
    source: "Business Daily, Forex reserves dip Sh154bn on shilling, debt pressure"
  - value: "5.4 months"
    label: "Import cover on 3 December, against a four-month floor"
    source: "Capital FM via AllAfrica, Kenya: Forex Reserves Fall Sh29.4bn Amid Remittance Decline"
forYou:
  - "The exchange rate is the number most people watch. It moved KES 0.10 in the four weeks to 26 November. The reserves fell US$958 million."
  - "Reserves are what the country has to pay for imports and foreign debt if dollars stop coming in. At 5.4 months of import cover, there is room; the speed is the point."
  - "The checks to watch: the CBK Weekly Bulletins of 8 and 29 January 2027."
verify: []
---

In the four weeks to **26 November 2026**, Kenya's foreign exchange reserves fell **US$958 million**, to US$13,782 million, the Central Bank of Kenya's Weekly Bulletin shows. Over the same four weeks the shilling went from KES 129.96 to the dollar to KES 130.06. A move of **KES 0.10**.

The fall did not stop there. On **3 December** reserves were **US$13.56 billion**, Business Daily reports. That is **US$1.18 billion** gone since 29 October, about US$236 million a week.

**The Afronomics verdict: in our view, Kenya's reserves are not low, they are falling fast: US$1.18 billion went in the five weeks to 3 December, leaving 5.4 months of import cover against a four-month floor, and a shilling that barely moved while it happened says more about the buffer than about the currency.**

## What happened

(Facts) The Central Bank of Kenya publishes the reserves every Friday in its Weekly Bulletin. The bulletin of 27 November gives five weeks: US$14,740 million on 29 October, US$14,699 million on 5 November, US$14,605 million on 12 November, US$13,949 million on 19 November and US$13,782 million on 26 November. Import cover fell from 5.9 months to 5.5 months. The bulletin calls the reserves "adequate".

(Facts) The bulletin of 4 December did not load for us. Business Daily, from CBK data, reports US$13.56 billion (Sh1.76 trillion) on 3 December, down US$1.18 billion from 29 October. Capital FM, citing the Weekly Bulletin, reports Sh1.764 trillion and 5.4 months of import cover, down from 5.5 months, against the four-month minimum it describes as statutory.

(Facts) Business Daily puts the fall down to pressure on the shilling, rising import costs and external public debt payments of more than Sh50 billion. The CBK bulletins give the figures, not the reasons.

## What the numbers show

| Week | Reserves | Import cover |
| --- | --- | --- |
| 4 December 2025 | US$12,030m | 5.2 months |
| 10 September 2026 | US$15,253m | 6.3 months |
| 8 October 2026 | US$14,736m | 5.9 months |
| 29 October 2026 | US$14,740m | 5.9 months |
| 26 November 2026 | US$13,782m | 5.5 months |
| 3 December 2026 | US$13.56bn | 5.4 months |

*Sources: CBK Weekly Bulletins of 5 December 2025, 18 September, 9 October, 23 October and 27 November 2026; 3 December from Business Daily and Capital FM, from CBK data.*

(Analysis) The fall is recent. From 10 September to 29 October, a seven-week stretch, reserves slipped US$513 million. In the four weeks to 26 November they fell US$958 million. US$656 million of that went in a single week, to 19 November.

(Analysis) Import cover is the cleaner gauge, because it does not depend on the size of the number. It was 6.3 months on 10 September and 5.4 months on 3 December. In the five weeks from 29 October it lost half a month, a tenth a week. At that pace, and it is arithmetic, not a forecast, 5.4 months reaches four in 14 weeks: the second week of March 2027.

(Analysis) In the four weeks the CBK's exchange rate moved KES 0.10, reserves fell US$958 million. Both are true at once. Our files show what was held and what the rate was, not who bought or sold dollars.

## History

(Facts) A year ago, on 4 December 2025, reserves were US$12,030 million, 5.2 months of import cover. In the 2026 bulletins we opened, covering the weeks from 20 August, the highest reading was US$15,253 million on 10 September, 6.3 months.

(Analysis) So the buffer built in 2026 is still mostly there: US$13.56 billion is US$1.53 billion more than a year ago. It is also US$1.69 billion less than on 10 September. Of the US$3.22 billion added between December 2025 and that September high, more than half has gone in twelve weeks.

## Our verdict

(Opinion) **In our view, Kenya's reserves are not low, they are falling fast: US$1.18 billion went in the five weeks to 3 December, leaving 5.4 months of import cover against a four-month floor, and a shilling that barely moved while it happened says more about the buffer than about the currency.**

The case for calm is real. Reserves exist to be used. Debt falls due on fixed dates, and paying it from savings built for the purpose is the system working, not failing. At 5.4 months, Kenya holds more cover than it did a year ago, and more than the law asks.

(Opinion) But a steady exchange rate is a result, not a free gift. When the price of the dollar holds still and the stock of dollars falls US$656 million in a week, the stock is the number that is moving, and it is the one fewer people read. The next few bulletins will show whether November was a lumpy month of debt bills or the start of a trend. Until then, the shilling at 130 is a reading of the market, not of the buffer behind it.

### What would change our mind

Import cover back at 5.5 months or more in the bulletins of January 2027, or reserves back above US$14,000 million by the end of January. Either would say November was a bill paid, not a leak.

### What we could not confirm

- The CBK Weekly Bulletin of 4 December 2026: it did not load for us. The 3 December figures come from Business Daily and Capital FM, which agree on the value in shillings (Sh1.76 trillion and Sh1.764 trillion). The 5.4 months of cover is Capital FM's, citing the bulletin; The Rio Times reports the same.
- The four-month minimum: we have not opened the law itself; Capital FM and The Rio Times both describe it as statutory.
- Why reserves fell: the bulletins show amounts, not reasons. The causes above are Business Daily's.
- Whether anyone sold dollars to steady the shilling: no official document we opened says so.

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

- Five weeks to 3 December: 14,740 − 13,560 = 1,180 (US$ million), as Business Daily reports; 1,180 ÷ 5 = 236 a week. The 3 December figure is US$13.56 billion as reported, to the nearest US$10 million.
- Four weeks to 26 November: 14,740 − 13,782 = 958. Week to 19 November: 14,605 − 13,949 = 656; 656 ÷ 958 = 68.5%.
- 10 September to 29 October: 15,253 − 14,740 = 513.
- Since 10 September: 15,253 − 13,560 = 1,693, shown as US$1.69 billion.
- Year on year: 13,560 − 12,030 = 1,530, shown as US$1.53 billion.
- Gain to the September high: 15,253 − 12,030 = 3,223, shown as US$3.22 billion; share since lost: 1,693 ÷ 3,223 = 52.5%.
- Twelve weeks: 10 September to 3 December 2026 is 84 days.
- Import cover, 29 October to 3 December: 5.9 − 5.4 = 0.5 months over five weeks, 0.1 a week. Weeks to four months at that pace: (5.4 − 4.0) ÷ 0.1 = 14; 3 December 2026 + 14 weeks = 11 March 2027.
- Shilling: 130.06 − 129.96 = 0.10 (KES per US$, CBK rate, 26 November and 29 October; bulletins of 27 and 6 November).
- Import cover in the bulletins is based on the 36-month average of imports of goods and non-factor services (CBK footnote).

### Weekly reserves in the bulletins we opened

- 20 August 2026: US$15,155 million, 6.3 months (bulletin of 18 September)
- 27 August 2026: US$14,934 million, 6.2 months (bulletin of 18 September)
- 3 September 2026: US$14,882 million, 6.1 months (bulletin of 18 September)
- 10 September 2026: US$15,253 million, 6.3 months (bulletin of 18 September)
- 17 September 2026: US$15,088 million, 6.1 months (bulletin of 18 September)
- 24 September 2026: US$15,042 million, 6.1 months (bulletin of 23 October)
- 1 October 2026: US$14,930 million, 6.1 months (bulletin of 23 October)
- 8 October 2026: US$14,736 million, 5.9 months (bulletin of 9 October)
- 15 October 2026: US$14,689 million, 5.9 months (bulletin of 23 October)
- 22 October 2026: US$14,693 million, 5.9 months (bulletin of 23 October)
- 29 October 2026: US$14,740 million, 5.9 months (bulletin of 27 November)
- 5 November 2026: US$14,699 million, 5.9 months (bulletin of 27 November)
- 12 November 2026: US$14,605 million, 5.9 months (bulletin of 27 November)
- 19 November 2026: US$13,949 million, 5.6 months (bulletin of 27 November)
- 26 November 2026: US$13,782 million, 5.5 months (bulletin of 27 November)

### Trackers

- **Weekly:** reserves and import cover from each Friday's CBK Weekly Bulletin.
- **Calls:** the three calls above, graded on 8 and 29 January 2027.
