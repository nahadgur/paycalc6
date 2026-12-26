import Link from 'next/link'
import { Metadata } from 'next'
import {
  ArrowRight,
  BookOpen,
  Landmark,
  PiggyBank,
  Wallet,
  Briefcase,
  Building2,
  Newspaper,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import articles from '@/lib/articles.json'
import KitBanner from '@/components/KitBanner'

type FeaturedArticle = (typeof articles)[number] & {
  featuredImage?: string
  featuredImageAlt?: string
  featuredImageWidth?: number
  featuredImageHeight?: number
}

const articleList = articles as FeaturedArticle[]

function ArticleCardImage({ article }: { article: FeaturedArticle }) {
  if (!article.featuredImage) return null
  return (
    <img
      src={article.featuredImage}
      alt={article.featuredImageAlt || article.title}
      width={article.featuredImageWidth ?? 1200}
      height={article.featuredImageHeight ?? 630}
      loading="lazy"
      decoding="async"
      className="mb-4 block aspect-[40/21] w-full rounded-lg object-cover"
    />
  )
}

export const metadata: Metadata = {
  title: 'Kenya Tax & PAYE Articles',
  description: 'Articles on Kenya PAYE tax, NSSF, SHIF, the Housing Levy and more. How to work out your salary and reduce your tax legally, updated for 2026.',
  alternates: { canonical: 'https://www.payecalculator.co.ke/blog' },
  openGraph: {
    title: 'Kenya Tax & PAYE Articles | PAYE Calculator Kenya',
    description: 'Comprehensive articles on Kenya PAYE tax, NSSF contributions, SHIF deductions, and more.',
  },
}

const categories: Record<string, string[]> = {
  'How-to guides': [
    'how-to-calculate-your-paye-tax-in-kenya',
    'working-backwards-from-net-to-gross-salary-in-kenya',
  ],
  'Statutory deductions': [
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
  'Tax savings': [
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
  'Salary breakdowns': [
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
    'salary-saving-percentage-kenya', 'couple-combined-salary-100000-kenya', 'free-work-lunch-lower-salary-kenya', 'job-offer-us-dollars-kenya', 'salary-two-children-private-school-kenya', 'salary-rising-lifestyle-not-improving-kenya', 'commission-job-versus-guaranteed-salary-kenya', 'salary-before-first-car-kenya', 'salary-check-off-loan-checklist-kenya', 'saving-10000-monthly-kenya',
    'permanent-job-twelve-month-contract-kenya',
    'salary-before-moving-out-kenya',
    'bank-loan-offer-personal-budget-kenya',
    'family-support-salary-budget-kenya',
    'extra-week-annual-leave-value-kenya',
    'salary-commuting-costs-kenya',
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
  ],
  'Employment situations': [
    'salary-structure-changed-kenya', 'salary-part-paid-mpesa-kenya',
    'keep-payslips-every-job-kenya',
    'annual-bonus-clear-loans-kenya',
    'lower-salary-fully-remote-job-kenya',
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
  'For employers': [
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
  'News & updates': [
    'what-the-kenya-finance-bill-2025-means-for-your-salary',
    'key-kra-tax-deadlines-every-kenyan-should-know',
  ],
  'Lifestyle': [
    'emergency-fund-kenya-employees',
    'rent-increase-5000-budget-kenya',
    'can-my-salary-support-another-commitment-kenya',
    'what-salary-do-you-need-to-live-comfortably-in-nairobi',
  ],
}

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'How-to guides': BookOpen,
  'Statutory deductions': Landmark,
  'Tax savings': PiggyBank,
  'Salary breakdowns': Wallet,
  'Employment situations': Briefcase,
  'For employers': Building2,
  'News & updates': Newspaper,
  'Lifestyle': Sparkles,
}

const catId = (name: string) =>
  name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export default function BlogPage() {
  const articleMap = new Map(articleList.filter(a => !('draft' in a && a.draft)).map(a => [a.slug, a]))
  const featuredSlugs = [
    'how-to-calculate-your-paye-tax-in-kenya',
    'the-complete-guide-to-nssf-contributions-in-kenya',
    'legal-ways-to-reduce-paye-in-kenya',
  ]
  const total = Object.values(categories).reduce((n, s) => n + s.length, 0)

  return (
    <div className="bg-white">
      {/* Hero — contained Bold Poster, matches the calculator and guide heroes */}
      <section className="bg-white pt-4 sm:pt-6 px-4 sm:px-6">
        <div className="relative max-w-5xl mx-auto bg-brand text-white rounded-2xl sm:rounded-3xl overflow-hidden">
          <svg aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 w-[300px] sm:w-[440px] h-auto text-white/10" viewBox="0 0 400 400" fill="none">
            <circle cx="270" cy="130" r="160" stroke="currentColor" strokeWidth="2" />
            <circle cx="270" cy="130" r="112" stroke="currentColor" strokeWidth="2" />
            <circle cx="270" cy="130" r="64" stroke="currentColor" strokeWidth="2" />
          </svg>
          <svg aria-hidden="true" className="pointer-events-none absolute -left-20 -bottom-24 w-[260px] sm:w-[320px] h-auto text-white/[0.05]" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="100" fill="currentColor" />
          </svg>

          <div className="relative z-10 px-5 sm:px-8 md:px-10 py-14 sm:py-20">
            <p className="text-[11px] tracking-[0.2em] uppercase font-medium text-white/70 mb-3">The library</p>
            <h1 className="editorial-h text-[44px] sm:text-[72px] mb-4">
              Kenya tax, <span className="italic">explained</span>.
            </h1>
            <p className="text-[14px] sm:text-[16px] opacity-90 max-w-xl leading-relaxed">
              {total} in-depth articles on PAYE, NSSF, SHIF, the Housing Levy, and legitimate tax deductions in Kenya.
            </p>

            {/* Category quick-nav */}
            <div className="mt-8 flex flex-wrap gap-2">
              {Object.keys(categories).map((cat) => (
                <a
                  key={cat}
                  href={`#${catId(cat)}`}
                  className="rounded-full bg-white/15 px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-white/25"
                >
                  {cat}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-14">
          <h2 className="editorial-h text-[26px] sm:text-[32px] mb-8">
            Featured <span className="accent">articles</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {featuredSlugs.map((slug) => {
              const article = articleMap.get(slug)
              if (!article) return null
              return (
                <Link
                  key={slug}
                  href={`/blog/${slug}`}
                  className="group relative flex flex-col rounded-2xl border border-stone-200/80 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[0_8px_30px_rgba(240,76,64,0.10)]"
                >
                  <ArticleCardImage article={article} />
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand">
                    <Sparkles className="h-3 w-3" /> Featured
                  </span>
                  <h3 className="editorial-h text-[20px] mb-3 transition-colors group-hover:text-brand">
                    {article.title}
                  </h3>
                  <p className="text-[#666] text-[13px] leading-relaxed line-clamp-3 mb-4">
                    {article.metaDescription}
                  </p>
                  <div className="mt-auto flex items-center gap-1 text-brand text-[12px] font-medium">
                    Read article <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Kit promo */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 pb-4">
          <KitBanner />
        </div>
      </section>

      {/* Full library by category */}
      <section className="bg-brand-50">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-14">
          <h2 className="editorial-h text-[26px] sm:text-[32px] mb-10 text-brand-900">
            The full <span className="accent">library</span>
          </h2>

          <div className="space-y-12">
            {Object.entries(categories).map(([category, slugs]) => {
              const Icon = CATEGORY_ICONS[category] ?? BookOpen
              return (
                <div key={category} id={catId(category)} className="scroll-mt-24">
                  <div className="mb-5 flex items-center gap-3 border-b border-brand-300 pb-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand shadow-sm">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <h3 className="editorial-h text-[20px] text-brand-900">{category}</h3>
                    <span className="ml-auto text-[11px] font-medium text-brand-700/70">
                      {slugs.length} article{slugs.length > 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {slugs.map((slug) => {
                      const article = articleMap.get(slug)
                      if (!article) return null
                      return (
                        <Link
                          key={slug}
                          href={`/blog/${slug}`}
                          className="group flex flex-col rounded-xl border border-brand-300/40 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_6px_24px_rgba(240,76,64,0.10)]"
                        >
                          <ArticleCardImage article={article} />
                          <h4 className="mb-2 text-[14px] font-medium leading-snug text-[#111] transition-colors group-hover:text-brand">
                            {article.title}
                          </h4>
                          <p className="text-[#666] text-[12px] line-clamp-2 leading-relaxed mb-3">
                            {article.metaDescription}
                          </p>
                          <span className="mt-auto inline-flex items-center gap-1 text-[11px] font-medium text-brand-700">
                            Read <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
