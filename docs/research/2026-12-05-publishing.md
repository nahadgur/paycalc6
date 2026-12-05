# 5 December 2026 daily release

## Selection and intent

Read current main 4a3bb74e91c1ac8b76e91efef0bfa9162d87c9a9, DAILY-PUBLISHING.md, owner title list, release ledger, article/draft inventory, headings, relevant full neighbouring articles, silo and route definitions, and live sitemap before selection. The 4 December recovery already published #7, #12, #20, #52 and #89. No 5 December release existed. Keep five only; no backfill.

Selected exact owner titles #11 (family support), #24 (extra leave), #54 (personal archive), #67 (commuting), #88 (bonus debt settlement). Titles are recorded verbatim with their ownerTitleNumber in the ledger. Savings, job benefits, records, travel and repayment rotate reader intents. Existing general budgeting/offer/bonus-tax guides do not supply these complete decision procedures. Existing employer record and payslip privacy articles target different tasks from an employee's cross-employer archive.

Searches on 5 December: Kenya salary how much send family budget; Kenya extra annual leave job offer value; Kenya cost commuting salary budget; Kenya annual bonus pay off loans keep payslips. Results show interest in sustainable family support, statutory versus additional days, full commute costs, usable payroll evidence and debt trade-offs. No keyword-volume estimates or ranking promises. Search Console list-sites returned no connected properties; no performance data was available.

## Claim/source checks

- KRA PAYE https://www.kra.go.ke/individual/filing-paying/types-of-taxes/paye : tax deducted from employment income; leave pay and bonuses included in cash employment income. Read current official page. Shell fetch initially 503, retry 200 with 112432 bytes. No proposed tax changes used.
- Employment Act official NEA copy https://nea.go.ke/storage/uploads/2021/05/kenya_employment_act_2007.pdf : HTTP 200, 223155 bytes, extracted sections 20 and 28. Annual minimum 21 working days after twelve consecutive months, with full pay; additional days by agreement. Section 20 exceptions retained. Cross-checked Kenya Law indexed consolidated version dated 26 April 2024 (https://kenyalaw.org/akn/ke/act/2007/11/eng%402024-04-26). Direct Kenya Law page showed a browser challenge; no bypass attempted. Stable official NEA PDF is the article link.
- KRA employment return guidance https://www.kra.go.ke/file-my-returns : HTTP 200, P9 and all-employer income. Its 2025-year filing dates are not represented as a future deadline.
- NSSF https://www.nssf.or.ke/faqs : HTTP 200; free statement on demand and continuous membership number. Do not use the page's obsolete contribution-rate example. No rates taken from that FAQ.
- EPRA https://www.epra.go.ke/press-releases : HTTP 200; dated petroleum price releases. No claimed fares, current fuel-price numbers or neighbourhood averages. Readers supply receipts and relevant dates.
- KBA/CBK Total Cost of Credit https://www.costofcredit.co.ke/site/downloads : HTTP 200; total-cost breakdown and repayment schedule. Guidance is distinguished from a binding individual quote. CBK historic prudential PDF was empty in direct retrieval and a guessed August 2025 credit-pricing PDF returned 404; neither is in the new articles. No blanket early-repayment-fee rule asserted.

## Calculations and public calculator benchmark

All new numeric budgets, net incomes, loan quotes, time values and reconciliation figures are explicitly hypothetical. No new gross-to-net quotation or profession salary estimate. Independently checked: 70000-42000-6000-5000-5000=12000; 2000*12/5=4800; 6*10000+6*12000=132000; 300*22+2*600=7800; 7800/60000=13%; 400*22+1200=10000; 22*2=44h versus 22*1.5=33h; 90000-25000-20000=45000; 90000-42000=48000; 48000-42000=6000.

Benchmarked actual public homepage, salary-comparison and bonus-calculator in Chromium at measured 390px using public-site-only curl response routing. Homepage default gross100000 displayed net70442, PAYE19308, NSSF6000, SHIF2750 and levy1500 (rounding). Bonus default gross100000/bonus50000 displayed PAYE difference14219 and tax-only remainder35782. The article explicitly limits this tool to PAYE impact and requires full payroll/actual receipt before spending; it does not reproduce that remainder as a bank-payment forecast. No calculator/generator logic changed. Existing payroll regression script passes.

## Original images

Built-in image generator, one separate generation per article, no stock or fabricated official records. Optimised JPEGs at public/blog-images/<slug>-featured.jpg, 1200x630, quality84, approximately123–148KB. All five final crops visually inspected. Matching descriptive alt text, width and height set in articles.json; shared template supplies visible hero/card, OG, Twitter and Article images.

Prompt framework: photorealistic-natural, original editorial featured photograph for PAYE Calculator Kenya, wide landscape for1200x630 crop, centred subjects with generous margins, warm cream/charcoal/coral palette, no text/logos/watermarks/official screens/personal data. Specific scenes:
1. Family: Kenyan woman at kitchen table planning family support with phone face down, blank notebook, three plain envelopes, coral cup.
2. Leave: Kenyan man packing small bag beside closed laptop and unmarked calendar, preparing annual leave.
3. Payslips: dark-skinned hands filing blank white sheets in charcoal expanding folder beside laptop turned away and coral notebook.
4. Commute: Kenyan employee with backpack waiting at suburban bus stop, distant unbranded minibus, hidden phone screen, coral scarf.
5. Bonus: Kenyan couple reviewing repayment with calculator, blank paper, plain envelopes, coral notebook and closed laptop.

## Local gates and release procedure

Build, blog audit (148 rendered articles, five redirects, four excluded drafts), daily checker count5 and payroll regression pass. Explicit blog category arrays include all five slugs. Contextual inbound links added from five relevant existing articles without altering their publication/review dates. CTA overrides, breadcrumb and primary hub return links pass; all six guides preserved.

Playwright uses temporary installation with ignore-scripts and launchable @sparticuz/chromium. Local review measured viewport/document equality at340,390,1440 for each article, one H1, decoded1200x630 hero, and exact category card. Original desktop/mobile screenshots inspected. Existing scroll-triggered kit promotion appeared over one card during first pass; review dismisses it through its actual Dismiss button and verifies the unobstructed card. No CSS tricks or cropped desktop passed off as mobile. Production review repeated successfully after exact Vercel success.

## Production completion

Release commit `3e3392ff64e602a6e139424b3fa989b544505b0b` deployed successfully: https://vercel.com/vchatwani-7631s-projects/paycalc5-ik41/5y9vVyAtkWa9KuS2RQbiYe2fsEU5 . Exact GitHub Vercel status: success. The production daily checker passes for five new articles dated 2026-12-05, including canonical/date/schema/social-image metadata, indexability, index and sitemap inclusion, and both directions of calculator links. All five deployed JPEGs returned HTTP200 with image/jpeg and bytes identical to the committed assets. Fifteen linked existing destinations returned HTTP200.

Production Chromium review passed all fifteen article views and fifteen exact blog cards across 340px, 390px and 1440px viewports. Each article had one H1, a decoded1200x630 hero and document width equal to the viewport. Visually inspected every hero and card at each width. Direct Chromium networking failed; the explicitly authorised fallback routed only requests for this public site through ordinary curl HTTPS responses. No sign-in, protection bypass or site writes. Existing promotional overlays were dismissed with their real buttons before inspecting cards. This is real responsive-width rendering, not a cropped desktop review or physical-device test.

Deployed article bodies reviewed for the approved title promise, concrete opening, distinct purpose, evidence, arithmetic, practical next steps and limitations. Hypothetical examples are labelled and no rankings, salary quotations or lending outcomes are promised. Five of five fully verified. Machine-readable production and viewport evidence is in `2026-12-05-verification.json`.

Existing daily08UK publisher confirmed enabled and active; no overlapping publisher created and no schedule changes. Search Console has no connected property. Private Dot notification could not be delivered because no private Dot messaging capability is exposed for chat6af4286cd6b88192bac7e3d9111e9b64; results are reported in the run response.
