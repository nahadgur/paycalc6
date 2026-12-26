// lib/silos.ts
// Single source of truth for the hub-and-spoke silo structure.
// Each silo = one hub (pillar page) + its spokes (blog articles). The hub
// links down to its spokes; each spoke links back up to its hub (see
// components/SiloHub.tsx and app/blog/[slug]/page.tsx).
import articlesData from '@/lib/articles.json'

const articles = articlesData as { slug: string; title: string; draft?: boolean }[]
const titleMap = new Map(articles.map((a) => [a.slug, a.title]))

export function spokeTitle(slug: string): string {
  return titleMap.get(slug) ?? slug
}

export interface Cta {
  href: string
  label: string
}

export interface Silo {
  key: string
  title: string
  // hubHref is the silo's hub: always a calculator. Authority concentrates here.
  hubHref: string
  // guideHref is the silo's pillar guide page, the natural parent of its blog
  // spokes. Omitted for how-paye-works (the homepage calculator is its own hub).
  guideHref?: string
  blurb: string
  spokes: string[]
  cta: Cta
}

export const SILOS: Silo[] = [
  {
    key: 'how-paye-works',
    title: 'How PAYE Works',
    hubHref: '/',
    blurb: 'The fundamentals of calculating PAYE, net salary, and working backwards from net to gross in Kenya.',
    spokes: [
      'how-to-calculate-your-paye-tax-in-kenya',
      'working-backwards-from-net-to-gross-salary-in-kenya',
    ],
    cta: { href: '/', label: 'Calculate your exact take-home' },
  },
  {
    key: 'statutory-deductions',
    title: 'Statutory Deductions',
    hubHref: '/nssf-calculator',
    guideHref: '/guides/statutory-deductions',
    blurb: 'NSSF, SHIF, and the Housing Levy: the three mandatory deductions that come out of every Kenyan payslip in 2026.',
    spokes: [
      'nssf-service-pay-kenya',
      'nssf-employer-details',
      'employer-shif-not-remitted',
      'sha-planned-treatment',
      'nssf-two-employers',
      'sha-income-change',
      'nssf-funeral-grant-kenya',
      'sha-registration-at-18',
      'nssf-benefit-payment-not-received',
      'add-sha-dependants-kenya',
      'nssf-retirement-claim-preparation',
      'nssf-invalidity-benefit-claim',
      'nssf-emigration-benefit-claim',
      'nssf-survivor-benefit-claim',
      'nssf-member-identity-mismatch',
      'voluntary-nssf-contributions-kenya',
      'update-nssf-contact-details',
      'nssf-tier-ii-contracting-out',
      'how-to-check-your-nssf-contributions',
      'how-to-check-your-sha-contributions',
      'missing-nssf-contributions-what-to-do',
      'the-complete-guide-to-nssf-contributions-in-kenya',
      'understanding-shif-deductions-in-kenya-and-what-replaced-nhif',
      'everything-you-need-to-know-about-kenyas-housing-levy',
    ],
    cta: { href: '/nssf-calculator', label: 'Calculate your NSSF deduction' },
  },
  {
    key: 'tax-savings',
    title: 'Tax Savings & Reliefs',
    hubHref: '/mortgage-relief',
    guideHref: '/guides/tax-relief',
    blurb: 'Legal ways to reduce your PAYE: insurance relief, mortgage interest relief, pension contributions, and disability exemptions.',
    spokes: [
      'pension-statement-investment-returns',
      'retirement-income-drawdown-kenya',
      'check-retirement-benefit-quotation',
      'pension-backed-mortgage-kenya',
      'mortgage-refinancing-payroll-records',
      'mortgage-deduction-after-moving-out',
      'pension-name-change-records-kenya',
      'post-retirement-medical-fund-paye',
      'verify-pension-scheme-registration-kenya',
      'pension-scheme-agm-kenya',
      'pension-complaint-kenya',
      'reconcile-mortgage-interest-certificate',
      'pension-scheme-fees-kenya',
      'pension-beneficiary-nominations-in-kenya',
      'check-workplace-pension-contributions',
      'personal-relief-in-kenya',
      'education-insurance-tax-relief-kenya',
      'claim-tax-relief-through-payroll',
      'documents-for-paye-tax-relief',
      'legal-ways-to-reduce-paye-in-kenya',
      'how-insurance-relief-works-for-kenyan-taxpayers',
      'claiming-mortgage-interest-relief-on-your-kenyan-tax-return',
      'why-kenyan-employees-should-max-out-their-pension-contributions',
      'tax-benefits-for-persons-with-disability-in-kenya',
    ],
    cta: { href: '/mortgage-relief', label: 'Calculate your mortgage relief' },
  },
  {
    key: 'salary-breakdowns',
    title: 'Salary Breakdowns',
    hubHref: '/salary-comparison',
    guideHref: '/guides/salary-breakdowns',
    blurb: 'Exactly what common Kenyan salaries look like after PAYE, NSSF, SHIF, and the Housing Levy, from KES 50,000 to KES 200,000 and beyond.',
    spokes: [
      'teacher-salary-after-deductions-kenya',
      'police-officer-payslip-kenya',
      'security-guard-salary-kenya',
      'compare-benefits-training-bond-kenya',
      'salary-loan-buyout-kenya',
      'kenya-salary-purchasing-power-report',
      'double-salary-take-home-kenya',
      '80000-vs-100000-job-kenya',
      'loan-due-date-payslip-kenya',
      'kenya-100000-shopping-basket-since-2020',
      'what-200000-salary-buys-nairobi',
      'verify-job-offer-kenya',
      'graduate-first-payslip-kenya',
      'final-payslip-checklist-kenya',
      'safe-loan-repayments-salary-kenya',
      'bank-employee-take-home-pay-kenya',
      'salary-two-bedroom-westlands',
      'kitengela-nairobi-moving-savings',
      'thika-nairobi-commute-break-even',
      'salary-family-four-mombasa',
      'salary-100000-always-broke',
      'family-budget-50000-salary-kenya',
      'salary-needed-kilimani',
      'nairobi-kisumu-same-salary',
      'run-car-60000-salary-kenya',
      'junior-software-developer-take-home-kenya',
      'newly-qualified-doctor-take-home-kenya',
      'ngo-employee-take-home-pay-kenya',
      'live-alone-nairobi-40000-salary',
      'hotel-employee-take-home-pay-kenya',
      'verify-employer-paye-payment-kenya',
      'kenyan-nurse-take-home-pay',
      'kenyan-accountant-pay-after-tax',
      'civil-engineer-take-home-pay-kenya',
      'inflation-real-value-salary-kenya',

      'equal-pay-work-equal-value-kenya',
      'salary-reduction-without-agreement-kenya',
      'housekeeper-on-80000-salary-kenya',
      'university-lecturer-payslip-example-kenya',
      'loan-repayments-almost-no-salary-kenya',
      'five-employees-payroll-cost-kenya',

      'lower-paying-job-nakuru-budget',
      'county-government-payslip-checks',
      'salary-five-million-home-kenya',
      'borrow-one-million-salary-kenya',
      'commission-doubles-take-home-pay-kenya',

      'questions-hr-employment-package-kenya',
      'contract-payslip-different-salaries-kenya',
      'guaranteeing-sacco-loan-take-home-pay-kenya',
      'salary-advance-cost-kenya',
      'mortgage-while-repaying-helb-kenya',
      'salary-stop-payday-to-payday-kenya',
      'negotiate-gross-or-net-salary-kenya',
      'company-car-salary-negotiation-value-kenya',
      'salary-deduction-lateness-kenya',
      'repeated-salary-advance-borrowing-kenya',
      'first-salary-disappointment-kenya',
      'changing-jobs-required-pay-increase-kenya',
      'damaged-equipment-salary-deduction-kenya',
      'annual-working-from-home-savings-kenya',
      'salary-loan-after-job-loss-kenya',
      'employer-pays-late-month-budget-kenya',
      'higher-salary-without-medical-cover-kenya',
      'net-pay-down-gross-unchanged-kenya',
      'afford-30000-rent-kenya',
      'increase-sacco-saving-after-raise-kenya',
      'salary-saving-percentage-kenya',
      'couple-combined-salary-100000-kenya',
      'free-work-lunch-lower-salary-kenya',
      'job-offer-us-dollars-kenya',
      'salary-two-children-private-school-kenya',
      'salary-rising-lifestyle-not-improving-kenya',
      'commission-job-versus-guaranteed-salary-kenya',
      'salary-before-first-car-kenya',
      'salary-check-off-loan-checklist-kenya',
      'saving-10000-monthly-kenya',
      'permanent-job-twelve-month-contract-kenya',
      'salary-before-moving-out-kenya',
      'bank-loan-offer-personal-budget-kenya',
      'family-support-salary-budget-kenya',
      'extra-week-annual-leave-value-kenya',
      'salary-commuting-costs-kenya',
      'emergency-fund-kenya-employees',
      'rent-increase-5000-budget-kenya',
      'lower-salary-fully-remote-job-kenya',
      'can-my-salary-support-another-commitment-kenya',
      'payroll-rounding-differences-kenya',
      'missing-p9-form-kenya',
      'salary-sacrifice-proposal-kenya',
      'salary-review-letter-payroll-checks',
      'check-p9-against-payslips',
      'how-much-of-a-pay-rise-do-you-keep',
      'salary-vs-benefits-comparing-job-offers',
      'how-to-compare-two-salary-offers',
      'gross-vs-net-salary-in-kenya',
      'how-to-read-your-kenyan-payslip',
      'taxable-pay-vs-gross-pay-in-kenya',
      'what-a-kes-50000-salary-actually-looks-like-after-tax-in-kenya',
      'take-home-pay-on-a-kes-100000-salary-in-kenya',
      'how-much-tax-do-you-pay-on-kes-150000-in-kenya',
      'the-real-cost-of-earning-kes-200000-in-kenya',
      'what-salary-do-you-need-to-live-comfortably-in-nairobi',
    ],
    cta: { href: '/salary-comparison', label: 'Compare salaries side by side' },
  },
  {
    key: 'employment-situations',
    title: 'Employment Situations',
    hubHref: '/bonus-calculator',
    guideHref: '/guides/employment-situations',
    blurb: 'How PAYE behaves in real working life: bonuses, freelancing, HELB, changing jobs, employer errors, second jobs and terminal dues.',
    spokes: [
      'salary-structure-changed-kenya',
      'salary-part-paid-mpesa-kenya',
      'keep-payslips-every-job-kenya',
      'annual-bonus-clear-loans-kenya',
      'dispute-unauthorised-payroll-deduction-kenya',
      'three-months-no-payslip-kenya',
      'paid-cash-without-payslip-kenya',
      'payroll-after-suspension-kenya',
      'retention-bonus-agreement-kenya',
      'cash-shortage-salary-deduction-kenya',
      'per-diem-paye-kenya',
      'expense-claim-reconciliation-kenya',
      'employer-closed-unpaid-wages-kenya',
      'piece-rate-wages-paye-kenya',
      'casual-employment-paye-kenya',
      'salary-attachment-orders-kenya',
      'union-dues-payroll-deductions-kenya',
      'staff-welfare-payroll-deductions',
      'helb-overpayment-refund',
      'secondment-payroll-checks-kenya',
      'returning-to-kenya-payroll-checks',
      'unpaid-leave-and-paye-kenya',
      'pre-adoption-leave-pay-kenya',
      'paternity-leave-pay-kenya',
      'sick-pay-and-paye-kenya',
      'maternity-pay-and-paye-kenya',
      'payroll-loan-balance-before-leaving',
      'payroll-bank-details-failed-payments',
      'check-certificate-of-service-kenya',
      'mileage-reimbursements-paye-kenya',
      'employer-medical-cover-payslip',
      'salary-advances-and-paye-in-kenya',
      'pension-transfers-when-changing-jobs',
      'paye-on-commission-in-kenya',
      'paye-on-a-partial-month-of-salary',
      'helb-deductions-not-remitted',
      'can-your-employer-deduct-your-salary',
      'is-notice-pay-taxable-in-kenya',
      'is-unused-leave-pay-taxable-in-kenya',
      'redundancy-pay-and-tax-in-kenya',
      'is-overtime-taxable-in-kenya',
      'are-salary-allowances-taxable-in-kenya',
      'salary-arrears-and-paye-in-kenya',
      'how-kenyan-employers-tax-your-bonus-and-13th-month-pay',
      'freelancing-vs-employment-in-kenya-and-which-pays-less-tax',
      'how-helb-loan-repayments-are-deducted-from-kenyan-salaries',
      'what-happens-to-your-paye-when-you-change-jobs-in-kenya',
      'what-to-do-if-your-kenyan-employer-is-deducting-wrong-paye',
      'how-terminal-dues-are-taxed-when-you-leave-a-job-in-kenya',
      'how-a-second-job-is-taxed-in-kenya',
    ],
    cta: { href: '/bonus-calculator', label: 'Calculate tax on your bonus' },
  },
  {
    key: 'for-employers',
    title: 'For Employers',
    hubHref: '/employer-cost-calculator',
    guideHref: '/guides/employer-guide',
    blurb: 'Payroll obligations for Kenyan employers: the true cost of hiring, NSSF and Housing Levy duties, iTax filing, and benefits in kind.',
    spokes: [
      'changing-payday-kenya',
      'rehire-payroll-kenya',
      'payroll-business-transfer-kenya',
      'payroll-after-employee-death-kenya',
      'duplicate-employee-payroll-records',
      'apprentice-payroll-records-kenya',
      'request-payroll-data-kenya',
      'employer-paid-school-fees-paye',
      'payslip-privacy-secure-delivery',
      'employer-paid-phone-bills-paye',
      'employer-housing-benefit-valuation',
      'employer-paid-club-subscriptions-paye',
      'payroll-contingency-plan-kenya',
      'payroll-handover-checklist-kenya',
      'payroll-year-end-reconciliation-kenya',
      'staff-loan-fringe-benefit-tax-kenya',
      'nita-training-levy-kenya',
      'payroll-approval-checklist-kenya',
      'payroll-cut-off-dates-kenya',
      'changing-payroll-systems-kenya',
      'payroll-name-kra-pin-mismatch',
      'employee-share-options-payroll-checks',
      'staff-meals-and-paye-kenya',
      'company-car-private-use-payroll-checks',
      'salary-overpayments-payroll-reconciliation',
      'how-to-correct-a-paye-return-on-itax',
      'nil-paye-returns-in-kenya',
      'employee-exit-payroll-checklist-kenya',
      'how-to-set-up-payroll-in-kenya',
      'new-employee-payroll-checklist-kenya',
      'payroll-records-kenyan-employers-need',
      'the-true-cost-of-hiring-an-employee-in-kenya',
      'filing-paye-returns-on-itax-in-kenya-without-getting-penalised',
      'taxable-benefits-in-kind-that-kenyan-employers-must-declare',
    ],
    cta: { href: '/employer-cost-calculator', label: 'Work out the true cost to employ' },
  },
  {
    key: 'news-updates',
    title: 'News & Updates',
    hubHref: '/tax-calendar',
    guideHref: '/guides/statutory-changes',
    blurb: 'The latest changes to Kenyan payroll: the Finance Bill, KRA deadlines, and the new NSSF rates.',
    spokes: [
      'what-the-kenya-finance-bill-2025-means-for-your-salary',
      'key-kra-tax-deadlines-every-kenyan-should-know',
    ],
    cta: { href: '/tax-calendar', label: 'See the KRA tax calendar' },
  },
]

const spokeToSilo = new Map<string, Silo>()
for (const s of SILOS) for (const sp of s.spokes) spokeToSilo.set(sp, s)

export function siloForSpoke(slug: string): Silo | undefined {
  return spokeToSilo.get(slug)
}
export function siloByKey(key: string): Silo | undefined {
  return SILOS.find((s) => s.key === key)
}

// Per-article CTA overrides: where an individual post matches a specific
// tool more tightly than its silo default. Takes precedence over the silo cta.
const CTA_OVERRIDES: Record<string, Cta> = {
  'teacher-salary-after-deductions-kenya': { href: '/', label: 'Check your take-home pay' },
  'police-officer-payslip-kenya': { href: '/', label: 'Check your take-home pay' },
  'security-guard-salary-kenya': { href: '/', label: 'Check your take-home pay' },
  'education-insurance-tax-relief-kenya': { href: '/', label: 'Check your take-home pay' },
  'staff-loan-fringe-benefit-tax-kenya': { href: '/employer-cost-calculator', label: 'Calculate employer costs' },
  'compare-benefits-training-bond-kenya': { href: '/salary-comparison', label: 'Compare salaries' },
  'dispute-unauthorised-payroll-deduction-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'three-months-no-payslip-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'salary-loan-buyout-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'kenya-salary-purchasing-power-report': { href: '/raise-calculator', label: 'Calculate your net pay rise' },
  'double-salary-take-home-kenya': { href: '/raise-calculator', label: 'Calculate your net pay rise' },
  '80000-vs-100000-job-kenya': { href: '/salary-comparison', label: 'Compare salaries' },
  'employer-shif-not-remitted': { href: '/', label: 'Check salary deductions' },
  'loan-due-date-payslip-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'kenya-100000-shopping-basket-since-2020': { href: '/', label: 'Calculate your take-home pay' },
  'what-200000-salary-buys-nairobi': { href: '/', label: 'Calculate your take-home pay' },
  'verify-job-offer-kenya': { href: '/salary-comparison', label: 'Compare salaries' },
  'graduate-first-payslip-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'final-payslip-checklist-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'safe-loan-repayments-salary-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'bank-employee-take-home-pay-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'salary-two-bedroom-westlands': { href: '/net-gross-calculator', label: 'Calculate your gross salary target' },
  'kitengela-nairobi-moving-savings': { href: '/', label: 'Calculate your take-home pay' },
  'thika-nairobi-commute-break-even': { href: '/', label: 'Calculate your take-home pay' },
  'salary-family-four-mombasa': { href: '/net-gross-calculator', label: 'Calculate your gross salary target' },
  'salary-100000-always-broke': { href: '/', label: 'Open salary calculator' },
  'family-budget-50000-salary-kenya': { href: '/', label: 'Open salary calculator' },
  'salary-needed-kilimani': { href: '/net-gross-calculator', label: 'Open salary calculator' },
  'nairobi-kisumu-same-salary': { href: '/', label: 'Open salary calculator' },
  'run-car-60000-salary-kenya': { href: '/', label: 'Open salary calculator' },

  'junior-software-developer-take-home-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'newly-qualified-doctor-take-home-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'ngo-employee-take-home-pay-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'live-alone-nairobi-40000-salary': { href: '/', label: 'Calculate your take-home pay' },
  'hotel-employee-take-home-pay-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'verify-employer-paye-payment-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'kenyan-nurse-take-home-pay': { href: '/', label: 'Calculate your take-home pay' },
  'kenyan-accountant-pay-after-tax': { href: '/', label: 'Calculate your take-home pay' },
  'civil-engineer-take-home-pay-kenya': { href: '/', label: 'Calculate your take-home pay' },
  'inflation-real-value-salary-kenya': { href: '/raise-calculator', label: 'Calculate your net pay rise' },

  'nssf-service-pay-kenya': { href: '/nssf-calculator', label: 'Check NSSF contributions' },
  'cash-shortage-salary-deduction-kenya': { href: '/', label: 'Check your take-home pay' },
  'equal-pay-work-equal-value-kenya': { href: '/salary-comparison', label: 'Compare salaries' },
  'per-diem-paye-kenya': { href: '/', label: 'Calculate your PAYE' },
  'nita-training-levy-kenya': { href: '/employer-cost-calculator', label: 'Calculate employer costs' },
  'salary-reduction-without-agreement-kenya': { href: '/', label: 'Check your take-home pay' },
  'housekeeper-on-80000-salary-kenya': { href: '/employer-cost-calculator', label: 'Calculate employer cost' },
  'university-lecturer-payslip-example-kenya': { href: '/', label: 'Check your take-home pay' },
  'loan-repayments-almost-no-salary-kenya': { href: '/', label: 'Check your take-home pay' },
  'five-employees-payroll-cost-kenya': { href: '/employer-cost-calculator', label: 'Calculate employer cost' },

  'lower-paying-job-nakuru-budget': { href: '/salary-comparison', label: 'Open calculator' },
  'county-government-payslip-checks': { href: '/', label: 'Open calculator' },
  'salary-five-million-home-kenya': { href: '/mortgage-relief', label: 'Open calculator' },
  'borrow-one-million-salary-kenya': { href: '/', label: 'Open calculator' },
  'commission-doubles-take-home-pay-kenya': { href: '/', label: 'Open calculator' },

  'questions-hr-employment-package-kenya': { href: '/salary-comparison', label: 'Open calculator' },
  'contract-payslip-different-salaries-kenya': { href: '/', label: 'Open calculator' },
  'guaranteeing-sacco-loan-take-home-pay-kenya': { href: '/', label: 'Open calculator' },
  'salary-advance-cost-kenya': { href: '/', label: 'Open calculator' },
  'mortgage-while-repaying-helb-kenya': { href: '/mortgage-relief', label: 'Open calculator' },
  'salary-stop-payday-to-payday-kenya': { href: '/net-gross-calculator', label: 'Check your salary' },
  'negotiate-gross-or-net-salary-kenya': { href: '/net-gross-calculator', label: 'Check your salary' },
  'company-car-salary-negotiation-value-kenya': { href: '/salary-comparison', label: 'Check your salary' },
  'salary-deduction-lateness-kenya': { href: '/', label: 'Check your salary' },
  'repeated-salary-advance-borrowing-kenya': { href: '/', label: 'Check your salary' },

  'first-salary-disappointment-kenya': { href: '/', label: 'Calculate your take-home' },
  'changing-jobs-required-pay-increase-kenya': { href: '/salary-comparison', label: 'Compare salaries' },
  'damaged-equipment-salary-deduction-kenya': { href: '/', label: 'Calculate your take-home' },
  'annual-working-from-home-savings-kenya': { href: '/salary-comparison', label: 'Compare salaries' },
  'salary-loan-after-job-loss-kenya': { href: '/', label: 'Calculate your take-home' },

  'employer-pays-late-month-budget-kenya': { href: '/', label: 'Calculate your take-home' },
  'higher-salary-without-medical-cover-kenya': { href: '/salary-comparison', label: 'Compare salaries' },
  'net-pay-down-gross-unchanged-kenya': { href: '/', label: 'Calculate your take-home' },
  'afford-30000-rent-kenya': { href: '/net-gross-calculator', label: 'Work back to gross pay' },
  'increase-sacco-saving-after-raise-kenya': { href: '/raise-calculator', label: 'Calculate your pay rise' },
  'salary-saving-percentage-kenya': { href: '/', label: 'Check your salary calculation' },
  'couple-combined-salary-100000-kenya': { href: '/', label: 'Check your salary calculation' },
  'free-work-lunch-lower-salary-kenya': { href: '/salary-comparison', label: 'Check your salary calculation' },
  'job-offer-us-dollars-kenya': { href: '/salary-comparison', label: 'Check your salary calculation' },
  'salary-two-children-private-school-kenya': { href: '/net-gross-calculator', label: 'Check your salary calculation' },

  'salary-check-off-loan-checklist-kenya': { href: '/', label: 'Check your salary calculation' },
  'salary-before-first-car-kenya': { href: '/net-gross-calculator', label: 'Check your salary calculation' },
  'salary-structure-changed-kenya': { href: '/', label: 'Check your salary calculation' },
  'commission-job-versus-guaranteed-salary-kenya': { href: '/salary-comparison', label: 'Check your salary calculation' },
  'salary-rising-lifestyle-not-improving-kenya': { href: '/raise-calculator', label: 'Check your salary calculation' },
  'bank-loan-offer-personal-budget-kenya': { href: '/', label: 'Check your salary calculation' },
  'salary-before-moving-out-kenya': { href: '/net-gross-calculator', label: 'Check your salary calculation' },
  'salary-part-paid-mpesa-kenya': { href: '/', label: 'Check your salary calculation' },
  'permanent-job-twelve-month-contract-kenya': { href: '/salary-comparison', label: 'Check your salary calculation' },
  'saving-10000-monthly-kenya': { href: '/', label: 'Check your salary calculation' },
  'family-support-salary-budget-kenya': { href: '/', label: 'Check your take-home pay' },
  'extra-week-annual-leave-value-kenya': { href: '/salary-comparison', label: 'Compare the salary offers' },
  'keep-payslips-every-job-kenya': { href: '/', label: 'Check your take-home pay' },
  'salary-commuting-costs-kenya': { href: '/', label: 'Check your take-home pay' },
  'annual-bonus-clear-loans-kenya': { href: '/bonus-calculator', label: 'Estimate the PAYE effect of your bonus' },
  'emergency-fund-kenya-employees': { href: '/', label: 'Check your take-home pay' },
  'rent-increase-5000-budget-kenya': { href: '/net-gross-calculator', label: 'Find the gross salary you need' },
  'paid-cash-without-payslip-kenya': { href: '/', label: 'Check your take-home pay' },
  'can-my-salary-support-another-commitment-kenya': { href: '/', label: 'Check your take-home pay' },
  'sha-planned-treatment': { href: '/', label: 'Check salary deductions' },
  'sha-income-change': { href: '/', label: 'Check your salary deductions' },
  'sha-registration-at-18': { href: '/', label: 'Check your salary deductions' },
  'add-sha-dependants-kenya': { href: '/', label: 'Check your salary deductions' },
  'payroll-after-suspension-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'expense-claim-reconciliation-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'employer-closed-unpaid-wages-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'piece-rate-wages-paye-kenya': { href: '/', label: 'Check your PAYE calculation' },

  'request-payroll-data-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'casual-employment-paye-kenya': { href: '/', label: 'Check your PAYE calculation' },

  'employer-paid-school-fees-paye': { href: '/', label: 'Check your PAYE calculation' },
  'payslip-privacy-secure-delivery': { href: '/', label: 'Check your PAYE calculation' },
  'salary-attachment-orders-kenya': { href: '/', label: 'Check your PAYE calculation' },

  'union-dues-payroll-deductions-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'pension-statement-investment-returns': { href: '/', label: 'Check your PAYE calculation' },
  'employer-paid-phone-bills-paye': { href: '/', label: 'Check your PAYE calculation' },
  'staff-welfare-payroll-deductions': { href: '/', label: 'Check your PAYE calculation' },
  'retirement-income-drawdown-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'employer-housing-benefit-valuation': { href: '/', label: 'Check your PAYE calculation' },
  'employer-paid-club-subscriptions-paye': { href: '/', label: 'Check your PAYE calculation' },
  'check-retirement-benefit-quotation': { href: '/', label: 'Check your PAYE calculation' },
  'helb-overpayment-refund': { href: '/', label: 'Check your PAYE calculation' },
  'secondment-payroll-checks-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'mortgage-deduction-after-moving-out': { href: '/mortgage-relief', label: 'Check your calculation' },
  'pension-name-change-records-kenya': { href: '/', label: 'Check your calculation' },
  'payroll-rounding-differences-kenya': { href: '/', label: 'Check your calculation' },
  'post-retirement-medical-fund-paye': { href: '/', label: 'Check your PAYE calculation' },
  'verify-pension-scheme-registration-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'pension-scheme-agm-kenya': { href: '/', label: 'Check your payroll calculation' },
  'returning-to-kenya-payroll-checks': { href: '/', label: 'Check your payroll calculation' },
  'pension-complaint-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'unpaid-leave-and-paye-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'pre-adoption-leave-pay-kenya': { href: '/', label: 'Estimate your take-home pay' },
  'missing-p9-form-kenya': { href: '/', label: 'Check your PAYE calculation' },
  'paternity-leave-pay-kenya': { href: '/', label: 'Estimate your take-home pay' },
  'sick-pay-and-paye-kenya': { href: '/', label: 'Estimate your take-home pay' },
  'maternity-pay-and-paye-kenya': { href: '/', label: 'Estimate your take-home pay' },
  'payroll-loan-balance-before-leaving': { href: '/', label: 'Check your salary calculation' },
  'salary-sacrifice-proposal-kenya': { href: '/salary-comparison', label: 'Compare cash salaries' },
  'payroll-name-kra-pin-mismatch': { href: '/', label: 'Check your PAYE calculation' },

  'payroll-bank-details-failed-payments': { href: '/', label: 'Check your salary calculation' },
  'check-certificate-of-service-kenya': { href: '/', label: 'Check your salary calculation' },
  'salary-review-letter-payroll-checks': { href: '/raise-calculator', label: 'Check your salary calculation' },
  'mileage-reimbursements-paye-kenya': { href: '/', label: 'Check your take-home pay' },
  'employee-share-options-payroll-checks': { href: '/', label: 'Check your take-home pay' },
  'reconcile-mortgage-interest-certificate': { href: '/mortgage-relief', label: 'Check mortgage relief' },

  'employer-medical-cover-payslip': { href: '/', label: 'Check your take-home pay' },
  'salary-advances-and-paye-in-kenya': { href: '/', label: 'Check your payroll calculation' },
  'staff-meals-and-paye-kenya': { href: '/', label: 'Check your take-home pay' },
  'company-car-private-use-payroll-checks': { href: '/', label: 'Check your payroll calculation' },
  'pension-scheme-fees-kenya': { href: '/', label: 'Check your take-home pay' },
  'pension-beneficiary-nominations-in-kenya': { href: '/', label: 'Check your payroll calculation' },

  'pension-transfers-when-changing-jobs': { href: '/', label: 'Check your payroll calculation' },
  'check-workplace-pension-contributions': { href: '/', label: 'Check your payroll calculation' },
  'paye-on-commission-in-kenya': { href: '/', label: 'Check your payroll calculation' },
  'salary-overpayments-payroll-reconciliation': { href: '/', label: 'Check your PAYE calculation' },
  'check-p9-against-payslips': { href: '/', label: 'Check your PAYE calculation' },
  'paye-on-a-partial-month-of-salary': { href: '/', label: 'Check your PAYE calculation' },
  'can-your-employer-deduct-your-salary': { href: '/', label: 'Check your salary deductions' },
  'helb-deductions-not-remitted': { href: '/', label: 'Check your salary deductions' },
  'how-much-of-a-pay-rise-do-you-keep': { href: '/raise-calculator', label: 'Calculate your net pay rise' },
  'is-notice-pay-taxable-in-kenya': { href: '/', label: 'Understand your PAYE' },
  'is-unused-leave-pay-taxable-in-kenya': { href: '/', label: 'Understand your PAYE' },
  'redundancy-pay-and-tax-in-kenya': { href: '/', label: 'Understand your PAYE' },

  'is-overtime-taxable-in-kenya': { href: '/', label: 'Estimate your PAYE' },
  'are-salary-allowances-taxable-in-kenya': { href: '/', label: 'Estimate your PAYE' },
  'salary-arrears-and-paye-in-kenya': { href: '/', label: 'Estimate your PAYE' },

  'personal-relief-in-kenya': { href: '/', label: 'Estimate your PAYE' },
  'claim-tax-relief-through-payroll': { href: '/', label: 'Estimate your PAYE' },
  'documents-for-paye-tax-relief': { href: '/', label: 'Estimate your PAYE' },

  'how-to-check-your-sha-contributions':
    { href: '/', label: 'Calculate your salary deductions' },
  'understanding-shif-deductions-in-kenya-and-what-replaced-nhif':
    { href: '/', label: 'Calculate your salary deductions' },
  'everything-you-need-to-know-about-kenyas-housing-levy':
    { href: '/', label: 'Calculate your salary deductions' },
  'working-backwards-from-net-to-gross-salary-in-kenya':
    { href: '/net-gross-calculator', label: 'Convert net to gross' },
  'the-complete-guide-to-nssf-contributions-in-kenya':
    { href: '/nssf-calculator', label: 'Calculate your NSSF' },
  'claiming-mortgage-interest-relief-on-your-kenyan-tax-return':
    { href: '/mortgage-relief', label: 'Calculate your mortgage relief' },
  'what-a-kes-50000-salary-actually-looks-like-after-tax-in-kenya':
    { href: '/salary/50000', label: 'See the KES 50k breakdown' },
  'take-home-pay-on-a-kes-100000-salary-in-kenya':
    { href: '/salary/100000', label: 'See the KES 100k breakdown' },
  'how-much-tax-do-you-pay-on-kes-150000-in-kenya':
    { href: '/salary/150000', label: 'See the KES 150k breakdown' },
  'the-real-cost-of-earning-kes-200000-in-kenya':
    { href: '/salary/200000', label: 'See the KES 200k breakdown' },
  'how-kenyan-employers-tax-your-bonus-and-13th-month-pay':
    { href: '/bonus-calculator', label: 'Calculate tax on your bonus' },
  'key-kra-tax-deadlines-every-kenyan-should-know':
    { href: '/tax-calendar', label: 'See the tax calendar' },
  'how-the-new-nssf-rates-affect-kenyan-workers':
    { href: '/nssf-calculator', label: 'Calculate the new NSSF' },
  'filing-paye-returns-on-itax-in-kenya-without-getting-penalised':
    { href: '/p9-generator', label: 'Generate your P9' },
  'how-a-second-job-is-taxed-in-kenya':
    { href: '/', label: 'Open the PAYE calculator' },
}

const DEFAULT_CTA: Cta = { href: '/', label: 'Open calculator' }

// Resolve the best CTA for a blog post: per-article override, then silo
// default, then the main calculator as a fallback.
export function ctaForSpoke(slug: string): Cta {
  return CTA_OVERRIDES[slug] ?? siloForSpoke(slug)?.cta ?? DEFAULT_CTA
}

const CALCULATOR_TITLES: Record<string, string> = {
  '/': 'PAYE Calculator',
  '/nssf-calculator': 'NSSF Calculator',
  '/mortgage-relief': 'Mortgage Relief Calculator',
  '/salary-comparison': 'Salary Comparison Calculator',
  '/bonus-calculator': 'Bonus Tax Calculator',
  '/employer-cost-calculator': 'Employer Cost Calculator',
  '/net-gross-calculator': 'Net to Gross Calculator',
  '/raise-calculator': 'Pay Rise Calculator',
  '/p9-generator': 'P9 Generator',
  '/tax-calendar': 'Tax Calendar',
}

// Calculators are the primary hubs. The same destination powers the article
// breadcrumb, CTA and reciprocal article list on its calculator page.
export function calculatorHubForSpoke(slug: string): Cta {
  const cta = ctaForSpoke(slug)
  const salary = cta.href.match(/^\/salary\/(\d+)$/)
  const label = salary
    ? `KES ${Number(salary[1]).toLocaleString('en-KE')} Salary Breakdown`
    : CALCULATOR_TITLES[cta.href] ?? 'PAYE Calculator'
  return { href: cta.href, label }
}

export function spokesForCalculator(href: string): string[] {
  return articles
    .filter(article => !article.draft && calculatorHubForSpoke(article.slug).href === href)
    .map(article => article.slug)
}

// Heading + note for the in-article CTA card, matched to the destination
// calculator so the card text is no longer hardcoded to the homepage.
export interface CtaCard {
  title: string
  note: string
  // Short button trigger, deliberately decoupled from the title so the card
  // heading and the button do not echo each other.
  action: string
}

const CTA_CARDS: Record<string, CtaCard> = {
  '/': { title: 'Your exact take-home', note: '2026 KRA rates, instant', action: 'Open calculator' },
  '/nssf-calculator': { title: 'Your NSSF deduction', note: 'Tier I + II, 2026 rates', action: 'Open calculator' },
  '/mortgage-relief': { title: 'Your mortgage relief', note: 'Qualifying interest; saving depends on tax band', action: 'Open calculator' },
  '/salary-comparison': { title: 'Compare two salaries', note: 'Side by side, 2026 rates', action: 'Open comparison' },
  '/bonus-calculator': { title: 'Tax on your bonus', note: '13th-month + bonus, instant', action: 'Open calculator' },
  '/employer-cost-calculator': { title: 'True cost to employ', note: 'Gross plus employer NSSF and levy', action: 'Open calculator' },
  '/tax-calendar': { title: 'KRA tax calendar', note: '2026 filing deadlines', action: 'View calendar' },
  '/net-gross-calculator': { title: 'Net to gross', note: 'Work back to gross pay', action: 'Open calculator' },
  '/raise-calculator': { title: 'Your pay rise after deductions', note: 'Compare current and proposed take-home pay', action: 'Compare pay rise' },
  '/p9-generator': { title: 'Generate your P9', note: 'Year-end tax certificate', action: 'Open generator' },
}

export function ctaCard(href: string): CtaCard {
  const salary = href.match(/^\/salary\/(\d+)$/)
  if (salary) {
    const amount = Number(salary[1]).toLocaleString('en-KE')
    return { title: `KES ${amount} take-home`, note: 'Full 2026 breakdown', action: 'See breakdown' }
  }
  return CTA_CARDS[href] ?? { title: 'Your exact take-home', note: '2026 KRA rates, instant', action: 'Open calculator' }
}
