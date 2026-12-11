import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'Kenya PAYE FAQ 2026 | KRA, SHIF, NSSF & iTax Answers' },
  description: 'Answers to the most common Kenya PAYE tax questions in 2026: SHIF, NSSF, Housing Levy, P9 forms, iTax filing, mortgage relief, freelancer tax, and more.',
  keywords: ['Kenya PAYE FAQ','KRA tax questions Kenya','is SHIF mandatory','NSSF Kenya FAQ','iTax Kenya help'],
  alternates: { canonical: 'https://www.payecalculator.co.ke/faq' },
}

type FAQ = {
  q: string
  a: string
  category: string
}

const FAQS: FAQ[] = [
  // SHIF
  {
    category: 'SHIF (Social Health Insurance Fund)',
    q: 'Is SHIF mandatory for all employees in Kenya?',
    a: 'Yes. SHIF (2.75% of gross salary) is mandatory for all formal sector employees in Kenya from 2026. The full 2.75% is deducted from the employee — there is no employer SHIF match. Informal sector workers and self-employed individuals can join voluntarily at a minimum of KES 300 per month.',
  },
  {
    category: 'SHIF (Social Health Insurance Fund)',
    q: 'What is the minimum SHIF deduction per month?',
    a: 'The minimum SHIF deduction is KES 300 per month. This applies to employees whose 2.75% of gross salary would calculate to less than KES 300 — meaning anyone earning below KES 10,909 per month. For formal employees, SHIF is always at least KES 300.',
  },
  {
    category: 'SHIF (Social Health Insurance Fund)',
    q: 'Does my employer pay SHIF on my behalf?',
    a: 'No. SHIF is an employee-only contribution of 2.75% of your gross salary (minimum KES 300). Your employer deducts it from your pay and remits it to SHA by the 9th of each month, but there is no matching employer SHIF contribution. The employer only matches NSSF (6%) and the Housing Levy (1.5%).',
  },
  {
    category: 'SHIF (Social Health Insurance Fund)',
    q: 'What happens if my employer does not deduct SHIF?',
    a: 'If your employer fails to deduct and remit SHIF, they face a 2% monthly penalty on the outstanding amount. As an employee, you are covered as long as your employer has complied with registration. Report non-compliant employers to the Social Health Authority (SHA) at sha.go.ke.',
  },
  // NSSF
  {
    category: 'NSSF',
    q: 'What is the NSSF pensionable pay ceiling in 2026?',
    a: 'From 1 February 2026 the NSSF upper pensionable pay limit is KES 108,000 per month (up from KES 72,000). Contributions are 6% of pensionable pay up to KES 108,000, so the maximum employee deduction is KES 6,480 a month, matched by the employer. Income above KES 108,000 is not subject to additional NSSF.',
  },
  {
    category: 'NSSF',
    q: 'Can I opt out of NSSF if I have a private pension?',
    a: 'No. NSSF is mandatory for all employees earning above KES 1,000 per month. You cannot opt out even if you contribute to a private pension scheme. However, private pension contributions are tax-deductible (up to KES 30,000/month), which reduces your PAYE independently.',
  },
  {
    category: 'NSSF',
    q: 'When can I withdraw my NSSF savings?',
    a: 'NSSF Tier I savings can be accessed as a pension from age 50. Tier II provides a lump sum at withdrawal. You can access funds earlier in cases of invalidity (60% disability) or emigration. Your dependants receive survivor benefits upon your death after 36 months of contributions.',
  },
  // PAYE & Tax Bands
  {
    category: 'PAYE Tax',
    q: 'What are the Kenya PAYE tax bands for 2026?',
    a: 'The 2026 PAYE tax bands are: 10% on the first KES 24,000/month, 25% on KES 24,001–32,333, 30% on KES 32,334–500,000, 32.5% on KES 500,001–800,000, and 35% on amounts above KES 800,000 per month. A personal relief of KES 2,400/month applies to all taxpayers.',
  },
  {
    category: 'PAYE Tax',
    q: 'How is PAYE calculated in Kenya step by step?',
    a: 'Step 1: Calculate gross salary (basic + all allowances). Step 2: Subtract NSSF employee contribution. Step 3: Subtract any pension/mortgage deductions. Step 4: Apply progressive tax bands to the remaining taxable income. Step 5: Subtract personal relief (KES 2,400/month). Step 6: Subtract any insurance relief (15% of premium, max KES 5,000). The result is your monthly PAYE.',
  },
  {
    category: 'PAYE Tax',
    q: 'Why is my effective tax rate lower than the headline rate?',
    a: 'Kenya uses a progressive tax system. Not all your income is taxed at the highest band — only the portion above each threshold. For a KES 100,000 salary, the first KES 24,000 is taxed at 10%, the next KES 8,333 at 25%, and the remainder at 30%. The personal relief of KES 2,400 further reduces the final amount.',
  },
  // Housing Levy
  {
    category: 'Housing Levy',
    q: 'Can I get a refund of the Housing Levy if I already own a home?',
    a: 'Under current regulations, you cannot get an immediate refund. However, the Affordable Housing Levy can be credited toward purchasing a government affordable housing unit. After 5 years of contributions, accumulated funds may be partially refundable if you do not apply for a housing unit. Check the Boma Yangu portal at bomayangu.go.ke for current redemption options.',
  },
  {
    category: 'Housing Levy',
    q: 'Is the Housing Levy 1.5% or 3%?',
    a: 'You pay 1.5% of your gross salary — that is the employee share. Your employer also pays a matching 1.5%, making the total remittance 3% of your gross salary. However, only the 1.5% employee share is deducted from your take-home pay.',
  },
  // P9 Form
  {
    category: 'P9 Form',
    q: 'What happens if my employer does not issue my P9 form?',
    a: 'If your employer filed PAYE returns through iTax and employment is your only income, KRA says you can use the prefilled employment-only return. Check the figures before submitting. If the information is missing or incorrect, ask your employer for the official P9 or contact KRA for help.',
  },
  {
    category: 'P9 Form',
    q: 'What information should a P9 form contain?',
    a: 'An official employer-issued P9 summarises your taxable employment pay, PAYE withheld and applicable deductions and reliefs for the tax year. Our P9 calculator produces an independent payroll estimate for 2026, not an official P9. Request the original from payroll and do not use our estimate as a substitute for filing.',
  },
  // iTax Filing
  {
    category: 'iTax Filing',
    q: 'Do I need to file an iTax return if my employer deducts PAYE?',
    a: 'Yes. PAYE withheld by your employer does not replace an individual return where you have an active income tax obligation. Under the Finance Act 2026, the deadline for 2026 calendar-year income is 30 April 2027. The 30 June 2026 deadline applied to 2025 income. Check your obligations in iTax if you had no income.',
  },
  {
    category: 'iTax Filing',
    q: 'What is the penalty for not filing my iTax return on time?',
    a: 'Failure to file an income tax return on time attracts a penalty of KES 20,000 for individuals. Additionally, if you owe tax, there is 5% on the tax due plus 1% interest per month. KRA can also restrict government services (passport renewal, business permits) for non-filers.',
  },
  {
    category: 'iTax Filing',
    q: 'How do I file a nil return on iTax?',
    a: 'Log into itax.kra.go.ke with your PIN and password. Go to Returns → File Return → Income Tax → Individual. Select "Nil Return" from the return type options. Confirm and submit. Nil returns take approximately 2 minutes. File one even if you had no income — failure to file attracts the same penalties.',
  },
  // Freelancer
  {
    category: 'Freelancers & Side Hustles',
    q: 'I have a salary and do freelance work on the side — how am I taxed?',
    a: 'PAYE still applies to your salary. Declare your business income under the appropriate income tax rules. Turnover Tax only applies to eligible business sales; professional, management and training fees are excluded. VAT is a separate obligation, so check the rules for your supplies with KRA.',
  },
  {
    category: 'Freelancers & Side Hustles',
    q: 'What is the difference between Turnover Tax (TOT) and regular PAYE for freelancers?',
    a: 'PAYE is withheld on employment income. Turnover Tax (TOT) is 1.5% of eligible gross business sales for resident taxpayers whose annual turnover exceeds KES 1 million but does not exceed KES 25 million. It is filed and paid by the 20th of the following month, not quarterly. Professional, management and training fees are excluded. Check KRA guidance for your situation.',
  },
  // Employer
  {
    category: 'Employers & Payroll',
    q: 'When is the deadline for PAYE remittance to KRA?',
    a: 'PAYE, SHIF, and Housing Levy must be remitted to KRA by the 9th of the following month. NSSF has a separate deadline of the 15th of the following month. Both must be accompanied by the relevant returns (P10 for PAYE, NSSF schedule for pensions). Late remittance attracts 5% initial penalty plus 1% per month.',
  },
  {
    category: 'Employers & Payroll',
    q: 'What is a P10 return and how often must it be filed?',
    a: 'The P10 is the employer\'s monthly PAYE return filed via iTax. It summarises all employees, their gross pay, and PAYE deducted for the month. It must be filed by the 9th of each month for the previous month\'s payroll. From 2026, the P10 data feeds directly into employees\' pre-filled annual returns.',
  },
]

const CATEGORIES = Array.from(new Set(FAQS.map(f => f.category)))

export default function FAQPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }

  return (
    <div className="min-h-screen py-10 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Kenya PAYE Tax Questions — Answered</h1>
          <p className="text-stone-400 text-sm max-w-lg mx-auto">
            {FAQS.length} commonly asked questions about PAYE, SHIF, NSSF, Housing Levy, P9 forms, and iTax filing in Kenya for 2026.
          </p>
        </div>

        <p className="mb-6 text-sm text-stone-400">Official guidance: <a className="underline" href="https://www.kra.go.ke/finance-act-2026-what-it-means-for-you">individual filing deadlines</a>, <a className="underline" href="https://www.kra.go.ke/helping-tax-payers/faqs?start=320">filing without a P9</a> and <a className="underline" href="https://www.kra.go.ke/individual/filing-paying/types-of-taxes/turnover-tax-tot">Turnover Tax</a>.</p>

        {/* Category navigation */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map(cat => (
            <a key={cat} href={`#${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              className="px-3 py-1.5 bg-white/5 border border-white/10 text-stone-400 hover:text-white hover:border-white/20 rounded-lg text-xs transition-colors">
              {cat}
            </a>
          ))}
        </div>

        {/* FAQ sections by category */}
        {CATEGORIES.map(cat => {
          const categoryFAQs = FAQS.filter(f => f.category === cat)
          const anchorId = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')
          return (
            <section key={cat} id={anchorId} className="mb-10 scroll-mt-20">
              <h2 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/10">{cat}</h2>
              <div className="space-y-3">
                {categoryFAQs.map((faq, i) => (
                  <details key={i} className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                    <summary className="flex items-start justify-between gap-4 p-5 cursor-pointer list-none hover:bg-white/5 transition-colors">
                      <span className="text-sm font-medium text-stone-200 group-open:text-white">{faq.q}</span>
                      <span className="text-stone-500 group-open:rotate-180 transition-transform shrink-0 mt-0.5">▾</span>
                    </summary>
                    <div className="px-5 pb-5 border-t border-white/5 pt-4">
                      <p className="text-stone-400 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )
        })}

        {/* CTA links */}
        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          {[
            { href: '/',                label: 'PAYE Calculator',         desc: 'Calculate your exact take-home pay' },
            { href: '/p9-generator',    label: 'P9 Payroll Estimate',      desc: 'Check your 2026 figures; request the official P9 from payroll' },
            { href: '/tax-calendar',    label: 'Tax Deadlines',           desc: 'All KRA filing dates for 2026' },
            { href: '/tax-relief',      label: 'Tax Relief Guide',        desc: 'How to reduce your PAYE legally' },
            { href: '/statutory-changes', label: 'SHIF & NSSF Changes',  desc: 'Full guide to 2026 rate changes' },
            { href: '/itax-2026',       label: 'iTax 2026 Guide',         desc: 'Pre-filled returns explained' },
          ].map(cta => (
            <Link key={cta.href} href={cta.href}
              className="flex items-start gap-3 bg-white/5 border border-white/10 hover:border-emerald-500/30 rounded-xl p-4 transition-all group">
              <div className="flex-1">
                <p className="font-semibold text-white text-sm group-hover:text-emerald-400 transition-colors">{cta.label}</p>
                <p className="text-stone-500 text-xs mt-0.5">{cta.desc}</p>
              </div>
              <span className="text-stone-600 group-hover:text-emerald-400 transition-colors">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
