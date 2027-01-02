---
title: "We graded our own calls: nine held, one missed, and three we still owe you"
date: "2027-01-02"
type: verdict
status: published
sector: markets
entities:
  - "The dated calls in Afronomics Receipts whose check dates fell on or before 2 January 2027"
  - "Kenyan, Nigerian and Egyptian market events from November and December 2026 that settle them"
series: we-called-it
verdict: "In our view, nine out of ten graded is a flattering number, and a forecaster's record should be read from the bottom up: first the calls nobody graded, then the calls that were easy to win, and only then the hits. Three of our thirteen were still ungraded on their dates, and the one miss was the only call that asked a crowd to price something."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2027-01-02"
summary: "Thirteen calls in our Receipts came due by 2 January 2027. Of the ten we could settle from the documents, nine held and one missed: a retailer's shares closed their first day at KES 8.90, above the KES 8.25 top of our range. Three are not graded, because we have not opened the tables that settle them. The grades, the lesson for reading anyone's forecasts, and three new calls."
desk: "Afronomics Markets Desk"
disclosure: "Afronomics and its founder have no financial interest in this matter. This Receipt grades Afronomics' own published calls."
sources:
  - name: "Afronomics Feed, editorial calls ledger (every dated call and its outcome)"
    url: "https://github.com/essendisidney/afronomicsfeed/blob/main/data/forecasts/editorial.json"
    date: "2027-01-02"
  - name: "Central Bank of Kenya, Weekly Bulletin, 18 December 2026, Table 5: Performance of Treasury Bond Auctions"
    url: "https://centralbank.go.ke/wp-content/uploads/documents/Weekly-CBK-Bulletin-December-18-2026.pdf"
    date: "2026-12-18"
  - name: "Central Bank of Kenya, Weekly Bulletin, 24 December 2026"
    url: "https://centralbank.go.ke/wp-content/uploads/documents/Weekly-CBK-Bulletin-24-December-2026-2.pdf"
    date: "2026-12-24"
  - name: "Central Bank of Kenya, Prospectus, FXD1/2019/015, FXD1/2019/020 and FXD1/2026/030, dated 11 January 2027"
    url: "https://centralbank.go.ke/wp-content/uploads/media/JANUARY-2027-FXD1-2019-015-FXD1-2019-020-AND-FXD1-2026-30-DATED-11-01-2027.pdf"
    date: "2026-12-15"
  - name: "Business Daily, Quickmart investors gain Sh5.6bn on first day of trading"
    url: "https://businessdailyafrica.com/bd/markets/capital-markets/quickmart-investors-gain-sh5-6bn-on-first-day-of-trading-5668900"
    date: "2026-11-16"
  - name: "Bizna Kenya, Quickmart shares rise 18.7pc in strong NSE debut"
    url: "https://biznakenya.com/quickmart-shares-rise-18-7pc-in-strong-nse-debut/"
    date: "2026-11-13"
  - name: "Bizna Kenya, Dangote Kenya GDR offer fully allotted as 157.8 million receipts set for NSE listing"
    url: "https://biznakenya.com/dangote-kenya-gdr-offer-allotted-set-nse-listing/"
    date: "2026-12-01"
  - name: "Proshare, Dangote Refinery GDRs listed on Nairobi Securities Exchange, extending cross-border investor access to Kenya"
    url: "https://proshare.co/articles/dangote-refinery-gdrs-listed-on-nairobi-securities-exchange-extending-cross-border-investor-access-to-kenya"
    date: "2026-12-08"
  - name: "Legit.ng, Dangote Refinery makes history with Kenyan stock exchange listing, expands African reach"
    url: "https://legit.ng/business-economy/capital-market/1745949-dangote-refinery-history-kenyan-stock-exchange-listing-expands-african-reach"
    date: "2026-12-10"
  - name: "Ahram Online, CBE keeps key interest rates unchanged at final 2026 meeting"
    url: "https://english.ahram.org.eg/News/586140.aspx"
    date: "2026-12-17"
  - name: "The Rio Times, Egypt interest rate decision, December 2026"
    url: "https://www.riotimesonline.com/egypt-interest-rate-decision-december-2026/"
    date: "2026-12-17"
calls:
  - statement: "FXD1/2019/015 sells in the auction of 6 January 2027 at a lower rate than the 12.79% FXD1/2020/015 fetched on 9 December 2026"
    measure: "Weighted average rate of accepted bids for FXD1/2019/015, CBK Treasury bond results for the issue dated 11 January 2027, %"
    comparator: "<"
    threshold: 12.79
    unit: "%"
    check_source: "Central Bank of Kenya, Treasury bond results for FXD1/2019/015, FXD1/2019/020 and FXD1/2026/030 dated 11 January 2027, or the CBK Weekly Bulletin that carries them"
    check_date: "2027-01-15"
  - statement: "The CBK accepts less than the KES 70bn offered across the three bonds dated 11 January 2027"
    measure: "Total amount accepted for FXD1/2019/015, FXD1/2019/020 and FXD1/2026/030 dated 11 January 2027, KES m"
    comparator: "<"
    threshold: 70000
    unit: "KES m"
    check_source: "Central Bank of Kenya, Treasury bond results dated 11 January 2027, or the CBK Weekly Bulletin that carries them"
    check_date: "2027-01-15"
  - statement: "All three calls we could not grade on 2 January 2027 have an outcome on our public ledger by 31 January 2027"
    measure: "Number of the calls RC-2026-10-24-diaspora-remittances-fall-1, RC-2026-10-24-pending-bills-1 and RC-2026-10-24-pending-bills-2 with no outcome in data/forecasts/editorial.json on 31 January 2027"
    comparator: "<="
    threshold: 0
    unit: "calls"
    check_source: "Afronomics editorial calls ledger, data/forecasts/editorial.json on GitHub (essendisidney/afronomicsfeed), as it stands on 31 January 2027"
    check_date: "2027-01-31"
followUps:
  - { date: "2027-01-15", what: "Grade the two calls on the January 2027 bond sale from the CBK's results." }
  - { date: "2027-01-31", what: "The three calls still owed: North America's October remittances, and Kenya's pending bills and revenue for July to September 2026." }
  - { date: "2027-04-03", what: "The next report card: every call due from 3 January to 2 April 2027, misses first." }
tiles:
  - label: "Our calls due by 2 January 2027 that held, of ten we could grade"
    value: "9"
    note: "One missed. Three more due but not yet graded"
    source: "Afronomics Feed, editorial calls ledger (every dated call and its outcome)"
  - label: "The miss: first-day close against our top of KES 8.25"
    value: "KES 8.90"
    note: "Offer price KES 7.50; we said within 10% of it"
    source: "Business Daily, Quickmart investors gain Sh5.6bn on first day of trading"
charts:
  - type: bar
    title: "Nine of the thirteen calls held, but three were never graded on their day"
    unit: "Afronomics calls due by 2 January 2027, number"
    source: "Afronomics Feed, editorial calls ledger (every dated call and its outcome)"
    data:
      - { label: "Held", value: 9 }
      - { label: "Not graded", value: 3 }
      - { label: "Missed", value: 1 }
    highlight: ["Not graded"]
keyNumbers:
  - value: "21.64%"
    label: "How much of its KES 39bn target the Kenyan Dangote receipt offer raised: the easiest call we won"
    source: "Bizna Kenya, Dangote Kenya GDR offer fully allotted as 157.8 million receipts set for NSE listing"
  - value: "152.15%"
    label: "What the CBK accepted on 9 December against the KES 30bn it offered for FXD1/2020/015"
    source: "Central Bank of Kenya, Weekly Bulletin, 18 December 2026, Table 5: Performance of Treasury Bond Auctions"
  - value: "69.23%"
    label: "Share of all thirteen due calls that held, counting the three ungraded ones as not held"
    source: "Afronomics Feed, editorial calls ledger (every dated call and its outcome)"
forYou:
  - "When anyone shows you a forecasting record, ask first how many calls were never graded. Ours: three of thirteen."
  - "Then ask how hard each call was. Saying a target would be missed, when the result came in at 21.64% of it, proves little."
  - "A miss that is published is worth more than a hit that is announced. Ours is in the table below."
verify: []
---

We made thirteen dated calls that fell due by 2 January 2027. Nine held. One missed. Three we have not graded, because we have not yet opened the tables that settle them.

That is the first report card from this desk, and it is published the way we would want anyone else's: misses and gaps in the same table as the hits. The headline figure, nine of ten graded, is true. Read from the bottom up, it is **69.23%**: nine held out of the thirteen that came due.

Today is a lesson as much as a Receipt. The way to read any forecaster's record, ours included, is to count what was never checked, then ask how hard each call was, and only then count the wins.

**The Afronomics verdict: in our view, nine out of ten graded is a flattering number, and a forecaster's record should be read from the bottom up: first the calls nobody graded, then the calls that were easy to win, and only then the hits. Three of our thirteen were still ungraded on their dates, and the one miss was the only call that asked a crowd to price something.**

## What happened

(Facts) Every Receipt ends with calls: a statement, a measure, a threshold, the source that settles it and a date. They sit on a public ledger that is never edited. Thirteen had check dates on or before 2 January 2027. None had been graded before today.

(Facts) **Three calls on a Kenyan bond.** On 3 December we wrote that FXD1/2020/015, offered for KES 30bn, would sell on 9 December below its June rate of 13.312%, above the 12.6193% a similar bond paid on 23 November, and that the Central Bank of Kenya would accept at least the KES 30bn offered. The CBK's Weekly Bulletin of 18 December shows the re-opened FXD1/2020/015 auction of 9 December drew bids of KES 57,649.67m, of which the CBK accepted KES 45,644.19m, at an average rate of 12.79%. The bulletin of 24 December prints the same figures. All three held.

(Facts) **One call on Egypt.** On 6 December we wrote that the Central Bank of Egypt's overnight deposit rate would be 20.00% or higher on 31 December. At its final meeting of 2026, on 17 December, the bank kept its overnight deposit rate at 20% and its overnight lending rate at 21%, Ahram Online and The Rio Times reported. It held.

(Facts) **Three calls on a retailer's share offer.** On 14 October we wrote that Quickmart's offer would clear its 75% minimum and list on 12 November, that total demand would come in below 150% of the shares offered, and that the shares would close their first day within 10% of the KES 7.50 offer price, so between KES 6.75 and KES 8.25. Applications totalled KES 18.41bn for a KES 15bn offer, Bizna Kenya reported, and Business Daily reported it oversubscribed by KES 3.4bn. The shares traded from Thursday 12 November, Business Daily reported, and closed the day at an average of KES 8.90, Business Daily and Bizna Kenya reported. The first two calls held. The third missed, by KES 0.65 at the top of the range.

(Facts) **Three calls on the Dangote refinery's Kenyan receipts.** On 15 October we wrote that Kenyan applications for the receipts would come in below the KES 39bn target, that the shares would list on the Nigerian Exchange by 18 December, and that the receipts would trade on the Nairobi Securities Exchange by 31 December. Renaissance Capital allotted 157,783,940 receipts at KES 53.50 each and all valid applications were filled, Bizna Kenya and Proshare reported. The shares debuted on the Nigerian Exchange on 1 December 2026, Proshare and Legit.ng reported, and trading in the receipts began in Nairobi the same day, Proshare reported. All three held.

(Facts) **Three calls we have not graded.** On 24 October we wrote that money from North America in October 2026 would be below October 2025's, to be settled from the Central Bank of Kenya's table of remittances by source. We have not opened that table. We also wrote that national government pending bills would still be above KES 400bn at 30 September 2026 and that revenue for July to September would miss its target, both to be settled from the National Treasury's Quarterly Economic and Budgetary Review for that quarter. We have not opened it either.

## What the numbers show

| Call (Receipt date) | What we said | What happened | Grade |
| --- | --- | --- | --- |
| Quickmart lists (14 Oct) | Clears 75% minimum, lists 12 November | Traded from 12 November; demand 122.73% of the offer | Held |
| Quickmart demand (14 Oct) | Below 150% of shares offered | 122.73% | Held |
| Quickmart first day (14 Oct) | Close between KES 6.75 and KES 8.25 | KES 8.90 | **Missed** |
| Dangote applications (15 Oct) | Below KES 39bn | KES 8.44bn allotted, all valid applications filled | Held |
| Dangote shares on the Nigerian Exchange (15 Oct) | By 18 December | 1 December | Held |
| Dangote receipts in Nairobi (15 Oct) | By 31 December | 1 December | Held |
| North America remittances (24 Oct) | October 2026 below October 2025 | Regional figure not opened | Not graded |
| Pending bills (24 Oct) | Above KES 400bn at 30 September | Review not opened | Not graded |
| First-quarter revenue (24 Oct) | Below target | Review not opened | Not graded |
| FXD1/2020/015 against June (3 Dec) | Below 13.312% | 12.79% | Held |
| FXD1/2020/015 against November (3 Dec) | Above 12.6193% | 12.79% | Held |
| FXD1/2020/015 amount (3 Dec) | CBK accepts at least KES 30bn | KES 45,644.19m | Held |
| Egypt's deposit rate (6 Dec) | 20.00% or higher on 31 December | 20%, held on 17 December | Held |

*Sources: CBK Weekly Bulletins of 18 and 24 December 2026; Business Daily and Bizna Kenya (Quickmart); Bizna Kenya, Proshare and Legit.ng (Dangote); Ahram Online and The Rio Times (Egypt). The sums are in the full file.*

(Analysis) Some of these wins were cheap. Kenyans put KES 8.44bn into the Dangote receipts, 21.64% of the target, against a line we drew at the full target. Both Dangote listing calls cleared their dates with more than two weeks to spare. A call that wins by that much tells a reader the direction was right, not that the judgement was fine.

(Analysis) The bond calls were harder. We said the rate would land between 12.6193% and 13.312%, a band of about seven tenths of a point, and it did. The CBK then took KES 45,644.19m, 152.15% of what it offered, so the amount call was not close either.

## History

(Facts) This is the first time the desk has graded its own calls. The ledger in `data/forecasts/editorial.json` is public on GitHub, records each call when its Receipt is published, and adds each outcome once, with the link and the quoted figure. A wrong call is never edited; a correction would be a new call.

(Analysis) The miss has a shape. Every other call asked whether an event would happen, or where an official rate would land. The first-day close asked what buyers would pay for a new share on its first afternoon, and they paid 18.67% over the offer price. That is the kind of number a desk should call with a wider band, or not at all.

## Our verdict

(Opinion) **In our view, nine out of ten graded is a flattering number, and a forecaster's record should be read from the bottom up: first the calls nobody graded, then the calls that were easy to win, and only then the hits. Three of our thirteen were still ungraded on their dates, and the one miss was the only call that asked a crowd to price something.**

(Opinion) The case for the flattering number is fair: every call was written down before the event, with a threshold, a source and a date, and nothing was moved afterwards. A reader can check each one against the ledger's history on GitHub.

(Opinion) The case against it is ours to make. Three calls sat past their dates with nobody checking. A ledger that grades only what is convenient to grade becomes a highlight reel. We have put a call on ourselves below: all three graded by 31 January 2027.

### What would change our mind

If the three ungraded calls all hold when we open their tables, the record is twelve of thirteen and the bottom-up reading is too harsh. If two or more miss, the true score is worse than the headline, which is the point of reading it this way.

### What we could not confirm

- **The bond's full results notice.** We read FXD1/2020/015's result in the CBK Weekly Bulletin's table, where the rate is printed to two decimals. We did not open the separate results notice.
- **The 75% minimum.** Neither report on the listing says the minimum was met in those words. Demand of 122.73% of the offer, and the shares trading, mean it was.
- **Kenyan applications.** The reports give the receipts allotted, not applications received. Because all valid applications were filled, we treat the two as the same.
- **The listing notices.** Our Dangote calls named the exchanges' listing notices as the settling source. We graded them from three publications that agree on 1 December; we did not open the notices themselves.

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

- **Quickmart demand:** KES 18.41bn of applications ÷ KES 15bn offered = 122.73%. On shares, 2.45bn sought ÷ 2bn offered = 122.50%, with the 2.45bn as rounded in the report.
- **Quickmart range:** KES 7.50 × 0.90 = KES 6.75; KES 7.50 × 1.10 = KES 8.25. Close KES 8.90 − KES 8.25 = KES 0.65 over the top. KES 8.90 ÷ KES 7.50 − 1 = 18.67%.
- **Dangote:** 157,783,940 receipts × KES 53.50 = KES 8,441,440,790, or KES 8.44bn. KES 8.44bn ÷ KES 39bn = 21.64%.
- **FXD1/2020/015:** KES 45,644.19m accepted ÷ KES 30,000m offered = 152.15%. Bids KES 57,649.67m ÷ KES 30,000m = 192.17%. 12.79% is below 13.312% and above 12.6193%.
- **The score:** 9 held ÷ 10 graded = 90.00%. 9 held ÷ 13 due = 69.23%. 10 graded ÷ 13 due = 76.92%.

### The outcomes as recorded on the ledger

Each graded call now carries an outcome in `data/forecasts/editorial.json`: the value, the link opened and the words or table cell quoted. The three ungraded calls carry none until the documents are opened.

### Trackers

- **15 January 2027:** the CBK's results for the three bonds dated 11 January. Our first call is that FXD1/2019/015 sells below 12.79%, as it did in November at 12.6193%; our second, that the CBK accepts less than the KES 70bn offered across the three bonds.
- **31 January 2027:** our third call, on ourselves: the three owed calls graded.
- **3 April 2027:** the next report card, misses first.
