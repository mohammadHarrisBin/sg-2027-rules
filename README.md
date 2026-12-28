# SG 2027: what changes for you

**Live page: [https://mohammadharrisbin.github.io/sg-2027-rules/](https://mohammadharrisbin.github.io/sg-2027-rules/)**

![SG 2027: what changes for you](screenshots/banner.webp)

One small static page for the Singapore work rules that change in 2027. Every change has a date, a plain-English summary, who it affects, old and new values, a **Confirmed date** or **Expected** tag, and a link to the official source.

No backend, no build step, no API keys, no tracking, and no external requests. All data lives in `data.js`.

## What it covers

| Date | Change | Status |
| --- | --- | --- |
| 31 Dec 2026 | NRIC numbers can no longer be used as passwords. Stricter enforcement starts 1 Jan 2027. | Confirmed date |
| 1 Jan 2027 | CPF rates rise for workers above 55 to 60 (total 34% to 35.5%) and above 60 to 65 (25% to 26%). | Confirmed date |
| 1 Jan 2027 | CPF rates rise for platform workers born in 1995 or later, or who opted in. | Confirmed date |
| 1 Jan 2027 | Employment Pass salary floor for new applications: $6,000 (or $6,600 in financial services), rising with age to $11,500 (or $12,700 at 45 and above). | Confirmed date |
| 1 Jan 2027 | S Pass salary floor for new applications: $3,600 (or $4,000 in financial services), rising with age to $5,100 (non-financial services). | Confirmed date |
| 1 Jan 2027 | Every childcare leave day is reimbursed to employers, up to $500 a day. | Confirmed date |
| 1 Jan 2027 | Progressive Wages: minimum pay for security officers rises (for example $3,090 to $3,310 for outsourced security officers). | Confirmed date |
| 1 Jan 2027 | Progressive Wage Credit Scheme: the minimum average monthly pay rise needed goes from $100 to $200. | Confirmed date |
| 18 and 25 Jan 2027 | Work Permit renewals move to myMOM Portal. Clinics submit renewal medical results through the ME Portal from 18 Jan; employers renew on myMOM Portal from 25 Jan. | Confirmed date |
| End-2027 | Workplace Fairness Act. Not yet in force. MOM aims for it to take effect in end-2027. | Expected |

## Features

- **Mobile-first, one page.** Large readable type, light and dark mode, respects the system theme.
- **Filter chips.** Worker, Employer, Foreigner on a pass, Platform worker, Age above 55. Pick several at once.
- **Date strip.** In force now, 1 Jan 2027, 18–25 Jan 2027, Later in 2027, with live counts.
- **Search.** Finds words in titles, summaries, notes, values and common short names (EP, WFA, PWCS, myMOM).
- **CPF calculator.** Age band plus monthly wage shows 2026 and 2027 worker, employer and total CPF, and the dollar change. For example, $3,000 a month at age 58: total CPF goes from $1,020 to $1,065 (+$45 a month).
- **Works offline.** Plain HTML, CSS and JavaScript. System fonts, inline icons, no CDN and no network calls. Source links open on the official sites when clicked.

## Screenshots

All screenshots were taken from the running app in Chromium.

| Desktop | Mobile |
| --- | --- |
| ![Desktop view](screenshots/desktop.webp) | ![Mobile view](screenshots/mobile.webp) |

Banner (1280 × 640): [`screenshots/banner.webp`](screenshots/banner.webp)

## How the data was checked

Every entry was checked against the official page linked on its card on **28 December 2026**. The starting facts were all confirmed; nothing had to be dropped. These details were added or clarified from the official pages:

- **CPF for senior workers.** Rates apply to monthly wages above $750. The extra money goes to the Retirement Account, up to the Full Retirement Sum. Rates for PRs in their first two years do not change.
- **CPF for platform workers.** The change covers workers born in 1995 or later and those who opted in. Workers born before 1995 who did not opt in see no change. Older age bands also change.
- **Employment Pass and S Pass.** The new amounts apply to new applications from 1 Jan 2027, and to renewals of passes expiring from 1 Jan 2028. The minimum rises with age from 23. In financial services, the S Pass minimum at age 45 and above stays at $5,650.
- **Childcare leave.** From 1 Jan 2027 the Government reimburses all childcare leave days taken, up to $500 a day ($10,000 per four weeks). Enhanced leave of 8, 10 or 12 days becomes mandatory only on 1 Jan 2028, so the card says so.
- **Security Progressive Wage Model.** Figures are for full-time staff working 35 to 44 hours a week. The model covers Singapore Citizens and PRs in licensed security agencies and in-house employers that hire foreign workers.
- **Work Permit renewals.** MOM gives two dates: 18 Jan 2027 for clinics using the enhanced ME Portal, and 25 Jan 2027 for employers renewing on myMOM Portal.
- **Workplace Fairness Act.** The two Bills passed in 2025. The Act is not yet in force and the exact commencement date has not been gazetted. MOM says it aims for end-2027. It is marked **Expected** and the card says "Not yet in force".
- **NRIC numbers as passwords.** Private organisations had until 31 Dec 2026 to phase this out. PDPC steps up enforcement from 1 Jan 2027.

No number is a guess. Anything that could not be confirmed on an official page was left out.

## Sources

All pages checked on **28 December 2026**.

1. CPF Board — [CPF Contribution Changes from 1 January 2027](https://www.cpf.gov.sg/employer/infohub/news/cpf-related-announcements/new-contribution-rates)
2. CPF Board — [What is the change in CPF contribution rates for platform workers from January 2027?](https://www.cpf.gov.sg/service/article/what-is-the-change-in-cpf-contribution-rates-for-platform-workers-from-january-2027)
3. CPF Board — [What is the Ordinary Wage (OW) ceiling?](https://www.cpf.gov.sg/service/article/what-is-the-ordinary-wage-ow-ceiling) (used for the calculator's $8,000 monthly cap)
4. MOM — [Eligibility for Employment Pass](https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility)
5. MOM — [Eligibility for S Pass](https://www.mom.gov.sg/passes-and-permits/s-pass/eligibility)
6. MOM — [Progressive Wage Model for the security sector](https://www.mom.gov.sg/employment-practices/progressive-wage-model/security-sector)
7. MOM — [From January 2027: Renew Work Permits, manage your organisation's contact details, and view quota](https://www.mom.gov.sg/passes-and-permits/work-permit-for-foreign-worker/enhancements-to-work-permit-eservice-on-mymom-portal/from-jan-2027-renew-wp-manage-organisation-contact-details-and-view-quota)
8. MOM — [Workplace Fairness (Dispute Resolution) Bill press release, 4 November 2025](https://www.mom.gov.sg/newsroom/press-releases/2025/workplace-fairness--dispute-resolution----bill-press-release)
9. IRAS — [Progressive Wage Credit Scheme (PWCS)](https://www.iras.gov.sg/schemes/disbursement-schemes/progressive-wage-credit-scheme)
10. Strategy Group — [Enhanced Childcare Leave to be Mandated from 2028; Employers who are Ready Can Implement Earlier from 2027, 10 December 2026](https://www.strategygroup.gov.sg/media-centre/enhanced-childcare-leave-to-be-mandated-from-2028)
11. PDPC — [Organisations to cease the use of NRIC numbers for authentication by 31 December 2026](https://www.pdpc.gov.sg/media-events/organisations-to-cease-the-use-of-nric-numbers-for-authentication-by-31-december-2026)

## Calculator notes

The CPF calculator shows the employee and employer shares as straight percentages of monthly wage, using the CPF Board rates for 2026 and 2027. It covers Singapore Citizens and PRs from their third year, for monthly wages above $750. It caps the wage at the $8,000 Ordinary Wage ceiling. It does not round the total to the nearest dollar, and it does not cover first- or second-year PR rates, Additional Wages or other CPF schemes. Always check the CPF Board calculator for an exact figure.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 4173
# then open http://localhost:4173
```

There is nothing to install and nothing to build.

## Files

- `index.html` — the page
- `styles.css` — layout, light and dark themes
- `data.js` — every change, value, tag and source link
- `app.js` — filters, search, date strip, theme toggle and CPF calculator
- `screenshots/` — screenshots taken from the running app
- `LICENSE` — MIT Licence

To update a fact, edit `data.js` and change the "Checked" date in `index.html` and the README.

## Limits

This page is general information, not legal, employment or financial advice. Rules can change before they take effect. Check the official source before you act.

## Licence

[MIT](LICENSE)
