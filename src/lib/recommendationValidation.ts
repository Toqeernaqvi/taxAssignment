import {
  ADVANCED_DEDUCTIONS,
  EXPERT_HELP_PREFERENCES,
  PERSONAL_ONLY_INCOME_SOURCES,
} from "@/lib/recommendationRules";
import type {
  CompanyRevenue,
  DeductionOrExpense,
  FilingType,
  HelpPreference,
  IncomeSource,
  RecommendationAnswers,
  RecommendationValidationResult,
} from "@/types/recommendation";

const filingTypes: readonly FilingType[] = ["personal", "selfEmployed", "incorporatedCompany"];
const incomeSources: readonly IncomeSource[] = [
  "salaryIncome",
  "studentIncome",
  "investmentIncome",
  "capitalGains",
  "rentalIncome",
  "freelanceIncome",
  "gigWorkIncome",
  "businessRevenue",
  "foreignIncome",
];
const deductionsOrExpenses: readonly DeductionOrExpense[] = [
  "medicalExpenses",
  "donations",
  "employmentExpenses",
  "homeOfficeExpenses",
  "vehicleExpenses",
  "businessExpenses",
  "noSpecialDeductions",
];
const helpPreferences: readonly HelpPreference[] = ["fileMyself", "expertHelp", "expertFilesForMe"];
const companyRevenueOptions: readonly CompanyRevenue[] = ["hasRevenue", "noRevenue"];

export function validateRecommendationAnswers(
  answers: unknown,
): RecommendationValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const answerRecord = isRecord(answers) ? answers : null;
  const filingType = answerRecord?.filingType;
  const selectedIncomeSources = Array.isArray(answerRecord?.incomeSources)
    ? answerRecord.incomeSources
    : [];
  const selectedDeductionsOrExpenses = Array.isArray(answerRecord?.deductionsOrExpenses)
    ? answerRecord.deductionsOrExpenses
    : [];
  const validIncomeSources = selectedIncomeSources.filter((incomeSource) =>
    isAllowedValue(incomeSource, incomeSources),
  );
  const validDeductionsOrExpenses = selectedDeductionsOrExpenses.filter((deduction) =>
    isAllowedValue(deduction, deductionsOrExpenses),
  );
  const helpPreference = answerRecord?.helpPreference;
  const companyRevenue = answerRecord?.companyRevenue;

  if (!answerRecord) {
    errors.push("Recommendation answers are required.");
  }

  if (!filingType) {
    errors.push("Filing type is required.");
  } else if (!isAllowedValue(filingType, filingTypes)) {
    errors.push("Filing type is not supported.");
  }

  if (!Array.isArray(answerRecord?.incomeSources)) {
    errors.push("Income sources must be an array.");
  } else if (selectedIncomeSources.length === 0) {
    errors.push("At least one income source is required.");
  } else {
    const unsupportedIncomeSources = selectedIncomeSources.filter(
      (incomeSource) => !isAllowedValue(incomeSource, incomeSources),
    );

    if (unsupportedIncomeSources.length > 0) {
      errors.push("One or more income sources are not supported.");
    }
  }

  if (!Array.isArray(answerRecord?.deductionsOrExpenses)) {
    errors.push("Deductions or expenses must be an array.");
  } else if (selectedDeductionsOrExpenses.length === 0) {
    errors.push("At least one deduction option is required.");
  } else {
    const unsupportedDeductions = selectedDeductionsOrExpenses.filter(
      (deduction) => !isAllowedValue(deduction, deductionsOrExpenses),
    );

    if (unsupportedDeductions.length > 0) {
      errors.push("One or more deductions or expenses are not supported.");
    }
  }

  if (!helpPreference) {
    errors.push("Help preference is required.");
  } else if (!isAllowedValue(helpPreference, helpPreferences)) {
    errors.push("Help preference is not supported.");
  }

  if (filingType === "incorporatedCompany" && !companyRevenue) {
    errors.push("Company revenue is required for incorporated company filing.");
  }

  if (
    companyRevenue &&
    !isAllowedValue(companyRevenue, companyRevenueOptions)
  ) {
    errors.push("Company revenue status is not supported.");
  }

  const hasNoSpecialDeductions = validDeductionsOrExpenses.includes("noSpecialDeductions");
  const selectedAdvancedDeductions = validDeductionsOrExpenses.filter((deduction) =>
    ADVANCED_DEDUCTIONS.includes(deduction),
  );

  if (hasNoSpecialDeductions && selectedAdvancedDeductions.length > 0) {
    warnings.push(
      "No special deductions was selected with other deductions or expenses. Advanced deductions will still be evaluated.",
    );
  }

  const personalOnlyIncomeSources = validIncomeSources.filter((incomeSource) =>
    PERSONAL_ONLY_INCOME_SOURCES.includes(incomeSource),
  );

  if (filingType === "incorporatedCompany" && personalOnlyIncomeSources.length > 0) {
    warnings.push(
      "Incorporated company filing was selected with personal income sources. Corporate rules will be evaluated first.",
    );
  }

  if (filingType === "personal" && validIncomeSources.includes("businessRevenue")) {
    warnings.push(
      "Personal return was selected with business revenue. Business revenue may require a self-employed or corporate product.",
    );
  }

  if (
    filingType === "incorporatedCompany" &&
    isAllowedValue(helpPreference, helpPreferences) &&
    EXPERT_HELP_PREFERENCES.includes(helpPreference)
  ) {
    warnings.push("Corporate rules override personal expert-help products.");
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

export function isRecommendationAnswers(answers: unknown): answers is RecommendationAnswers {
  return validateRecommendationAnswers(answers).isValid;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAllowedValue<TValue extends string>(
  value: unknown,
  allowedValues: readonly TValue[],
): value is TValue {
  return typeof value === "string" && allowedValues.some((allowedValue) => allowedValue === value);
}
