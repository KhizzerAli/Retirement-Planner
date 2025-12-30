import { RetirementInputs, RetirementProjection, ScenarioProjections } from '../types/retirement';

const toNumber = (value: number | ''): number => (value === '' ? 0 : value);

/**
 * Calculates retirement projection for a given annual return rate.
 * 
 * Financial formulas used:
 * - Monthly compounding: converts annual rate to monthly rate using (1 + r)^(1/12) - 1
 * - Future Value of Initial Investment: PV * (1 + r)^n
 * - Future Value of Annuity (end-of-period): PMT * (((1 + r)^n - 1) / r)
 * - Inflation adjustment: divides nominal value by (1 + inflation)^years
 * 
 * @param inputs - User input values for retirement calculation
 * @param annualReturnRate - Annual return rate percentage (e.g., 7 for 7%)
 * @returns Retirement projection or null if inputs are invalid
 */
export function calculateRetirementProjection(
  inputs: RetirementInputs,
  annualReturnRate: number
): RetirementProjection | null {
  const currentAge = toNumber(inputs.currentAge);
  const retirementAge = toNumber(inputs.retirementAge);
  const monthlyIncome = toNumber(inputs.monthlyIncome);
  const currentSavings = toNumber(inputs.currentSavings);
  const savingsRate = toNumber(inputs.savingsRate);
  const inflationRate = toNumber(inputs.inflationRate);

  // Validation: ensure all required values are positive and logical
  if (
    currentAge <= 0 ||
    retirementAge <= currentAge ||
    monthlyIncome < 0 ||
    currentSavings < 0 ||
    savingsRate < 0 ||
    annualReturnRate < 0 ||
    inflationRate < 0
  ) {
    return null;
  }

  const yearsToRetirement = retirementAge - currentAge;
  const monthsToRetirement = yearsToRetirement * 12;

  if (monthsToRetirement <= 0) return null;

  // Calculate monthly savings amount
  const monthlySavings = (monthlyIncome * savingsRate) / 100;

  // Convert annual return rate to monthly rate
  // Formula: monthly_rate = (1 + annual_rate)^(1/12) - 1
  const monthlyReturnRate =
    annualReturnRate === 0 ? 0 : Math.pow(1 + annualReturnRate / 100, 1 / 12) - 1;

  let estimatedCorpus: number;

  if (monthlyReturnRate === 0) {
    // No investment return, simple accumulation
    estimatedCorpus = currentSavings + monthlySavings * monthsToRetirement;
  } else {
    // Future Value of Initial Savings (compounded monthly)
    // FV = PV * (1 + r)^n
    const futureValueInitial = currentSavings * Math.pow(1 + monthlyReturnRate, monthsToRetirement);

    // Future Value of Annuity (monthly contributions at end of month)
    // FV = PMT * (((1 + r)^n - 1) / r)
    const futureValueContrib =
      monthlySavings * ((Math.pow(1 + monthlyReturnRate, monthsToRetirement) - 1) / monthlyReturnRate);

    // Total corpus = initial savings future value + contributions future value
    estimatedCorpus = futureValueInitial + futureValueContrib;
  }

  // Total amount contributed (without returns)
  const totalContribution = monthlySavings * monthsToRetirement;

  // Inflation adjustment: show real purchasing power
  // Real Value = Nominal Value / (1 + inflation)^years
  const inflationFactor = Math.pow(1 + inflationRate / 100, yearsToRetirement);
  const inflationAdjustedCorpus = inflationFactor === 0 ? 0 : estimatedCorpus / inflationFactor;

  return {
    monthsToRetirement,
    monthlySavings,
    totalContribution,
    estimatedCorpus,
    inflationAdjustedCorpus,
  };
}

/**
 * Calculates three scenarios: conservative, base, and optimistic.
 * Conservative uses base return - 2%, Optimistic uses base return + 2%.
 * 
 * @param inputs - User input values
 * @returns Object containing projections for all three scenarios
 */
export function calculateScenarioProjections(inputs: RetirementInputs): ScenarioProjections {
  const baseReturn = toNumber(inputs.expectedReturnRate);

  if (baseReturn < 0) {
    return { conservative: null, base: null, optimistic: null };
  }

  const conservativeReturn = Math.max(0, baseReturn - 2);
  const optimisticReturn = baseReturn + 2;

  return {
    conservative: calculateRetirementProjection(inputs, conservativeReturn),
    base: calculateRetirementProjection(inputs, baseReturn),
    optimistic: calculateRetirementProjection(inputs, optimisticReturn),
  };
}

