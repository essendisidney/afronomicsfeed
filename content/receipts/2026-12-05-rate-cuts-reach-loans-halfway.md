---
title: "Before the 9 December MPC: the policy rate fell 4.25 points, the average loan 2.47"
date: "2026-12-05"
type: verdict
status: published
sector: banking
entities:
  - "Central Bank of Kenya"
  - "Kenya's commercial banks (sector average)"
series: kenya-loan-rates
verdict: "In our view, the next rate decision matters less to Kenyan borrowers than the 1.78 points of earlier cuts that never showed up in the average loan: the policy rate is down 4.25 points since July 2024, the average bank lending rate 2.47, and the new loan-pricing rules have not yet had a cut to pass on."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2026-12-05"
summary: "Kenya's Central Bank Rate was 13.00% in July 2024 and 8.75% on 5 December 2026, 4.25 points lower. Over the same months banks' average lending rate fell from 16.84% to 14.37%, 2.47 points. The gap between the two widened from 3.84 to 5.62 points. The Monetary Policy Committee meets on 9 December; since the last cut, in February, the average loan has moved 0.41 points."
desk: "Afronomics Banking Desk"
disclosure: "Afronomics and its founder have no financial interest in this matter."
sources:
  - name: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
    url: "https://www.afronomicsfeed.com/rates/kenya"
    date: "2026-12-04"
  - name: "CBK, Commercial banks' weighted average rates"
    url: "https://www.centralbank.go.ke/commercial-banks-weighted-average-rates/"
    date: "2026-12-04"
  - name: "CBK, MPC raises CBR to 13.00 percent (meeting of 6 February 2024)"
    url: "https://www.centralbank.go.ke/2024/02/06/mpc-raises-cbr-to-13-00-percent/"
    date: "2024-02-06"
  - name: "CBK, MPC press release, meeting of 5 June 2024"
    url: "https://centralbank.go.ke/uploads/mpc_press_release/32649240_MPC%20Press%20Release%20-%20Meeting%20of%20June%205%202024.pdf"
    date: "2024-06-05"
  - name: "CBK, MPC press release, meeting of 6 August 2024"
    url: "https://centralbank.go.ke/uploads/mpc_press_release/2095801539_MPC%20Press%20Release%20-%20Meeting%20of%20August%206%202024.pdf"
    date: "2024-08-06"
  - name: "CBK, MPC press release, meeting of 10 February 2026"
    url: "https://www.centralbank.go.ke/uploads/mpc_press_release/2101347475_MPC%20Press%20Release%20-%20Meeting%20of%20February%2010%202026.pdf"
    date: "2026-02-10"
  - name: "CBK, MPC press release, meeting of 7 October 2026"
    url: "https://www.centralbank.go.ke/uploads/mpc_press_release/224745454_MPC%20Press%20Release%20-%20Meeting%20of%20October%207%202026.pdf"
    date: "2026-10-07"
  - name: "CBK, Next MPC meeting notice"
    url: "https://www.centralbank.go.ke/2026/11/09/next-mpc-meeting-6/"
    date: "2026-11-09"
  - name: "CBK, Press release: Issuance of a Revised Risk-Based Credit Pricing Model"
    url: "https://www.centralbank.go.ke/uploads/press_releases/2044081907_Press%20Release%20-%20Issuance%20of%20a%20Revised%20Risk-Based%20Credit%20Pricing%20Model.pdf"
    date: "2025-08-26"
calls:
  - statement: "Banks' average lending rate for November 2026 is above 14.00%"
    measure: "Commercial banks' weighted average lending rate, November 2026, CBK table of weighted average rates"
    comparator: ">"
    threshold: 14.00
    unit: "%"
    check_source: "CBK, Commercial banks' weighted average rates (centralbank.go.ke)"
    check_date: "2027-01-15"
  - statement: "Banks' average lending rate for December 2026 is above 14.00%, whatever the MPC decides on 9 December"
    measure: "Commercial banks' weighted average lending rate, December 2026, CBK table of weighted average rates"
    comparator: ">"
    threshold: 14.00
    unit: "%"
    check_source: "CBK, Commercial banks' weighted average rates (centralbank.go.ke)"
    check_date: "2027-02-15"
  - statement: "The gap between banks' average lending rate for December 2026 and the Central Bank Rate in force on 31 December 2026 is more than 5.00 points"
    measure: "CBK weighted average lending rate for December 2026 minus the Central Bank Rate in force on 31 December 2026, percentage points"
    comparator: ">"
    threshold: 5.00
    unit: "points"
    check_source: "CBK, Commercial banks' weighted average rates; CBK MPC press release of 9 December 2026"
    check_date: "2027-02-15"
followUps:
  - { date: "2026-12-09", what: "CBK Monetary Policy Committee decision on the 8.75% Central Bank Rate" }
  - { date: "2027-01-15", what: "CBK weighted average rates for November 2026: did the average loan move?" }
  - { date: "2027-02-15", what: "CBK weighted average rates for December 2026, the first month after the 9 December decision" }
tiles:
  - label: "Central Bank Rate, July 2024 to December 2026"
    value: "13.00% → 8.75%"
    note: "Down 4.25 points; first cut on 6 August 2024, last on 10 February 2026"
    source: "CBK, MPC press release, meeting of 10 February 2026"
  - label: "Banks' average lending rate, July 2024 to October 2026"
    value: "16.84% → 14.37%"
    note: "Down 2.47 points"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
charts:
  - type: bar
    title: "The policy rate fell 4.25 points; the average bank loan 2.47"
    unit: "Change from July 2024 to October 2026, percentage points"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
    data:
      - { label: "Central Bank Rate", value: -4.25 }
      - { label: "Overdrafts", value: -3.42 }
      - { label: "Loans", value: -2.47 }
    highlight: ["Loans"]
  - type: line
    title: "Since the last cut in February, the average loan has moved 0.41 points"
    unit: "Banks' weighted average lending rate, %"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
    data:
      - { label: "Jul 2024", value: 16.84 }
      - { label: "Oct 2024", value: 17.15 }
      - { label: "Dec 2024", value: 16.89 }
      - { label: "Feb 2025", value: 16.41 }
      - { label: "Apr 2025", value: 15.65 }
      - { label: "Jun 2025", value: 15.28 }
      - { label: "Aug 2025", value: 15.17 }
      - { label: "Oct 2025", value: 15.0 }
      - { label: "Dec 2025", value: 14.82 }
      - { label: "Feb 2026", value: 14.78 }
      - { label: "Apr 2026", value: 14.69 }
      - { label: "Jun 2026", value: 14.38 }
      - { label: "Aug 2026", value: 14.34 }
      - { label: "Oct 2026", value: 14.37 }
    highlight: ["Oct 2026"]
    annotations:
      - { from: "Feb 2026", to: "Oct 2026", label: "No change to the policy rate" }
keyNumbers:
  - value: "4.25 points"
    label: "How far the Central Bank Rate has fallen since July 2024, to 8.75%"
    source: "CBK, MPC press release, meeting of 10 February 2026"
  - value: "2.47 points"
    label: "How far banks' average lending rate fell from July 2024 to October 2026, to 14.37%"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
  - value: "5.62 points"
    label: "The gap between the average loan and the policy rate in October 2026, against 3.84 in July 2024"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
forYou:
  - "A cut to the Central Bank Rate is a signal, not a refund. What a borrower pays shows up in the CBK's lending average a month or more later."
  - "On a KES 1,000,000 loan at the average rate, the fall since July 2024 is worth KES 24,700 a year in interest. A full pass-through would have been KES 42,500."
  - "The next lending figures, for November and December 2026, are the ones to check after 9 December."
verify: []
---

Kenya's Central Bank Rate was **13.00%** in July 2024. On 5 December 2026 it is **8.75%**: **4.25 points** lower, after the first cut on 6 August 2024 and the last on 10 February 2026.

Banks' average lending rate went from **16.84%** in July 2024 to **14.37%** in October 2026, the latest month the CBK has published. That is **2.47 points**. The Monetary Policy Committee meets again on Wednesday, 9 December.

**The Afronomics verdict: in our view, the next rate decision matters less to Kenyan borrowers than the 1.78 points of earlier cuts that never showed up in the average loan: the policy rate is down 4.25 points since July 2024, the average bank lending rate 2.47, and the new loan-pricing rules have not yet had a cut to pass on.**

## What happened

(Facts) The MPC kept the Central Bank Rate at 13.00% on 5 June 2024 and lowered it to 12.75% on 6 August 2024. On 10 February 2026 it cut the rate "by 25 basis points to 8.75 percent from 9.00 percent". It kept it at 8.75% on 7 October and said it would meet again in December. The CBK's notice gives the date: Wednesday, 9 December 2026.

(Facts) The CBK's own press releases track the lending side. In October it said average lending rates "stood at 14.4 percent in September 2026", against 17.2 percent in November 2024. Our file of the CBK's monthly table, read on 4 December, has October 2026 at 14.37%.

## How a cut is meant to reach a loan

(Facts) Since 1 September 2025, new variable-rate bank loans in Kenya have been priced as KESONIA (the Kenya Shilling Overnight Interbank Average, the rate banks charge each other overnight) plus a premium, "K", that covers the bank's costs, its return to shareholders and the borrower's risk. Existing loans had until 28 February 2026 to move across, the CBK's August 2025 press release says. In February 2026 the CBK said the model would be fully working by March 2026 and "will improve the transmission of monetary policy decisions to commercial banks' lending interest rates."

(Analysis) So the chain is: the MPC moves the Central Bank Rate, KESONIA follows it, and a loan priced on KESONIA follows that. The premium is the bank's to set. A cut only reaches the borrower in full if the premium stays where it was.

## What the numbers show

| | July 2024 | October 2026 | Change |
| --- | --- | --- | --- |
| Central Bank Rate | 13.00% | 8.75% | −4.25 points |
| Average lending rate | 16.84% | 14.37% | −2.47 points |
| Average overdraft rate | 16.43% | 13.01% | −3.42 points |
| Lending rate minus Central Bank Rate | 3.84 points | 5.62 points | +1.78 points |

*Sources: CBK MPC press releases; CBK weighted average rates, from the Afronomics Kenya rates file. Weighted averages across commercial banks.*

(Analysis) For each point taken off the Central Bank Rate since July 2024, the average loan has come down 0.58 points. The average actually rose first: it peaked at 17.22% in November 2024, three months after the first cut.

(Analysis) The new pricing rules have not been tested by a cut. Since February 2026, the month of the last one, the average lending rate has gone from 14.78% to 14.37%: down 0.41 points, with no change to the Central Bank Rate. Since March, when the CBK said the model would be fully working, it has moved 0.33 points.

(Analysis) On a KES 1,000,000 loan at the average rate, interest has fallen from KES 168,400 a year to KES 143,700: KES 24,700 less. Had the full 4.25 points come through, the saving would be KES 42,500. The KES 17,800 difference is what the gap costs on that loan, every year.

## History

(Facts) The rise in rates came before the cuts. The CBK raised the Central Bank Rate to 13.00% on 6 February 2024. Banks' average lending rate was 14.63% in December 2023 and 16.84% by July 2024, our file shows.

(Analysis) Going up, the average loan rose 2.21 points in seven months. Coming down, it has fallen 2.47 points in 27 months, while the policy rate fell 4.25.

## Our verdict

(Opinion) **In our view, the next rate decision matters less to Kenyan borrowers than the 1.78 points of earlier cuts that never showed up in the average loan: the policy rate is down 4.25 points since July 2024, the average bank lending rate 2.47, and the new loan-pricing rules have not yet had a cut to pass on.**

There are honest reasons a lending average lags. Fixed-rate loans do not reprice. The mix of borrowers changes. Banks price risk, and in January 2025 private-sector credit was shrinking, by the CBK's own count. None of that is hidden in the figures, and none of it is measured in them either.

What the figures do show is the gap. In July 2024 the average loan cost 3.84 points more than the policy rate. In October 2026 it cost 5.62 points more. The rate the MPC sets has come down. The average loan has come down a little over half as far.

(Opinion) The KESONIA model was built to fix exactly this. Since March it has had nine months and no cut to work with. If the MPC moves on 9 December, the November and December lending figures will be the model's first real exam, and the CBK will be marking its own homework.

### What would change our mind

An average lending rate for December 2026 below 14.00%, or a gap over the Central Bank Rate back under 5.00 points by the end of December. Either would say the new pricing passes cuts through faster than the old.

### What we could not confirm

- How much of the average is fixed-rate lending, which cannot follow a cut until it is repaid: the CBK's table does not split it.
- The premium, "K", that individual banks charge: the CBK publishes averages, not each bank's premium in this table.
- What the MPC will decide on 9 December.

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

- Central Bank Rate: 13.00 − 8.75 = 4.25 points (13.00% kept on 5 June 2024, first cut on 6 August 2024; 8.75% since 10 February 2026, kept on 7 October 2026).
- Average lending rate: 16.84 − 14.37 = 2.47 points (July 2024 to October 2026, CBK weighted averages).
- Overdrafts: 16.43 − 13.01 = 3.42 points.
- Pass-through: 2.47 ÷ 4.25 = 0.581, shown as 0.58.
- Gap: July 2024, 16.84 − 13.00 = 3.84; October 2026, 14.37 − 8.75 = 5.62; widening 5.62 − 3.84 = 1.78.
- Since February 2026: 14.78 − 14.37 = 0.41. Since March 2026: 14.70 − 14.37 = 0.33.
- Peak: 17.22% in November 2024. Rise: 16.84 − 14.63 = 2.21 (December 2023 to July 2024).
- KES 1,000,000 loan: 1,000,000 × 16.84% = 168,400; × 14.37% = 143,700; difference 24,700. Full pass-through: 1,000,000 × 4.25% = 42,500. Gap: 42,500 − 24,700 = 17,800. Simple interest on the full balance for a year, at the average rate; real loans amortise.

### Trackers

- **Monthly:** the CBK lending, overdraft, deposit and savings averages, set against the Central Bank Rate in force that month.
- **Each MPC:** the decision, and the lending average one, two and three months later.
- **Calls:** the three calls above, graded on 15 January and 15 February 2027.

### Related

- Our brief of 5 October, "Kenya's rate cuts: savers lost twice what borrowers gained", covers the deposit side of the same cuts.
