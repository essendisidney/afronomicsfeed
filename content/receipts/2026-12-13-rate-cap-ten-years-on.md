---
title: "Kenya's rate cap, ten years on: the average loan is 1.62 points over the old ceiling"
date: "2026-12-13"
type: verdict
status: published
sector: banking
entities:
  - "Kenya's Banking Act, section 33B (the 2016 cap on bank lending rates and floor on deposit rates, now repealed)"
  - "Kenya's commercial banks (sector average)"
series: kenya-loan-rates
verdict: "In our view, the gap that got Kenya's loan cap passed in 2016 is back, but the cap's own record argues against the cure: it made loans cheaper for borrowers who still got one and cut the number of loan accounts by a quarter, while the one part that paid ordinary people, the savings floor, was the first part repealed."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2026-12-13"
summary: "In September 2016 Kenya capped bank loans at four points over the Central Bank Rate and set savings at no less than 70% of it. At the 8.75% set on 9 December 2026 that would be a 12.75% ceiling and a 6.125% floor. Banks' average loan was 14.37% in October and their average savings rate 3.25%. The casebook says what happened last time: the average loan fell 3.93 points in two months, loan accounts fell 26.1%, and the savings rate more than tripled, until the floor went in October 2018."
desk: "Afronomics Banking Desk"
disclosure: "Afronomics and its founder have no financial interest in this matter."
sources:
  - name: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
    url: "https://www.afronomicsfeed.com/rates/kenya"
    date: "2026-12-12"
  - name: "CBK, Commercial banks' weighted average rates"
    url: "https://www.centralbank.go.ke/commercial-banks-weighted-average-rates/"
    date: "2026-12-12"
  - name: "CBK, MPC press release, meeting of 9 December 2026"
    url: "https://centralbank.go.ke/wp-content/uploads/comm_12749/MPC-Press-Release-Meeting-of-December-9-2026-1.pdf"
    date: "2026-12-09"
  - name: "CBK, The Impact of Interest Rate Capping on the Kenyan Economy (draft study), March 2018"
    url: "https://centralbank.go.ke/wp-content/uploads/2018/03/Interest-Rate-Caps_-March-2018.pdf"
    date: "2018-03-20"
  - name: "CBK, Key highlights on the impact of interest rate caps on the Kenyan economy (summary of the study), 2018"
    url: "https://www.centralbank.go.ke/wp-content/uploads/2018/03/Summary-of-the-study-on-Interest-rate-Caps_February-2018.pdf"
    date: "2018-03-20"
  - name: "CBK, MPC press release, meeting of 17 July 2017"
    url: "https://www.centralbank.go.ke/uploads/mpc_press_release/1017458732_MPC%20Press%20Release%20-%20Meeting%20of%20July%2017,%202017.pdf"
    date: "2017-07-17"
  - name: "Republic of Kenya, The Finance Act, 2018 (No. 10 of 2018), section 64"
    url: "https://www.kra.go.ke/images/publications/Finance-Act-2018.pdf"
    date: "2018-09-21"
  - name: "Bowmans, The Finance Act 2019 assented into law: a summary"
    url: "https://bowmanslaw.com/insights/the-finance-act-2019-assented-into-law-a-summary/"
    date: "2019-11-15"
  - name: "CBK, MPC press release, meeting of 25 November 2019"
    url: "https://www.centralbank.go.ke/uploads/mpc_press_release/2001039300_MPC%20Press%20Release%20-%20Meeting%20of%20November%2025%202019.pdf"
    date: "2019-11-25"
  - name: "Afronomics, Before the 9 December MPC: the policy rate fell 4.25 points, the average loan 2.47"
    url: "https://www.afronomicsfeed.com/receipts/2026-12-05-rate-cuts-reach-loans-halfway"
    date: "2026-12-05"
calls:
  - statement: "In CBK's weighted average rates for June 2027, banks' average lending rate is still more than 4.00 points above the Central Bank Rate in force at the end of June 2027: the old cap would still bind"
    measure: "Commercial banks' weighted average lending rate for June 2027 minus the Central Bank Rate in force on 30 June 2027, in percentage points"
    comparator: ">"
    threshold: 4
    unit: "percentage points"
    check_source: "CBK, Commercial banks' weighted average rates (centralbank.go.ke), June 2027 row; CBR from the latest MPC press release on or before 30 June 2027"
    check_date: "2027-07-31"
  - statement: "In CBK's weighted average rates for June 2027, banks' average savings rate is below 4.00%"
    measure: "Commercial banks' weighted average savings deposit rate for June 2027"
    comparator: "<"
    threshold: 4
    unit: "% a year"
    check_source: "CBK, Commercial banks' weighted average rates (centralbank.go.ke), June 2027 row"
    check_date: "2027-07-31"
followUps:
  - { date: "2026-12-16", what: "The Hidden Bill: Ghana cut, Kenya held. Did lending and deposit rates follow in each country?" }
  - { date: "2027-01-15", what: "CBK weighted average rates for November and December 2026: the gap over the old ceiling, re-run" }
tiles:
  - label: "The old cap at the 8.75% Central Bank Rate of December 2026"
    value: "12.75%"
    note: "Banks' average loan in October 2026: 14.37%, 1.62 points over"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
  - label: "The old savings floor at the same rate"
    value: "6.125%"
    note: "Banks' average savings rate in October 2026: 3.25%"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
charts:
  - type: bar
    title: "The floor tripled savings rates in two months; repeal took them back down"
    unit: "Banks' average savings rate, % a year (CBK weighted averages)"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
    data:
      - { label: "Aug 2016, before the floor", value: 1.68 }
      - { label: "Oct 2016, floor in force", value: 6.08 }
      - { label: "Sep 2018, last month of the floor", value: 6.33 }
      - { label: "Nov 2019, cap repealed", value: 4.47 }
      - { label: "Oct 2026", value: 3.25 }
    highlight: ["Oct 2016, floor in force"]
  - type: bar
    title: "Today's average loan sits above where the old cap would put it"
    unit: "Banks' average lending rate, % a year (CBK weighted averages); the ceiling is our arithmetic"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
    data:
      - { label: "Aug 2016, before the cap", value: 17.66 }
      - { label: "Oct 2016, under the cap", value: 13.73 }
      - { label: "Oct 2019, last full month of the cap", value: 12.43 }
      - { label: "Oct 2026", value: 14.37 }
      - { label: "Old ceiling at 8.75% CBR", value: 12.75 }
    highlight: ["Oct 2026"]
keyNumbers:
  - value: "1.62 points"
    label: "How far banks' average loan in October 2026 sat above the 12.75% the old cap would allow at an 8.75% rate"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
  - value: "26.1%"
    label: "The fall in bank loan accounts between October 2016 and June 2017, in CBK's own study of the cap"
    source: "CBK, The Impact of Interest Rate Capping on the Kenyan Economy (draft study), March 2018"
  - value: "6.08%"
    label: "Banks' average savings rate in October 2016 with the floor in force, from 1.68% in August 2016"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
forYou:
  - "A KES 100,000 loan for a year at October's 14.37% average costs KES 14,370 in interest; at the old 12.75% ceiling it would cost KES 12,750."
  - "KES 100,000 in a savings account at October's 3.25% average earns KES 3,250 a year before tax; at the old 6.125% floor it would earn KES 6,125."
  - "The cheaper loan only helps if you get one: between October 2016 and June 2017, loan accounts fell 26.1%."
verify: []
---

Kenya's banks charged an average of **14.37%** on loans in October 2026. Under the cap Parliament passed in 2016, at today's 8.75% Central Bank Rate, the legal maximum would be **12.75%**. The average loan is **1.62 points** over a ceiling that no longer exists.

On savings the gap runs the other way. The old floor would be 6.125%. Banks paid an average of 3.25%. Kenya has tried a law for both gaps before. This is what it did.

**The Afronomics verdict: in our view, the gap that got Kenya's loan cap passed in 2016 is back, but the cap's own record argues against the cure: it made loans cheaper for borrowers who still got one and cut the number of loan accounts by a quarter, while the one part that paid ordinary people, the savings floor, was the first part repealed.**

## What happened

(Facts) The Central Bank of Kenya's Monetary Policy Committee kept the Central Bank Rate at 8.75% on 9 December 2026. Banks' average lending rate was 14.3% in November, down from 14.4% in October and 17.2% in November 2024, the committee said. Credit to the private sector grew 10.6% in the year to November.

(Facts) CBK's monthly averages, in our rates file, put October's average loan at 14.37% and the average savings rate at 3.25%. The gap between the average loan and the policy rate is 5.62 points; our 5 December Receipt showed it was 3.84 points in July 2024.

(Facts) From 14 September 2016, Kenyan law set a lending ceiling of "no more than four per cent above" the Central Bank Rate, and a floor on interest-earning deposits of "at least seventy per cent" of it, CBK's 2018 study of the cap records. The floor lasted until October 2018, the ceiling until November 2019. With the rate at 10.5% when the cap began, loans were capped at 14.5%.

## What the numbers show

(Analysis) The 2016 formula, at today's rate:

| | The old rule | At an 8.75% Central Bank Rate | Banks' average, October 2026 | Gap |
| --- | --- | --- | --- | --- |
| Loans | Central Bank Rate + 4 points | 12.75% | 14.37% | 1.62 points over |
| Savings | 70% of the Central Bank Rate | 6.125% | 3.25% | 2.875 points under |

*Source: CBK weighted average rates (Afronomics rates file); CBR from CBK's MPC press release of 9 December 2026. The ceiling and floor are our arithmetic.*

(Analysis) On KES 100,000 for a year, that is KES 14,370 of interest on a loan at the average against KES 12,750 at the old ceiling: KES 1,620. On savings, KES 3,250 at the average against KES 6,125 at the old floor, before tax.

(Facts) What the cap did to rates last time, from CBK's monthly averages:

| Month | Average loan | Average savings rate |
| --- | --- | --- |
| August 2016, before the cap | 17.66% | 1.68% |
| October 2016, cap and floor in force | 13.73% | 6.08% |
| September 2018, last month of the floor | 12.66% | 6.33% |
| October 2019, last full month of the cap | 12.43% | 4.44% |
| October 2026 | 14.37% | 3.25% |

*Source: CBK commercial banks' weighted average rates, in the Afronomics rates file.*

(Analysis) The price did what the law said. The average loan fell 3.93 points in two months. The savings rate more than tripled.

## History

(Facts) The quantity did not. CBK's own study, published in March 2018, found the number of loan accounts fell 26.1% between October 2016 and June 2017, while the average loan size rose 36.7%. Growth of credit to the private sector, about 8% a year when the cap began, fell to 2.1% in the year to May 2017, CBK's July 2017 committee statement said. The share the study gives for banks' holdings of government securities rose from 45.1% in December 2015 to 50.5% at the start of the cap.

(Facts) The study's summary estimated that rationing small firms out of credit would lower 2017 growth by 0.40 percentage points. It found the share of non-interest income at banks rose from 12.4% in September 2016 to 15.2% in June 2017.

(Facts) Parliament took the savings floor out first. Section 64 of the Finance Act, 2018 replaced the cap's first subsection with a lending ceiling alone, from 1 October 2018. The average savings rate went from 6.33% in September 2018 to 5.13% by December.

(Facts) The lending cap went next. The President signed the Finance Act, 2019 on 7 November 2019, removing it, Bowmans' summary of the Act records. On 25 November the committee cut the rate to 8.50% and welcomed the repeal, saying the cap "had led to a significant rationing of credit, particularly to the most vulnerable."

## Our verdict

(Opinion) **In our view, the gap that got Kenya's loan cap passed in 2016 is back, but the cap's own record argues against the cure: it made loans cheaper for borrowers who still got one and cut the number of loan accounts by a quarter, while the one part that paid ordinary people, the savings floor, was the first part repealed.**

(Opinion) A ceiling sets the price of a loan. It does not set who gets one. Between 2016 and 2019 the banks answered the law by lending bigger sums to fewer accounts and buying more government paper, which came with no ceiling at all. The borrower the cap was written for was the one it priced out.

(Opinion) The floor is the half nobody talks about. For two years, a savings account paid more than 6%. That ended with one section in a Finance Act. The average savings rate has not been above 6% in any month since. If the 1.62-point gap on loans gets Parliament's attention again, the 2.875-point gap on savings deserves the same.

### What would change our mind

The average loan falling to within four points of the Central Bank Rate without a law, which would close the gap the cap was written for. Or evidence that a new rule could cap prices without shrinking the number of borrowers, which the 2016 to 2019 record does not show.

### What we could not confirm

- **What caused what.** The fall in loan accounts and credit growth is from CBK's own study, by the institution whose independence it said the cap infringed. Rates and credit also moved for other reasons in those years.
- **That the savings floor alone set the savings average.** The floor covered interest-earning deposits; the jump in the savings average fits it, but CBK's monthly table does not say which accounts were paid at the floor.
- **The Finance Act, 2019 text.** We read the date of assent in Bowmans' summary and the repeal in CBK's November 2019 statement, not in the Act itself.

*Kwa Kiswahili: Chini ya kikomo cha riba cha 2016, kwa kiwango cha CBK cha 8.75%, mkopo ungekuwa na riba isiyozidi 12.75%; wastani wa benki Oktoba ulikuwa 14.37%, na akiba ililipwa 3.25% badala ya 6.125%.*

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

- Old ceiling at today's rate = Central Bank Rate + 4 = 8.75 + 4 = 12.75%.
- Old floor at today's rate = 0.70 × 8.75 = 6.125%.
- Gap on loans = 14.37 − 12.75 = 1.62 points. Gap on savings = 6.125 − 3.25 = 2.875 points.
- Gap between the average loan and the policy rate = 14.37 − 8.75 = 5.62 points.
- On KES 100,000 for a year, simple interest: 100,000 × 14.37% = KES 14,370; × 12.75% = KES 12,750; difference KES 1,620. Savings: × 3.25% = KES 3,250; × 6.125% = KES 6,125. Before the 15% withholding tax.
- Fall in the average loan, August to October 2016: 17.66 − 13.73 = 3.93 points. Savings: 6.08 ÷ 1.68 = 3.62 times.
- During the cap (October 2016 to October 2019, 37 months), the average loan ran from 12.39% to 13.73%, a mean of 13.15%. While the floor held (October 2016 to September 2018, 24 months), the average savings rate ran from 5.63% to 7.01%, a mean of 6.44%.
- All monthly rates are CBK's weighted averages as held in our rates file; none recomputed.

### Notes

- The cap's base rate was the Central Bank Rate, which CBK named as the base rate, its 2018 study records. The rate was cut to 10.0% on 20 September 2016, which put the ceiling at 14.0%.
- The High Court ruled the cap unconstitutional in March 2019 and suspended its ruling; the repeal came through the Finance Act, 2019. We did not read the judgment, so we leave it out of the timeline.
- The bill now before Parliament on non-performing loans from non-deposit-taking lenders, the Consumer Protection (Amendment) Bill, 2026, caps recoverable interest at the principal. It is not a cap on bank lending rates and is not covered here.

### Trackers

- **Calls:** the average loan still more than four points over the Central Bank Rate, and the average savings rate below 4.00%, in CBK's June 2027 averages.
- **Next in this series:** Tuesday 16 December, The Hidden Bill: Ghana cut its rate 3 points to 11.00% and Kenya held; did loan and deposit rates follow in either?
