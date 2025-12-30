import React, { useMemo, useState } from 'react';
import { RetirementInputs } from '../types/retirement';
import { calculateScenarioProjections } from '../utils/retirementCalculator';
import Tooltip from './common/Tooltip';
import './RetirementPlanner.css';

const initialInputs: RetirementInputs = {
  currentAge: '',
  retirementAge: '',
  monthlyIncome: '',
  currentSavings: '',
  savingsRate: '',
  expectedReturnRate: '',
  inflationRate: '',
  currency: 'USD',
};

const currencies = [
  { code: 'USD', label: 'USD ($)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'GBP', label: 'GBP (£)' },
  { code: 'INR', label: 'INR (₹)' },
  { code: 'JPY', label: 'JPY (¥)' },
];

const formatCurrency = (value: number, currency: string) =>
  new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: currency === 'INR' ? 'INR' : currency,
    maximumFractionDigits: 0,
  }).format(value);

const RetirementPlanner: React.FC = () => {
  const [inputs, setInputs] = useState<RetirementInputs>(initialInputs);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleNumberChange = (field: keyof RetirementInputs) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const numeric = raw === '' ? '' : Number(raw);

    if (numeric !== '' && Number.isNaN(numeric)) return;

    setInputs(prev => ({
      ...prev,
      [field]: numeric,
    }));
  };

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setInputs(prev => ({
      ...prev,
      currency: e.target.value as any,
    }));
  };

  const handleBlur = (field: keyof RetirementInputs) => () => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleReset = () => {
    setInputs(initialInputs);
    setTouched({});
  };

  const validationErrors = useMemo(() => {
    const errors: Partial<Record<keyof RetirementInputs, string>> = {};
    const {
      currentAge,
      retirementAge,
      monthlyIncome,
      currentSavings,
      savingsRate,
      expectedReturnRate,
      inflationRate,
    } = inputs;

    const n = (v: number | '') => (v === '' ? undefined : Number(v));

    const curAge = n(currentAge);
    const retAge = n(retirementAge);

    if (curAge !== undefined && curAge <= 0) errors.currentAge = 'Current age must be greater than 0.';
    if (retAge !== undefined && retAge <= 0) errors.retirementAge = 'Retirement age must be greater than 0.';
    if (curAge !== undefined && retAge !== undefined && retAge <= curAge) {
      errors.retirementAge = 'Retirement age must be greater than current age.';
    }

    const checkNonNegative = (field: keyof RetirementInputs, label: string, value: number | '' | undefined) => {
      const v = value === '' ? undefined : Number(value);
      if (v !== undefined && v < 0) {
        errors[field] = `${label} cannot be negative.`;
      }
    };

    checkNonNegative('monthlyIncome', 'Monthly income', monthlyIncome);
    checkNonNegative('currentSavings', 'Current savings', currentSavings);
    checkNonNegative('savingsRate', 'Savings rate', savingsRate);
    checkNonNegative('expectedReturnRate', 'Expected annual return', expectedReturnRate);
    checkNonNegative('inflationRate', 'Inflation rate', inflationRate);

    return errors;
  }, [inputs]);

  const hasValidationErrors = Object.keys(validationErrors).length > 0;

  const scenarios = useMemo(() => {
    if (hasValidationErrors) return { conservative: null, base: null, optimistic: null };
    return calculateScenarioProjections(inputs);
  }, [inputs, hasValidationErrors]);

  const base = scenarios.base;

  return (
    <div className="planner-root">
      <header className="planner-header">
        <div>
          <h1>Retirement Planner</h1>
          <p className="planner-subtitle">
            Estimate how much you need to save for retirement in today&apos;s money.
          </p>
        </div>
        <div className="planner-header-right">
          <label className="field-label">
            Currency
            <select
              className="field-input select-input"
              value={inputs.currency}
              onChange={handleCurrencyChange}
            >
              {currencies.map(c => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <main className="planner-layout">
        {/* LEFT: INPUTS */}
        <section className="card">
          <h2>Inputs</h2>
          <div className="form-grid">
            <div className="field">
              <label className="field-label">
                Current age
                <Tooltip label="Your current age in years." />
              </label>
              <input
                type="number"
                className="field-input"
                value={inputs.currentAge}
                onChange={handleNumberChange('currentAge')}
                onBlur={handleBlur('currentAge')}
                min={0}
              />
              {touched.currentAge && validationErrors.currentAge && (
                <p className="field-error">{validationErrors.currentAge}</p>
              )}
            </div>

            <div className="field">
              <label className="field-label">
                Retirement age
                <Tooltip label="The age at which you plan to stop working full time." />
              </label>
              <input
                type="number"
                className="field-input"
                value={inputs.retirementAge}
                onChange={handleNumberChange('retirementAge')}
                onBlur={handleBlur('retirementAge')}
                min={0}
              />
              {touched.retirementAge && validationErrors.retirementAge && (
                <p className="field-error">{validationErrors.retirementAge}</p>
              )}
            </div>

            <div className="field">
              <label className="field-label">
                Monthly income
                <Tooltip label="Your average monthly take-home pay." />
              </label>
              <input
                type="number"
                className="field-input"
                value={inputs.monthlyIncome}
                onChange={handleNumberChange('monthlyIncome')}
                onBlur={handleBlur('monthlyIncome')}
                min={0}
              />
              {touched.monthlyIncome && validationErrors.monthlyIncome && (
                <p className="field-error">{validationErrors.monthlyIncome}</p>
              )}
            </div>

            <div className="field">
              <label className="field-label">
                Current savings (optional)
                <Tooltip label="Total amount you have already saved for retirement." />
              </label>
              <input
                type="number"
                className="field-input"
                value={inputs.currentSavings}
                onChange={handleNumberChange('currentSavings')}
                onBlur={handleBlur('currentSavings')}
                min={0}
              />
              {touched.currentSavings && validationErrors.currentSavings && (
                <p className="field-error">{validationErrors.currentSavings}</p>
              )}
            </div>

            <div className="field">
              <label className="field-label">
                Expected annual savings rate (% of income)
                <Tooltip label="What percentage of your monthly income you will save towards retirement." />
              </label>
              <input
                type="number"
                className="field-input"
                value={inputs.savingsRate}
                onChange={handleNumberChange('savingsRate')}
                onBlur={handleBlur('savingsRate')}
                min={0}
                max={100}
              />
              {touched.savingsRate && validationErrors.savingsRate && (
                <p className="field-error">{validationErrors.savingsRate}</p>
              )}
            </div>

            <div className="field">
              <label className="field-label">
                Expected annual return rate (%)
                <Tooltip label="Average yearly investment return before inflation." />
              </label>
              <input
                type="number"
                className="field-input"
                value={inputs.expectedReturnRate}
                onChange={handleNumberChange('expectedReturnRate')}
                onBlur={handleBlur('expectedReturnRate')}
                min={0}
              />
              {touched.expectedReturnRate && validationErrors.expectedReturnRate && (
                <p className="field-error">{validationErrors.expectedReturnRate}</p>
              )}
            </div>

            <div className="field">
              <label className="field-label">
                Expected inflation rate (%)
                <Tooltip label="Average yearly increase in cost of living." />
              </label>
              <input
                type="number"
                className="field-input"
                value={inputs.inflationRate}
                onChange={handleNumberChange('inflationRate')}
                onBlur={handleBlur('inflationRate')}
                min={0}
              />
              {touched.inflationRate && validationErrors.inflationRate && (
                <p className="field-error">{validationErrors.inflationRate}</p>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={handleReset}>
              Reset
            </button>
          </div>

          {hasValidationErrors && (
            <p className="form-warning">
              Please correct the highlighted fields to see projections.
            </p>
          )}
        </section>

        {/* RIGHT: RESULTS */}
        <section className="card">
          <h2>Retirement Summary</h2>
          {!base ? (
            <p className="muted-text">
              Enter your details on the left to see your retirement projections.
            </p>
          ) : (
            <>
              <div className="summary-grid">
                <div className="summary-card">
                  <p className="summary-label">Months until retirement</p>
                  <p className="summary-value">{base.monthsToRetirement.toLocaleString()}</p>
                </div>

                <div className="summary-card">
                  <p className="summary-label">Monthly savings</p>
                  <p className="summary-value">
                    {formatCurrency(base.monthlySavings, inputs.currency)}
                  </p>
                </div>

                <div className="summary-card">
                  <p className="summary-label">Total contributions</p>
                  <p className="summary-value">
                    {formatCurrency(base.totalContribution, inputs.currency)}
                  </p>
                </div>

                <div className="summary-card">
                  <p className="summary-label">
                    Estimated retirement corpus (nominal)
                  </p>
                  <p className="summary-value">
                    {formatCurrency(base.estimatedCorpus, inputs.currency)}
                  </p>
                </div>

                <div className="summary-card highlight">
                  <p className="summary-label">
                    Inflation-adjusted value at retirement
                    <Tooltip label="Approximate value of your corpus in today's purchasing power." />
                  </p>
                  <p className="summary-value">
                    {formatCurrency(base.inflationAdjustedCorpus, inputs.currency)}
                  </p>
                </div>
              </div>

              <div className="divider" />

              <h3>Scenario Comparison</h3>
              <p className="muted-text small">
                Conservative: base return − 2%, Optimistic: base return + 2%.
              </p>

              <div className="scenario-grid">
                {scenarios.conservative && (
                  <div className="scenario-card">
                    <h4>Conservative</h4>
                    <p className="scenario-label">Inflation-adjusted corpus</p>
                    <p className="scenario-number">
                      {formatCurrency(
                        scenarios.conservative.inflationAdjustedCorpus,
                        inputs.currency
                      )}
                    </p>
                  </div>
                )}

                {scenarios.base && (
                  <div className="scenario-card">
                    <h4>Base Case</h4>
                    <p className="scenario-label">Inflation-adjusted corpus</p>
                    <p className="scenario-number">
                      {formatCurrency(scenarios.base.inflationAdjustedCorpus, inputs.currency)}
                    </p>
                  </div>
                )}

                {scenarios.optimistic && (
                  <div className="scenario-card">
                    <h4>Optimistic</h4>
                    <p className="scenario-label">Inflation-adjusted corpus</p>
                    <p className="scenario-number">
                      {formatCurrency(
                        scenarios.optimistic.inflationAdjustedCorpus,
                        inputs.currency
                      )}
                    </p>
                  </div>
                )}
              </div>

              {/* Placeholder for future chart extension */}
              <p className="muted-text xsmall">
                You can extend this card to include charts (e.g., corpus growth over time)
                using the same projections.
              </p>
            </>
          )}
        </section>
      </main>
    </div>
  );
};

export default RetirementPlanner;

