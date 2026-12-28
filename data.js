/* SG 2027: what changes for you
 * Facts checked against official Singapore government pages on 28 December 2026.
 * Every entry links to the page it was checked against.
 */
window.SG_DATA = {
  checked: "28 Dec 2026",

  audiences: [
    { id: "worker", label: "Worker" },
    { id: "employer", label: "Employer" },
    { id: "foreigner", label: "Foreigner on a pass" },
    { id: "platform", label: "Platform worker" },
    { id: "age55", label: "Age above 55" }
  ],

  groups: [
    { id: "all", label: "All" },
    { id: "now", label: "In force now" },
    { id: "jan1", label: "1 Jan 2027" },
    { id: "janlate", label: "18–25 Jan 2027" },
    { id: "later", label: "Later in 2027" }
  ],

  changes: [
    {
      id: "nric-passwords",
      order: 0,
      dateLabel: "31 Dec 2026",
      group: "now",
      status: "confirmed",
      title: "NRIC numbers can no longer be used as passwords",
      summary: "Private organisations must stop using full or partial NRIC numbers to log people in. Stricter enforcement starts on 1 Jan 2027.",
      who: "Private organisations that use NRIC numbers to check who is logging in",
      affects: ["employer"],
      keywords: "NRIC PDPC password login authentication",
      values: [
        { label: "Last day to phase out", new: "31 Dec 2026" },
        { label: "Stricter enforcement starts", new: "1 Jan 2027" }
      ],
      note: "From 1 Jan 2027, the Personal Data Protection Commission (PDPC) will step up enforcement against private organisations that still use NRIC numbers for this.",
      source: {
        name: "PDPC",
        url: "https://www.pdpc.gov.sg/media-events/organisations-to-cease-the-use-of-nric-numbers-for-authentication-by-31-december-2026"
      }
    },
    {
      id: "cpf-senior",
      order: 1,
      dateLabel: "1 Jan 2027",
      group: "jan1",
      status: "confirmed",
      title: "CPF rates rise for workers above 55 to 65",
      summary: "Employees above 55 to 60 and above 60 to 65 put more into CPF each month. Other ages do not change.",
      who: "Employees aged above 55 to 65 and their employers",
      affects: ["worker", "employer", "age55"],
      keywords: "CPF senior workers retirement",
      values: [
        { label: "Total rate, above 55 to 60", old: "34%", new: "35.5%" },
        { label: "Worker share, above 55 to 60", old: "18%", new: "19%" },
        { label: "Employer share, above 55 to 60", old: "16%", new: "16.5%" },
        { label: "Total rate, above 60 to 65", old: "25%", new: "26%" },
        { label: "Worker share, above 60 to 65", old: "12.5%", new: "13%" },
        { label: "Employer share, above 60 to 65", old: "12.5%", new: "13%" }
      ],
      note: "Applies to monthly wages above $750. The extra money goes to the Retirement Account, up to the Full Retirement Sum. Rates for PRs in their first two years do not change.",
      source: {
        name: "CPF Board",
        url: "https://www.cpf.gov.sg/employer/infohub/news/cpf-related-announcements/new-contribution-rates"
      }
    },
    {
      id: "cpf-platform",
      order: 2,
      dateLabel: "1 Jan 2027",
      group: "jan1",
      status: "confirmed",
      title: "CPF rates rise for platform workers",
      summary: "Platform workers born in 1995 or later, and those who opted in, put more into CPF. Platform operators pay more too.",
      who: "Platform workers born in 1995 or later, those who opted in, and platform operators",
      affects: ["platform", "worker"],
      keywords: "CPF platform workers",
      values: [
        { label: "Operator share, up to age 65", old: "7%", new: "10.5%" },
        { label: "Worker share, age 35 and below", old: "13%", new: "15.5%" },
        { label: "Worker share, above 50 to 60", old: "15.5%", new: "18%" },
        { label: "Worker share, above 60 to 65", old: "12.5%", new: "13%" },
        { label: "Total, age 35 and below", old: "20%", new: "26%" }
      ],
      note: "Workers born before 1995 who did not opt in see no change. Rates also change for ages above 65 to 70 and above 70.",
      source: {
        name: "CPF Board",
        url: "https://www.cpf.gov.sg/service/article/what-is-the-change-in-cpf-contribution-rates-for-platform-workers-from-january-2027"
      }
    },
    {
      id: "ep-salary",
      order: 3,
      dateLabel: "1 Jan 2027",
      group: "jan1",
      status: "confirmed",
      title: "Higher salary floor for new Employment Pass applications",
      summary: "New Employment Pass applicants need a higher fixed monthly salary from 1 Jan 2027. Older applicants need more.",
      who: "New Employment Pass applicants and the employers who hire them",
      affects: ["foreigner", "employer"],
      keywords: "EP Employment Pass COMPASS",
      values: [
        { label: "Minimum, all sectors except financial services", old: "$5,600", new: "$6,000" },
        { label: "Minimum, financial services", old: "$6,200", new: "$6,600" },
        { label: "Age 45 and above, except financial services", old: "$10,700", new: "$11,500" },
        { label: "Age 45 and above, financial services", old: "$11,800", new: "$12,700" }
      ],
      note: "The minimum rises with age from 23. For renewals, the new amounts apply to passes that expire from 1 Jan 2028.",
      source: {
        name: "MOM",
        url: "https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility"
      }
    },
    {
      id: "s-pass-salary",
      order: 4,
      dateLabel: "1 Jan 2027",
      group: "jan1",
      status: "confirmed",
      title: "Higher salary floor for new S Pass applications",
      summary: "New S Pass applicants need a higher fixed monthly salary from 1 Jan 2027. Older applicants need more.",
      who: "New S Pass applicants and the employers who hire them",
      affects: ["foreigner", "employer"],
      keywords: "S Pass",
      values: [
        { label: "Minimum, all sectors except financial services", old: "$3,300", new: "$3,600" },
        { label: "Minimum, financial services", old: "$3,800", new: "$4,000" },
        { label: "Age 45 and above, except financial services", old: "$4,800", new: "$5,100" }
      ],
      note: "The minimum rises with age from 23. In financial services, the minimum at age 45 and above stays at $5,650. For renewals, the new amounts apply to passes that expire from 1 Jan 2028.",
      source: {
        name: "MOM",
        url: "https://www.mom.gov.sg/passes-and-permits/s-pass/eligibility"
      }
    },
    {
      id: "childcare-leave",
      order: 5,
      dateLabel: "1 Jan 2027",
      group: "jan1",
      status: "confirmed",
      title: "Every childcare leave day is now reimbursed",
      summary: "The Government pays employers back for every childcare leave day taken, not just some days. The cap stays at $500 a day.",
      who: "Working parents who take childcare leave, and their employers",
      affects: ["worker", "employer"],
      keywords: "CCL ECL childcare leave",
      values: [
        { label: "Childcare leave days reimbursed by the Government", old: "Last 3 of 6 days", new: "Every day taken" }
      ],
      note: "The cap stays at $10,000 per four weeks, or $500 a day. This covers the current 6 days of childcare leave. Enhanced childcare leave of 8, 10 or 12 days becomes mandatory on 1 Jan 2028.",
      source: {
        name: "Strategy Group",
        url: "https://www.strategygroup.gov.sg/media-centre/enhanced-childcare-leave-to-be-mandated-from-2028"
      }
    },
    {
      id: "security-pwm",
      order: 6,
      dateLabel: "1 Jan 2027",
      group: "jan1",
      status: "confirmed",
      title: "Higher minimum pay for security officers",
      summary: "The minimum wage for security officers goes up under the Progressive Wage Model.",
      who: "Security officers who are Singapore Citizens or PRs, and security agencies",
      affects: ["worker", "employer"],
      keywords: "PWM security officers",
      values: [
        { label: "Security officer, outsourced (monthly basic)", old: "$3,090", new: "$3,310" },
        { label: "Security officer, in-house (monthly gross)", old: "$2,475", new: "$2,635" },
        { label: "Senior security supervisor, outsourced (monthly basic)", old: "$3,990", new: "$4,210" }
      ],
      note: "Covers full-time staff working 35 to 44 hours a week in licensed security agencies and in-house employers that hire foreign workers.",
      source: {
        name: "MOM",
        url: "https://www.mom.gov.sg/employment-practices/progressive-wage-model/security-sector"
      }
    },
    {
      id: "pwcs",
      order: 7,
      dateLabel: "1 Jan 2027",
      group: "jan1",
      status: "confirmed",
      title: "Bigger pay rise needed for wage credit support",
      summary: "Employers must raise a lower-wage worker's pay by at least $200 a month, up from $100, to get support from the Progressive Wage Credit Scheme.",
      who: "Employers who raise the pay of lower-wage staff",
      affects: ["employer"],
      keywords: "PWCS wage credit",
      values: [
        { label: "Minimum average pay rise needed", old: "$100", new: "$200" }
      ],
      note: "This applies to qualifying years 2027 and 2028. Co-funding in 2027 is 30% of the pay rise, up to a $3,000 gross monthly wage ceiling. Pay rises below $200 that qualified in 2026 and are kept up in 2027 are still co-funded.",
      source: {
        name: "IRAS",
        url: "https://www.iras.gov.sg/schemes/disbursement-schemes/progressive-wage-credit-scheme"
      }
    },
    {
      id: "wp-renewal",
      order: 8,
      dateLabel: "18 & 25 Jan 2027",
      group: "janlate",
      status: "confirmed",
      title: "Work Permit renewals move to myMOM Portal",
      summary: "Clinics send renewal medical results to MOM from 18 Jan. From 25 Jan, employers renew Work Permits on myMOM Portal.",
      who: "Employers of Work Permit holders, and Work Permit holders",
      affects: ["employer", "foreigner"],
      keywords: "WP Work Permit myMOM",
      values: [
        { label: "Renewal channel", old: "WP Online", new: "myMOM Portal" },
        { label: "From 18 Jan 2027", new: "Clinics submit renewal medical results through the ME Portal" },
        { label: "From 25 Jan 2027", new: "Employers renew Work Permits on myMOM Portal" }
      ],
      note: "Employers no longer need to update the worker's address in OFWAS first, or upload a paper medical report.",
      source: {
        name: "MOM",
        url: "https://www.mom.gov.sg/passes-and-permits/work-permit-for-foreign-worker/enhancements-to-work-permit-eservice-on-mymom-portal/from-jan-2027-renew-wp-manage-organisation-contact-details-and-view-quota"
      }
    },
    {
      id: "workplace-fairness",
      order: 9,
      dateLabel: "End-2027 (expected)",
      group: "later",
      status: "expected",
      title: "Workplace Fairness Act takes effect",
      summary: "Not yet in force. A new law against workplace discrimination. Employers must put fair grievance handling in place.",
      who: "All employers and workers",
      affects: ["worker", "employer"],
      keywords: "WFA discrimination",
      values: [
        { label: "Status today", new: "Not yet in force" },
        { label: "Target start", new: "End-2027 (expected)" }
      ],
      note: "The two Bills passed in January and November 2025. MOM says it aims for the Act to take effect in end-2027. The exact date has not been gazetted.",
      source: {
        name: "MOM",
        url: "https://www.mom.gov.sg/newsroom/press-releases/2025/workplace-fairness--dispute-resolution----bill-press-release"
      }
    }
  ],

  sources: [
    { name: "CPF Board — CPF contribution changes from 1 January 2027", url: "https://www.cpf.gov.sg/employer/infohub/news/cpf-related-announcements/new-contribution-rates" },
    { name: "CPF Board — CPF contribution rates for platform workers from January 2027", url: "https://www.cpf.gov.sg/service/article/what-is-the-change-in-cpf-contribution-rates-for-platform-workers-from-january-2027" },
    { name: "CPF Board — Ordinary Wage ceiling", url: "https://www.cpf.gov.sg/service/article/what-is-the-ordinary-wage-ow-ceiling" },
    { name: "MOM — Eligibility for Employment Pass", url: "https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility" },
    { name: "MOM — Eligibility for S Pass", url: "https://www.mom.gov.sg/passes-and-permits/s-pass/eligibility" },
    { name: "MOM — Progressive Wage Model for the security sector", url: "https://www.mom.gov.sg/employment-practices/progressive-wage-model/security-sector" },
    { name: "MOM — Work Permit eService changes from January 2027", url: "https://www.mom.gov.sg/passes-and-permits/work-permit-for-foreign-worker/enhancements-to-work-permit-eservice-on-mymom-portal/from-jan-2027-renew-wp-manage-organisation-contact-details-and-view-quota" },
    { name: "MOM — Workplace Fairness press release, 4 November 2025", url: "https://www.mom.gov.sg/newsroom/press-releases/2025/workplace-fairness--dispute-resolution----bill-press-release" },
    { name: "IRAS — Progressive Wage Credit Scheme", url: "https://www.iras.gov.sg/schemes/disbursement-schemes/progressive-wage-credit-scheme" },
    { name: "Strategy Group — Enhanced Childcare Leave, 10 December 2026", url: "https://www.strategygroup.gov.sg/media-centre/enhanced-childcare-leave-to-be-mandated-from-2028" },
    { name: "PDPC — Cease use of NRIC numbers for authentication by 31 December 2026", url: "https://www.pdpc.gov.sg/media-events/organisations-to-cease-the-use-of-nric-numbers-for-authentication-by-31-december-2026" }
  ]
};
