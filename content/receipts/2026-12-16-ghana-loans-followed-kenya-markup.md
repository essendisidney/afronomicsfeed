---
title: "Ghana's loans followed its rate cuts 86% of the way; Kenya's carry a 5.62-point markup"
date: "2026-12-16"
type: verdict
status: published
sector: banking
entities:
  - "Ghana's commercial banks (sector average lending, savings and three-month deposit rates)"
  - "Kenya's commercial banks (sector average lending, deposit and savings rates)"
series: the-hidden-bill
verdict: "In our view, a rate decision is only half a borrower's bill: in the year to October, Ghana's average loan fell 6.43 points as its policy rate fell 7.50, while Kenya's average loan still sits 5.62 points above the Central Bank Rate, three times Ghana's markup, and that markup is the part of the bill no cut or hold reaches directly."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2026-12-16"
summary: "From October 2025 to October 2026, Ghana's policy rate fell 7.50 points and its banks' average lending rate 6.43: GHS 64.30 a year less on every GHS 1,000 borrowed. Kenya's Central Bank Rate fell 0.50 points and its average loan 0.63: KES 6.30 less on KES 1,000. Savers in both lost about a point or less, because their rates never rose with the policy rate. The gap that stands out is the markup: Kenya's average loan costs 5.62 points over its policy rate, Ghana's 1.79. Ghana cut another 3.00 points on 18 November; Kenya held on 9 December."
desk: "Afronomics Africa Desk"
disclosure: "Afronomics and its founder have no financial interest in this matter."
sources:
  - name: "Afronomics Ghana bank rates file (Bank of Ghana, Summary of Economic and Financial Data, Table 3a)"
    url: "https://www.afronomicsfeed.com/rates/ghana"
    date: "2026-12-14"
  - name: "Bank of Ghana, Summary of Economic and Financial Data"
    url: "https://www.bog.gov.gh/monetary-policy/summary-of-economic-and-financial-data/"
    date: "2026-12-14"
  - name: "Bank of Ghana, MPC press release, 133rd meeting, 16 to 18 November 2026"
    url: "https://www.bog.gov.gh/wp-content/uploads/2026/11/MPC-Press-Release-November-2026.pdf"
    date: "2026-11-18"
  - name: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
    url: "https://www.afronomicsfeed.com/rates/kenya"
    date: "2026-12-14"
  - name: "CBK, Commercial banks' weighted average rates"
    url: "https://www.centralbank.go.ke/commercial-banks-weighted-average-rates/"
    date: "2026-12-14"
  - name: "CBK, MPC press release, meeting of 9 December 2026"
    url: "https://centralbank.go.ke/wp-content/uploads/comm_12749/MPC-Press-Release-Meeting-of-December-9-2026-1.pdf"
    date: "2026-12-09"
  - name: "CBK, MPC press release, meeting of 10 February 2026"
    url: "https://www.centralbank.go.ke/uploads/mpc_press_release/2101347475_MPC%20Press%20Release%20-%20Meeting%20of%20February%2010%202026.pdf"
    date: "2026-02-10"
  - name: "CBK, MPC press release, meeting of 7 October 2025"
    url: "https://www.centralbank.go.ke/uploads/mpc_press_release/741103309_MPC%20Press%20Release%20-%20Meeting%20of%20October%207%202025.pdf"
    date: "2025-10-07"
  - name: "Afronomics, Before the 9 December MPC: the policy rate fell 4.25 points, the average loan 2.47"
    url: "https://www.afronomicsfeed.com/receipts/2026-12-05-rate-cuts-reach-loans-halfway"
    date: "2026-12-05"
calls:
  - statement: "Ghana's banks' average lending rate for December 2026 is below 15.00%, after the 3.00-point cut of 18 November"
    measure: "Average lending rate, December 2026, Bank of Ghana Summary of Economic and Financial Data, Table 3a"
    comparator: "<"
    threshold: 15
    unit: "% a year"
    check_source: "Bank of Ghana, Summary of Economic and Financial Data (bog.gov.gh), Table 3a, December 2026 column"
    check_date: "2027-02-28"
  - statement: "Kenya's banks' average lending rate for December 2026 is still more than 5.00 points above the Central Bank Rate"
    measure: "Commercial banks' weighted average lending rate for December 2026 minus the Central Bank Rate in force on 31 December 2026, in percentage points"
    comparator: ">"
    threshold: 5
    unit: "percentage points"
    check_source: "CBK, Commercial banks' weighted average rates (centralbank.go.ke), December 2026 row; CBR from the 9 December 2026 MPC press release"
    check_date: "2027-01-31"
followUps:
  - { date: "2027-01-20", what: "Bank of Ghana MPC (18 to 20 January 2027): the next decision, and Ghana's November lending rate, the first month after the 3.00-point cut" }
  - { date: "2027-02-28", what: "Ghana's December 2026 lending rate against the 15.00% call; Kenya's December markup against the 5.00-point call" }
tiles:
  - label: "Of every KES 1,000 borrowed from a Kenyan bank, interest a year above the Central Bank Rate"
    value: "KES 56.20"
    note: "Average lending rate 14.37% in October 2026, against a CBR of 8.75%"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
  - label: "Of every GHS 1,000 borrowed from a Ghanaian bank, the same slice"
    value: "GHS 17.90"
    note: "Average lending rate 15.79% in October 2026, against a policy rate of 14.00%"
    source: "Afronomics Ghana bank rates file (Bank of Ghana, Summary of Economic and Financial Data, Table 3a)"
charts:
  - type: bar
    title: "Ghana's average loan fell 6.43 points in a year; Kenya's had only 0.50 to follow"
    unit: "Change from October 2025 to October 2026, percentage points (falls shown as positive)"
    source: "Afronomics Ghana bank rates file (Bank of Ghana, Summary of Economic and Financial Data, Table 3a)"
    data:
      - { label: "Ghana policy rate", value: 7.5 }
      - { label: "Ghana average loan", value: 6.43 }
      - { label: "Ghana savings rate", value: 1.0 }
      - { label: "Kenya average loan", value: 0.63 }
      - { label: "Kenya savings rate", value: 0.51 }
      - { label: "Kenya CBR", value: 0.5 }
    highlight: ["Ghana average loan", "Kenya average loan"]
  - type: line
    title: "After each Ghana cut the markup jumped, then shrank within months"
    unit: "Ghana banks' average lending rate minus the policy rate, percentage points"
    source: "Afronomics Ghana bank rates file (Bank of Ghana, Summary of Economic and Financial Data, Table 3a)"
    data:
      - { label: "Oct 2025", value: 0.72 }
      - { label: "Nov 2025", value: 3.71 }
      - { label: "Dec 2025", value: 2.45 }
      - { label: "Jan 2026", value: 5.08 }
      - { label: "Feb 2026", value: 3.67 }
      - { label: "Mar 2026", value: 3.74 }
      - { label: "Apr 2026", value: 2.33 }
      - { label: "May 2026", value: 1.83 }
      - { label: "Jun 2026", value: 1.64 }
      - { label: "Jul 2026", value: 1.8 }
      - { label: "Aug 2026", value: 1.94 }
      - { label: "Sep 2026", value: 1.78 }
      - { label: "Oct 2026", value: 1.79 }
    highlight: ["Jan 2026", "Oct 2026"]
keyNumbers:
  - value: "KES 56.20"
    label: "Of every KES 1,000 borrowed from a Kenyan bank, interest a year above the Central Bank Rate (October 2026)"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
  - value: "GHS 64.30"
    label: "Less interest a year on GHS 1,000 at Ghana's average lending rate, October 2026 against October 2025"
    source: "Afronomics Ghana bank rates file (Bank of Ghana, Summary of Economic and Financial Data, Table 3a)"
  - value: "5.62 points"
    label: "Kenya's average loan over its policy rate in October 2026; Ghana's was 1.79 points"
    source: "Afronomics Kenya savings and lending rates file (CBK commercial banks' weighted average rates)"
forYou:
  - "In Kenya, KES 56.20 of the yearly interest on every KES 1,000 of an average bank loan sits above the Central Bank Rate. That slice did not move when the rate did."
  - "Savers in both countries lost little from the cuts because they gained little from the highs: Ghana's savings rate was 5.00% when its policy rate was 21.50%."
  - "Dates to watch: Ghana's next decision on 20 January 2027; Kenya's next MPC in February 2027."
verify: []
---

Of every KES 1,000 borrowed from a Kenyan bank, the average borrower pays **KES 56.20** a year above the Central Bank Rate. In Ghana in October, the same slice of a GHS 1,000 loan was **GHS 17.90**.

That slice is the markup: what banks charge over the rate the central bank sets. In the year to October, Ghana's policy rate fell **7.50 points** and its average loan **6.43**. Kenya's rate fell **0.50 points**; its average loan fell 0.63 and still sits **5.62 points** over the policy rate. Ghana cut again on 18 November. Kenya held on 9 December.

**The Afronomics verdict: in our view, a rate decision is only half a borrower's bill: in the year to October, Ghana's average loan fell 6.43 points as its policy rate fell 7.50, while Kenya's average loan still sits 5.62 points above the Central Bank Rate, three times Ghana's markup, and that markup is the part of the bill no cut or hold reaches directly.**

## What happened

(Facts) The Bank of Ghana's Monetary Policy Committee met from 16 to 18 November 2026 and moved the policy rate "from 14 percent to 11 percent", because "prevailing market rates have evolved at levels below the current monetary policy rate". The 91-day Treasury bill had fallen to 4.6% in October. The Bank also narrowed the band around the policy rate from 4.00 points either side to 1.00. Its next meeting is on 18 to 20 January 2027.

(Facts) In the same release the Bank of Ghana said banks' average lending rate "eased to 15.8 percent from 22.2 percent" between October 2025 and October 2026. Headline inflation was 5.5% in October.

(Facts) On 9 December 2026 the Central Bank of Kenya's committee decided to "maintain the Central Bank Rate (CBR) at 8.75 percent". It said banks' average lending rate fell to 14.3% in November from 14.4% in October. Inflation was 7.6% in November and 7.3% in October. The committee meets again in February 2027.

(Facts) A year earlier, on 7 October 2025, Kenya cut the rate "to 9.25 percent from 9.50 percent". The last cut, to 8.75%, was on 10 February 2026.

## What the numbers show

| October 2025 → October 2026 | Ghana | Kenya |
| --- | --- | --- |
| Policy rate | 21.50% → 14.00% | 9.25% → 8.75% |
| Average lending rate | 22.22% → 15.79% | 15.00% → 14.37% |
| Savings rate | 5.00% → 4.00% | 3.76% → 3.25% |
| Time deposits | 10.50% → 9.72% (three-month) | 7.50% → 6.94% (all deposits) |
| **Lending rate over policy rate** | **0.72 → 1.79 points** | **5.75 → 5.62 points** |
| Share of the policy cut that reached the average loan | 85.73% | more than all of it (0.63 of 0.50) |

*Sources: Bank of Ghana, Summary of Economic and Financial Data, Table 3a (Afronomics Ghana bank rates file, read 14 December 2026); CBK weighted average rates (Afronomics Kenya rates file); CBK MPC releases of 7 October 2025 and 9 December 2026. Our arithmetic.*

(Analysis) Per 1,000 borrowed for a year at the average rate, Ghana's borrower pays GHS 157.90 now against GHS 222.20 a year earlier: **GHS 64.30** less. Kenya's pays KES 143.70 against KES 150.00: KES 6.30 less. Both sets of banks passed their cuts on. Ghana simply had a far bigger cut to pass.

(Analysis) Savers barely moved, in either direction. Ghana's savings rate was 5.00% while the policy rate was 21.50%, so there was little to cut: GHS 10 less a year on GHS 1,000. Kenya's fell from 3.76% to 3.25%: KES 5.10 less on KES 1,000. On the same KES 1,000, the October inflation rate of 7.3% is KES 73 of buying power a year, against KES 32.50 of interest. In Ghana, 5.5% inflation against 4.00% interest: GHS 55 against GHS 40.

(Analysis) The difference is the markup. Kenya's average loan costs 5.62 points more than the Central Bank Rate, near where it was a year ago (5.75). Ghana's cost 1.79 points more in October. That is KES 56.20 against GHS 17.90 on each 1,000 borrowed, every year, before the central bank has a say.

## History

(Facts) Ghana's markup is not fixed either. After the policy rate fell from 21.50% to 18.00% in November 2025, the average loan was 3.71 points over it; after the fall to 15.50% in January 2026, 5.08 points. By May it was back to 1.83, and it has stayed between 1.64 and 1.94 since, Table 3a shows.

(Analysis) So Ghana's banks took two to four months to catch each cut, then closed most of the gap. If they do it again, Ghana's November and December figures will show a markup near 4.79 points at first (the October loan rate over the new 11.00% policy rate), shrinking by the spring.

(Facts) Kenya's longer record is in our 5 December Receipt: since July 2024 the Central Bank Rate has fallen 4.25 points and the average loan 2.47, and the markup widened from 3.84 to 5.62 points.

## Our verdict

(Opinion) **In our view, a rate decision is only half a borrower's bill: in the year to October, Ghana's average loan fell 6.43 points as its policy rate fell 7.50, while Kenya's average loan still sits 5.62 points above the Central Bank Rate, three times Ghana's markup, and that markup is the part of the bill no cut or hold reaches directly.**

(Opinion) The 9 December hold made headlines. On a KES 1,000 loan, a 0.25-point cut would have been worth KES 2.50 a year. The markup is worth KES 56.20, every year, and it has no meeting date.

(Opinion) Ghana is not a model to copy wholesale. Its policy rate sat above the market for months, by the Bank's own account, and its inflation and bill rates are on a different path. But its banks' average loan has tracked the policy rate within two points for six months running. Kenya's has been more than five points over it in every month of the past year.

(Opinion) The honest reasons for a bigger Kenyan markup exist: risk, costs, fixed-rate loans, the mix of borrowers. None of them is shown in the averages, and averages are all either central bank publishes in these tables.

### What would change our mind

A Kenyan markup for December 2026 at or below 5.00 points, which would say the gap is closing without a cut; or Ghana's average loan still above 15.00% in December, which would say its banks are keeping the November cut.

### What we could not confirm

- **Whether the two lending rates measure the same thing.** Kenya's is the CBK's weighted average across banks; Ghana's is the Bank of Ghana's "average lending rate" in Table 3a. Neither table gives its full method next to the figure.
- **Ghana's deposit figure.** Table 3a gives a three-month time deposit rate; Kenya's table gives an average across all deposits. We show both and do not compare them directly.
- **Ghana's lending rate since the November cut.** October is the latest month published.
- **The Bank of Ghana's data page.** Our reader could not open it today; the figures are from our file of Table 3a read on 14 December, and the October lending rates match the Bank's November press release.

*Kwa Kiswahili: Kwa kila KES 1,000 ya mkopo wa benki nchini Kenya, mkopaji hulipa KES 56.20 kwa mwaka juu ya Kiwango cha Benki Kuu; nchini Ghana, Oktoba, kiasi hicho kilikuwa GHS 17.90.*

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

- Change, October 2025 to October 2026: Ghana policy rate 21.50 − 14.00 = 7.50 points; Ghana average lending rate 22.22 − 15.79 = 6.43; Kenya CBR 9.25 − 8.75 = 0.50; Kenya average lending rate 15.00 − 14.37 = 0.63.
- Share passed on, Ghana: 6.43 ÷ 7.50 = 85.73%, shown as 86% in the headline.
- Markup = average lending rate − policy rate. Ghana: 22.22 − 21.50 = 0.72 (October 2025); 15.79 − 14.00 = 1.79 (October 2026). Kenya: 15.00 − 9.25 = 5.75; 14.37 − 8.75 = 5.62.
- Ratio: 5.62 ÷ 1.79 = 3.14, shown as "three times".
- Per 1,000 a year = rate × 1,000 ÷ 100. Markup: Kenya 5.62 × 10 = KES 56.20; Ghana 1.79 × 10 = GHS 17.90. Loans: Ghana 22.22 × 10 = 222.20 and 15.79 × 10 = 157.90, difference GHS 64.30; Kenya 15.00 × 10 = 150.00 and 14.37 × 10 = 143.70, difference KES 6.30.
- Savers: Ghana savings 5.00 − 4.00 = 1.00 point, GHS 10 on GHS 1,000; Kenya 3.76 − 3.25 = 0.51 point, KES 5.10. Interest a year: Kenya 3.25 × 10 = KES 32.50; Ghana 4.00 × 10 = GHS 40. Inflation applied to 1,000 for a year as a simple rate: Kenya 7.3 × 10 = KES 73; Ghana 5.5 × 10 = GHS 55. This is an illustration, not a measure of any household's prices.
- Ghana's markup if the October loan rate held at the new policy rate: 15.79 − 11.00 = 4.79 points.
- A 0.25-point cut on KES 1,000 for a year: 0.25 × 10 = KES 2.50.
- Simple interest on the full balance for a year, at the average rate; real loans amortise.

### Ghana, month by month (Table 3a, % a year)

- **Oct 2025:** policy rate 21.50, average lending 22.22, markup 0.72, savings 5.00, three-month deposit 10.50.
- **Nov 2025:** policy rate 18.00, average lending 21.71, markup 3.71, savings 5.00, three-month deposit 10.50.
- **Dec 2025:** policy rate 18.00, average lending 20.45, markup 2.45, savings 5.00, three-month deposit 10.50.
- **Jan 2026:** policy rate 15.50, average lending 20.58, markup 5.08, savings 5.00, three-month deposit 10.50.
- **Feb 2026:** policy rate 15.50, average lending 19.17, markup 3.67, savings 5.00, three-month deposit 10.50.
- **Mar 2026:** policy rate 14.00, average lending 17.74, markup 3.74, savings 4.01, three-month deposit 10.50.
- **Apr 2026:** policy rate 14.00, average lending 16.33, markup 2.33, savings 4.01, three-month deposit 10.50.
- **May 2026:** policy rate 14.00, average lending 15.83, markup 1.83, savings 5.00, three-month deposit 10.50.
- **Jun 2026:** policy rate 14.00, average lending 15.64, markup 1.64, savings 5.00, three-month deposit 10.50.
- **Jul 2026:** policy rate 14.00, average lending 15.80, markup 1.80, savings 4.10, three-month deposit 9.72.
- **Aug 2026:** policy rate 14.00, average lending 15.94, markup 1.94, savings 4.10, three-month deposit 8.68.
- **Sep 2026:** policy rate 14.00, average lending 15.78, markup 1.78, savings 4.01, three-month deposit 9.72.
- **Oct 2026:** policy rate 14.00, average lending 15.79, markup 1.79, savings 4.00, three-month deposit 9.72.

*Source: Bank of Ghana, Summary of Economic and Financial Data, Table 3a, from the Afronomics Ghana bank rates file. Markup is our arithmetic.*

### Notes

- Ghana's 91-day bill fell from 10.63% to 4.62% over the same year, our file of Table 3a shows: 6.01 points. Since May 2026 Ghana's average loan has stayed between 15.64% and 15.94% while the 91-day bill moved between 4.62% and 5.85%. The Bank of Ghana's November cut was, in its own words, an alignment with market rates already below the policy rate.
- Kenya's CBK put November 2026 lending at 14.3%; our file has October at 14.37%. November's monthly table was not in our file when this was written.

### Trackers

- **Calls:** Ghana's average lending rate below 15.00% for December 2026; Kenya's markup over the CBR above 5.00 points for December 2026.
- **Earlier in The Hidden Bill:** the road levy pledged to lenders (9 December); Senegal's creditors (10 December); Ethiopia's salaries in dollars (11 December); your real inflation (12 December); the fuel subsidy you paid for (15 December).
- **Earlier on Kenyan loan rates:** the policy rate fell 4.25 points, the average loan 2.47 (5 December); the rate cap, ten years on (13 December).
