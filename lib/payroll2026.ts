// Standard resident employee, ordinary monthly cash payroll. January 2026 used
// NSSF Year 3; Year 4 began in February. Do not pass historical years here.
// KRA: https://www.kra.go.ke/individual/filing-paying/types-of-taxes/paye
// NSSF: https://www.nssf.or.ke/downloads
export const TAX_BANDS = [
  { min: 0, max: 24000, rate: .10, label: '10%', color: '#FFD9D3' },
  { min: 24000, max: 32333, rate: .25, label: '25%', color: '#F5B9B2' },
  { min: 32333, max: 500000, rate: .30, label: '30%', color: '#F04C40' },
  { min: 500000, max: 800000, rate: .325, label: '32.5%', color: '#C73B2F' },
  { min: 800000, max: Infinity, rate: .35, label: '35%', color: '#8A2820' },
];
export const PERSONAL_RELIEF = 2400;
export const DISABILITY_RELIEF = 150000;
export const NSSF_UPPER_LIMIT = 108000;
export const SHIF_RATE = .0275;
export const SHIF_MIN = 300;
export const HOUSING_LEVY_RATE = .015;
export const MAX_MORTGAGE_DEDUCTION = 30000;
export const MAX_INSURANCE_RELIEF = 5000;

type Options = {
  periodMonth?: number;
  pensionContribution?: number;
  mortgageInterest?: number;
  insurancePremium?: number;
  hasDisability?: boolean;
  taxableBenefits?: number;
};
const amount = (n: number) => Number.isFinite(n) ? Math.max(0, n) : 0;

export function calculateKenyaPayroll2026(grossAmount: number, options: Options = {}) {
  const { periodMonth = 12, pensionContribution = 0, mortgageInterest = 0,
    insurancePremium = 0, hasDisability = false, taxableBenefits = 0 } = options;
  if (!Number.isInteger(periodMonth) || periodMonth < 1 || periodMonth > 12) {
    throw new RangeError('Select a valid month in 2026');
  }
  const gross = amount(grossAmount);
  const nssf = Math.min(gross, periodMonth === 1 ? 72000 : NSSF_UPPER_LIMIT) * .06;
  const shif = gross > 0 ? Math.max(gross * SHIF_RATE, SHIF_MIN) : 0;
  const housing = gross * HOUSING_LEVY_RATE;
  const pensionLimit = Math.min(gross * .30, 30000);
  const allowablePension = Math.min(amount(pensionContribution), Math.max(0, pensionLimit - nssf));
  const allowableMortgage = Math.min(amount(mortgageInterest), MAX_MORTGAGE_DEDUCTION);
  const insuranceRelief = Math.min(amount(insurancePremium) * .15, MAX_INSURANCE_RELIEF);
  const taxable = Math.max(0, gross + amount(taxableBenefits) - nssf - shif - housing - allowablePension - allowableMortgage);
  let toTax = Math.max(0, taxable - (hasDisability ? DISABILITY_RELIEF : 0));
  let beforeRelief = 0;
  for (const band of TAX_BANDS) {
    const inBand = Math.min(toTax, band.max - band.min);
    beforeRelief += inBand * band.rate;
    toTax -= inBand;
    if (toTax <= 0) break;
  }
  const paye = Math.max(0, beforeRelief - PERSONAL_RELIEF - insuranceRelief);
  return { gross, nssf, shif, housing, taxable, paye, allowablePension, allowableMortgage, insuranceRelief };
}
