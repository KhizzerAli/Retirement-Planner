export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY';

export interface RetirementInputs {
  currentAge: number | '';
  retirementAge: number | '';
  monthlyIncome: number | '';
  currentSavings: number | '';
  savingsRate: number | ''; // % of income saved annually
  expectedReturnRate: number | ''; // annual nominal %
  inflationRate: number | ''; // annual %
  currency: CurrencyCode;
}

export interface RetirementProjection {
  monthsToRetirement: number;
  monthlySavings: number;
  totalContribution: number;
  estimatedCorpus: number;
  inflationAdjustedCorpus: number;
}

export interface ScenarioProjections {
  conservative: RetirementProjection | null;
  base: RetirementProjection | null;
  optimistic: RetirementProjection | null;
}

