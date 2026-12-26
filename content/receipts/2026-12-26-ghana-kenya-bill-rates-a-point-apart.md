---
title: "Bill rates: Ghana's 9.07% and Kenya's 9.00% are a point apart, not 0.07"
date: "2026-12-26"
type: data
status: published
sector: markets
entities:
  - "One-year (364-day) Treasury bills of Ghana, Kenya, Uganda, Zambia, Tanzania and Nigeria"
  - "How African central banks quote a Treasury bill rate: discount rate, yield and price per 100"
series: how-to-read-a-bill-rate
verdict: "In our view, an African Treasury bill rate means little until you know what it is measured on: Ghana's 9.07% and Kenya's 9.00% look level, but on the money a lender actually hands over Ghana's one-year bill pays 9.98%, almost a point more; Uganda prints one bill at 12.82% and 14.70%; and Nigeria's 17.72% comes with no price and an empty true-yield box, so it is 17.72% or 21.52% depending on a word nobody printed. A price per 100 beside every rate would end the guessing."
labels:
  - Facts
  - Analysis
  - Opinion
asOf: "2026-12-24"
summary: "Ghana sold one-year bills at a 9.07% discount rate on 24 December; Kenya at 9.00% on 21 December. The first is measured on the face value, the second on the money paid. On the same footing Ghana pays 9.98%: GHS 99.76 on every GHS 1,000 paid for 364 days, against KES 89.74 in Kenya. Uganda's notice prints three rates for one bill; Nigeria's prints one, with no price. A side-by-side table on one basis, the arithmetic, and three dated calls."
desk: "Afronomics Markets Desk"
disclosure: "Afronomics and its founder have no financial interest in this matter."
sources:
  - name: "Bank of Ghana, Notice to Banks and Public No. BG/FMD/2026/64: results of tender 2039, held 24 December 2026 (read via our Probe workflow)"
    url: "https://www.bog.gov.gh/wp-content/uploads/2026/12/Auctresult2039_N.pdf"
    date: "2026-12-24"
  - name: "Central Bank of Kenya, results of Treasury bill issues 2713/091, 2687/182 and 2643/364 dated 21 December 2026 (read via our Probe workflow)"
    url: "https://centralbank.go.ke/wp-content/uploads/media/RESULTS-2713-091-2687-182-2643-364-DATED-21-12-2026.pdf"
    date: "2026-12-21"
  - name: "Bank of Uganda, press release: results of Treasury bill auction no. 1240, 16 December 2026 (read via our Probe workflow)"
    url: "https://bou.or.ug/uploads/Press_Release_Report_for_the_91_Days_182_Days_364_Days_T_Bills_Auction_16_Dec_2026_59e2c6489c.pdf"
    date: "2026-12-16"
  - name: "Bank of Zambia, Treasury bill auction results, tender 26/2026, 24 December 2026 (read via our Probe workflow)"
    url: "https://www.boz.zm/sites/default/files/2026-12/Treasury-Bills-Results-Tender-No-26-2026-24-12-2026.pdf"
    date: "2026-12-24"
  - name: "Central Bank of Nigeria, Government Securities (Nigerian Treasury bills), 364-day auction of 23 December 2026 (read via its data feed on 26 December 2026)"
    url: "https://www.cbn.gov.ng/rates/GovtSecurities.html"
    date: "2026-12-23"
  - name: "Afronomics Tanzania Treasury bill file (Bank of Tanzania auction results; auction no. 1212 of 16 December 2026)"
    url: "https://www.afronomicsfeed.com/markets/tbills/tanzania"
    date: "2026-12-16"
  - name: "Afronomics, Nigeria's savings floor: NGN 69.90 a year on NGN 1,000, while prices took NGN 139.20 (the open question on the bill's true yield)"
    url: "https://www.afronomicsfeed.com/receipts/2026-12-25-nigeria-savings-floor-behind-prices"
    date: "2026-12-25"
calls:
  - statement: "At its last tender of January 2027, Ghana's 364-day interest rate equivalent is still above Kenya's 364-day weighted average rate at Kenya's last auction of January 2027"
    measure: "Bank of Ghana 364-day weighted average interest rate (last tender of January 2027) minus CBK 364-day weighted average interest rate of accepted bids (last auction of January 2027), in percentage points"
    comparator: ">"
    threshold: 0
    unit: "percentage points"
    check_source: "Bank of Ghana tender results notices (bog.gov.gh) and Central Bank of Kenya Treasury bill results (centralbank.go.ke)"
    check_date: "2027-02-05"
  - statement: "Uganda's 364-day money-market yield at the Bank of Uganda's first auction of February 2027 is 14.00% or higher"
    measure: "Bank of Uganda 364-day money-market yield, first auction of February 2027, % a year"
    comparator: ">="
    threshold: 14
    unit: "% a year"
    check_source: "Bank of Uganda Treasury bill auction press releases (bou.or.ug)"
    check_date: "2027-02-12"
  - statement: "The Central Bank of Nigeria's data feed still shows a true yield of zero for the 364-day bill at its last auction of January 2027"
    measure: "trueYield field for the last 364-day Nigerian Treasury bill auction of January 2027 in the CBN Government Securities feed"
    comparator: "<="
    threshold: 0
    unit: "% a year"
    check_source: "Central Bank of Nigeria, Government Securities (cbn.gov.ng/rates/GovtSecurities.html)"
    check_date: "2027-02-05"
followUps:
  - { date: "2027-02-05", what: "Ghana's and Kenya's last January 364-day auctions: is Ghana still ahead on the money-paid basis? Has the CBN filled in its true-yield field?" }
  - { date: "2027-02-12", what: "Uganda's first February 364-day auction against the 14.00% call" }
tiles:
  - label: "What GHS 1,000 paid for Ghana's one-year bill earns over its 364 days"
    value: "GHS 99.76"
    note: "Discount rate 9.07%; on the money paid, 9.98%"
    source: "Bank of Ghana, Notice to Banks and Public No. BG/FMD/2026/64: results of tender 2039, held 24 December 2026 (read via our Probe workflow)"
  - label: "What KES 1,000 paid for Kenya's one-year bill earns over its 364 days"
    value: "KES 89.74"
    note: "Rate 9.00%, already measured on the money paid; price KES 91.7650 per 100"
    source: "Central Bank of Kenya, results of Treasury bill issues 2713/091, 2687/182 and 2643/364 dated 21 December 2026 (read via our Probe workflow)"
charts:
  - type: bar
    title: "On the money a lender pays, Ghana's one-year bill beats Kenya's by almost a point"
    unit: "One-year (364-day) bill rate on the money paid, % a year, latest auction to 24 December 2026 (Uganda, Zambia, Ghana, Kenya central bank results; Tanzania from our file)"
    source: "Bank of Ghana, Notice to Banks and Public No. BG/FMD/2026/64: results of tender 2039, held 24 December 2026 (read via our Probe workflow)"
    data:
      - { label: "Uganda", value: 14.7 }
      - { label: "Zambia", value: 10 }
      - { label: "Ghana", value: 9.98 }
      - { label: "Kenya", value: 9 }
      - { label: "Tanzania", value: 7.1 }
    highlight: ["Ghana"]
  - type: bar
    title: "One bill, two numbers: the face-value rate is always the lower one"
    unit: "Rates printed for the same one-year bill, % a year (Uganda: 16 December 2026; Ghana: 24 December 2026)"
    source: "Bank of Uganda, press release: results of Treasury bill auction no. 1240, 16 December 2026 (read via our Probe workflow)"
    data:
      - { label: "Uganda, on money paid", value: 14.7 }
      - { label: "Uganda, on face value", value: 12.82 }
      - { label: "Ghana, on money paid", value: 9.98 }
      - { label: "Ghana, on face value", value: 9.07 }
    highlight: ["Uganda, on face value", "Ghana, on face value"]
keyNumbers:
  - value: "9.98%"
    label: "Ghana's one-year bill on the money paid, 24 December 2026; the Bank of Ghana's face-value (discount) figure for the same bill is 9.07%"
    source: "Bank of Ghana, Notice to Banks and Public No. BG/FMD/2026/64: results of tender 2039, held 24 December 2026 (read via our Probe workflow)"
  - value: "14.70%"
    label: "Uganda's one-year bill on the money paid, 16 December 2026; the Bank of Uganda's discount rate for the same bill is 12.82%"
    source: "Bank of Uganda, press release: results of Treasury bill auction no. 1240, 16 December 2026 (read via our Probe workflow)"
  - value: "17.72%"
    label: "Nigeria's one-year 'issue' rate, 23 December 2026, printed with no price and a true yield of zero"
    source: "Central Bank of Nigeria, Government Securities (Nigerian Treasury bills), 364-day auction of 23 December 2026 (read via its data feed on 26 December 2026)"
forYou:
  - "Before comparing two bill rates, check whether each is a discount rate (measured on the face value) or a yield (measured on the money you pay). The yield is always the higher one."
  - "The price per 100 settles it: earnings over the bill's life are 100 ÷ price − 1. Kenya, Uganda, Zambia and Tanzania print the price; Ghana and Nigeria do not."
  - "Dates to watch: the last January auctions in Accra and Nairobi, and Uganda's first February auction."
verify: []
---

**GHS 1,000** paid for Ghana's one-year Treasury bill on 24 December earns **GHS 99.76** by the time it matures. **KES 1,000** paid for Kenya's on 21 December earns **KES 89.74**.

The headline rates said 9.07% and 9.00%. Seven hundredths of a point apart. The money says almost a full point.

Both central banks printed the right numbers. They just printed them on different footings, and only one of the Bank of Ghana's two figures is the one that compares with Kenya's.

**The Afronomics verdict: in our view, an African Treasury bill rate means little until you know what it is measured on: Ghana's 9.07% and Kenya's 9.00% look level, but on the money a lender actually hands over Ghana's one-year bill pays 9.98%, almost a point more; Uganda prints one bill at 12.82% and 14.70%; and Nigeria's 17.72% comes with no price and an empty true-yield box, so it is 17.72% or 21.52% depending on a word nobody printed. A price per 100 beside every rate would end the guessing.**

## What happened

(Facts) A Treasury bill pays no interest along the way. The lender pays less than the face value now and gets the full face value at maturity. The gap is the return. There are two ways to turn it into a rate: as a share of the **face value** (the discount rate) or as a share of the **money paid** (the yield). The yield is always the higher one, because the money paid is smaller than the face value.

(Facts) The Bank of Ghana's notice for tender 2039, held on 24 December 2026, prints both for the 364-day bill: a weighted average discount rate of 9.0709% and an interest rate of 9.9757%. It accepted GHS 471.76m of the GHS 731.32m bid. The notice gives no price.

(Facts) The Central Bank of Kenya's results for 21 December 2026 print one rate for the 364-day bill, a weighted average of 8.9987% on accepted bids, with a price of KES 91.7650 per KES 100. It accepted KES 6,434.24m of KES 6,436.06m bid, against KES 10,000m offered.

(Facts) The Bank of Uganda's press release for auction 1240, held on 16 December 2026, prints three rates for the 364-day bill: an annual discount rate of 12.820%, a money-market yield of 14.699% and an effective yield of 14.702%, at a cut-off price of 87.215 per 100.

(Facts) The Bank of Zambia's results for tender 26/2026, held on 24 December 2026, print a cut-off yield of 10.0000% for the 364-day bill at a price of 90.9317. Our Tanzania file shows the Bank of Tanzania's 364-day bill of 16 December at a weighted average yield of 7.0951% and a price of 93.3919.

(Facts) The Central Bank of Nigeria's data feed lists the 23 December 364-day bill at a rate of 17.72%, described as "Issue". Its true-yield field reads 0.0000. No price is given.

## What the numbers show

| One-year bill | Rate as printed | What it is measured on | Rate on the money paid | Earned on 1,000 paid, over 364 days |
| --- | --- | --- | --- | --- |
| Uganda (16 Dec) | 12.82% and 14.70% | Face value; money paid | **14.70%** | UGX 146.59 |
| Zambia (24 Dec) | 10.00% | Money paid | **10.00%** | ZMW 99.73 |
| **Ghana (24 Dec)** | **9.07% and 9.98%** | **Face value; money paid** | **9.98%** | **GHS 99.76** |
| Kenya (21 Dec) | 9.00% | Money paid | **9.00%** | KES 89.74 |
| Tanzania (16 Dec) | 7.10% | Money paid | **7.10%** | TZS 70.76 |
| Nigeria (23 Dec) | 17.72% | Not stated | 17.72% or 21.52% | NGN 176.71 or NGN 214.65 |

*Source: auction results of the Bank of Uganda, Bank of Zambia, Bank of Ghana and Central Bank of Kenya; Afronomics Tanzania file (Bank of Tanzania); Central Bank of Nigeria data feed. Before tax. Earnings: 1,000 × (100 ÷ price − 1). Ghana's and Nigeria's prices are not printed and are worked out from their rates; see the full file.*

(Analysis) Ghana's 9.07% is the face-value figure. Set it next to Kenya's 9.00%, which is measured on the money paid, and Ghana looks 0.07 points dearer. On the same footing it is 0.98 points dearer: 9.98% against 9.00%.

(Analysis) The trap gets bigger as rates rise. At Ghana's 9% the two measures are 0.90 points apart. At Uganda's 13% they are 1.88 points apart. Compare Uganda's face-value figure with Kenya's rate and the gap looks like 3.82 points; on the money paid it is 5.70.

(Analysis) Kenya, Zambia and Tanzania print one rate, measured on the money paid, with a price beside it, so a reader can check. Uganda prints all of them. Ghana prints both rates and no price, which is enough if you know which column to read.

(Analysis) Nigeria's 17.72% is the open question we left in yesterday's Receipt. If it is a discount rate on the same day count as Uganda's, the lender's yield is 21.52%, 3.80 points higher. If it is already a yield, it is 17.72%. The feed says "Issue" and leaves the true yield at zero.

## History

(Facts) The CBN feed used to fill in its true-yield field. Our Nigeria file, built from that feed, has a true yield for 1,331 of 1,804 auction rows, almost all of them before 2022. Since January 2022 it has been filled in four times: for the 182-day bill of 9 July 2025, at 18.53% against a rate of 16.20%, and for the three bills of 12 August 2026, each equal to its rate (17.59% for the 364-day bill).

(Analysis) The same feed, then, has shown a true yield equal to the rate and one 2.33 points above it. That is why we will not pick an answer for 23 December.

## Our verdict

(Opinion) **In our view, an African Treasury bill rate means little until you know what it is measured on: Ghana's 9.07% and Kenya's 9.00% look level, but on the money a lender actually hands over Ghana's one-year bill pays 9.98%, almost a point more; Uganda prints one bill at 12.82% and 14.70%; and Nigeria's 17.72% comes with no price and an empty true-yield box, so it is 17.72% or 21.52% depending on a word nobody printed. A price per 100 beside every rate would end the guessing.**

(Opinion) Nobody here is hiding anything. Each notice is correct on its own terms. The trouble starts when the numbers leave the notice and travel as one figure, in a headline, a fund factsheet or a table comparing countries. That is where a point goes missing.

(Opinion) The price is the one number that cannot be read two ways. A bill bought at 90.9317 and repaid at 100 earns 9.97% over its life, whatever the rate column is called. Four of the six central banks here already print it.

(Opinion) For a saver weighing a bill against a bank deposit, the deposit rate is quoted on the money deposited. That makes the bill's yield, not its discount rate, the fair comparison.

### What would change our mind

A published statement from the CBN that its "Issue" rate is a yield would settle Nigeria at 17.72% and drop it from the argument. A Bank of Ghana notice showing the interest rate column on a different day count from the one its two rates fit would change our Ghana price, by a few hundredths.

### What we could not confirm

- **What Nigeria's 17.72% is.** The CBN feed calls it the "Issue" rate and leaves the true yield at zero. We show both readings and choose neither.
- **Ghana's day count.** The notice does not print a price or a formula. Its two rates fit a price of GHS 90.9291 per GHS 100 when the discount is taken over a 364-day year (9.9758% against 9.9757% printed); a 365-day year does not reproduce the printed rate. We use the printed 9.9757%.
- **Tanzania's notice.** The Bank of Tanzania's auction summary opens behind a button our reader could not press today; the figures come from our Tanzania file of its results for the auction of 16 December.
- **Tax.** All rates and earnings are before withholding tax on interest, which differs by country.

*Information, not advice.*

<!-- full-file -->

## The full file (Pro)

### How we worked this out

Every published rate is copied as printed. Our arithmetic is below, all in % or currency units per 1,000 paid.

- **Earned over the bill's life on 1,000 paid:** 1,000 × (100 ÷ price − 1).
  - Uganda: 1,000 × (100 ÷ 87.215 − 1) = 146.59.
  - Zambia: 1,000 × (100 ÷ 90.9317 − 1) = 99.73.
  - Kenya: 1,000 × (100 ÷ 91.7650 − 1) = 89.74.
  - Tanzania: 1,000 × (100 ÷ 93.3919 − 1) = 70.76.
  - Ghana: price worked out as 100 − 9.0709 = 90.9291; 1,000 × (100 ÷ 90.9291 − 1) = 99.76.
- **Checks that each printed rate is what we say it is:**
  - Uganda discount: 100 − 12.820 × 364 ÷ 365 = 87.215, the printed price. Money-market yield: (100 ÷ 87.215 − 1) × 365 ÷ 364 = 14.699, as printed. Effective yield: (100 ÷ 87.215)^(365/364) − 1 = 14.702, as printed.
  - Ghana: 9.0709 ÷ (100 − 9.0709) × 100 = 9.9758, against 9.9757 printed.
  - Kenya: (100 ÷ 91.7650 − 1) × 365 ÷ 364 = 8.9987, as printed.
  - Zambia: (100 ÷ 90.9317 − 1) × 365 ÷ 364 = 10.0000, as printed.
  - Tanzania: (100 ÷ 93.3919 − 1) × 365 ÷ 364 = 7.0951, as in our file.
- **Gaps:** Ghana 9.9757 − 9.0709 = 0.90 points; Uganda 14.699 − 12.820 = 1.88. Ghana against Kenya: 9.0709 − 8.9987 = 0.07 on the face-value figure; 9.9757 − 8.9987 = 0.98 on the money paid. Uganda against Kenya: 12.820 − 8.9987 = 3.82; 14.699 − 8.9987 = 5.70.
- **Nigeria, if 17.72% is a discount rate on Uganda's day count:** price 100 − 17.72 × 364 ÷ 365 = 82.3285; yield (100 ÷ 82.3285 − 1) × 365 ÷ 364 = 21.52; 21.52 − 17.72 = 3.80 points. Earned on NGN 1,000 paid over 364 days: 1,000 × (100 ÷ 82.3285 − 1) = 214.65. If 17.72% is already a yield on a 365-day year: 1,000 × 17.72% × 364 ÷ 365 = 176.71 over 364 days (yesterday's Receipt used NGN 177.20, the figure for a full year).
- **Nigeria history:** 18.53 − 16.20 = 2.33 points (182-day bill, 9 July 2025, CBN feed via our Nigeria file). True-yield rows: 1,331 of 1,804 in the file; four since January 2022.

### The bills side by side

| Bill | Auction | Offered | Accepted | Price per 100 | Printed rate(s) |
| --- | --- | --- | --- | --- | --- |
| Uganda 364-day | 16 Dec 2026, no. 1240 | UGX 375.0bn | UGX 120.05bn | 87.215 | 12.820 discount; 14.699 money-market; 14.702 effective |
| Zambia 364-day | 24 Dec 2026, 26/2026 | ZMW 730.00m (at cost) | ZMW 2,077.91m (at cost) | 90.9317 | 10.0000 cut-off yield |
| Ghana 364-day | 24 Dec 2026, tender 2039 | Target GHS 4,186.00m (all bills) | GHS 471.76m | not printed | 9.0709 discount; 9.9757 interest |
| Kenya 364-day | 21 Dec 2026, 2643/364 | KES 10,000m | KES 6,434.24m | 91.7650 | 8.9987 weighted average of accepted bids |
| Tanzania 364-day | 16 Dec 2026, no. 1212 | TZS 269.0bn | TZS 92.0bn | 93.3919 | 7.0951 weighted average yield |
| Nigeria 364-day | 23 Dec 2026 | NGN 800bn | not used: the feed's unit for this row is unclear | not printed | 17.72 "Issue"; true yield 0.0000 |

*Source: the central banks' auction results listed in Sources; Tanzania from our file of Bank of Tanzania results.*

### Notes

- Uganda's and Zambia's "yield" and Kenya's "weighted average interest rate" all fit the same money-paid formula on a 365-day year. Ghana's interest rate fits it on a 364-day year.
- Previous chapter: Nigeria's savings floor (25 December), which left the true-yield question open.

### Trackers

- **Weekly:** the bill pages for Ghana, Kenya, Uganda, Zambia, Tanzania and Nigeria on /markets/tbills.
- **Calls:** Ghana still above Kenya on the money-paid basis at the last January auctions; Uganda's one-year yield at 14.00% or higher in early February; the CBN's true-yield field still zero at the end of January.
