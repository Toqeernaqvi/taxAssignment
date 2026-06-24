import { getRecommendation } from "@/lib/recommendationEngine";
import type { ProductId } from "@/types/product";
import type { RecommendationAnswers } from "@/types/recommendation";

export type RecommendationDevScenario = {
  name: string;
  answers: RecommendationAnswers;
  expectedProductId: ProductId;
};

export const recommendationDevScenarios: RecommendationDevScenario[] = [
  {
    name: "Salary only",
    answers: {
      filingType: "personal",
      incomeSources: ["salaryIncome"],
      deductionsOrExpenses: ["noSpecialDeductions"],
      helpPreference: "fileMyself",
    },
    expectedProductId: "free",
  },
  {
    name: "Salary + donations",
    answers: {
      filingType: "personal",
      incomeSources: ["salaryIncome"],
      deductionsOrExpenses: ["donations"],
      helpPreference: "fileMyself",
    },
    expectedProductId: "deluxe",
  },
  {
    name: "Investment income",
    answers: {
      filingType: "personal",
      incomeSources: ["investmentIncome"],
      deductionsOrExpenses: ["noSpecialDeductions"],
      helpPreference: "fileMyself",
    },
    expectedProductId: "premier",
  },
  {
    name: "Rental income",
    answers: {
      filingType: "personal",
      incomeSources: ["rentalIncome"],
      deductionsOrExpenses: ["noSpecialDeductions"],
      helpPreference: "fileMyself",
    },
    expectedProductId: "premier",
  },
  {
    name: "Freelance income",
    answers: {
      filingType: "selfEmployed",
      incomeSources: ["freelanceIncome"],
      deductionsOrExpenses: ["noSpecialDeductions"],
      helpPreference: "fileMyself",
    },
    expectedProductId: "self-employed",
  },
  {
    name: "Home-office expenses",
    answers: {
      filingType: "personal",
      incomeSources: ["salaryIncome"],
      deductionsOrExpenses: ["homeOfficeExpenses"],
      helpPreference: "fileMyself",
    },
    expectedProductId: "self-employed",
  },
  {
    name: "Wants expert help",
    answers: {
      filingType: "personal",
      incomeSources: ["salaryIncome"],
      deductionsOrExpenses: ["donations"],
      helpPreference: "expertHelp",
    },
    expectedProductId: "expert-assist",
  },
  {
    name: "Wants expert to file",
    answers: {
      filingType: "personal",
      incomeSources: ["investmentIncome"],
      deductionsOrExpenses: ["donations"],
      helpPreference: "expertFilesForMe",
    },
    expectedProductId: "expert-full-service",
  },
  {
    name: "Incorporated company with revenue",
    answers: {
      filingType: "incorporatedCompany",
      incomeSources: ["businessRevenue"],
      deductionsOrExpenses: ["businessExpenses"],
      helpPreference: "fileMyself",
      companyRevenue: "hasRevenue",
    },
    expectedProductId: "business-corporate",
  },
  {
    name: "Incorporated company with no revenue",
    answers: {
      filingType: "incorporatedCompany",
      incomeSources: ["businessRevenue"],
      deductionsOrExpenses: ["noSpecialDeductions"],
      helpPreference: "fileMyself",
      companyRevenue: "noRevenue",
    },
    expectedProductId: "nil-corporate-return",
  },
  {
    name: "Corporate + expert help",
    answers: {
      filingType: "incorporatedCompany",
      incomeSources: ["businessRevenue"],
      deductionsOrExpenses: ["businessExpenses"],
      helpPreference: "expertHelp",
      companyRevenue: "hasRevenue",
    },
    expectedProductId: "business-corporate",
  },
  {
    name: "Donations + investment income",
    answers: {
      filingType: "personal",
      incomeSources: ["investmentIncome"],
      deductionsOrExpenses: ["donations"],
      helpPreference: "fileMyself",
    },
    expectedProductId: "premier",
  },
  {
    name: "Donations + freelance income",
    answers: {
      filingType: "selfEmployed",
      incomeSources: ["freelanceIncome"],
      deductionsOrExpenses: ["donations"],
      helpPreference: "fileMyself",
    },
    expectedProductId: "self-employed",
  },
];

export function runRecommendationDevTests() {
  return recommendationDevScenarios.map((scenario) => {
    const result = getRecommendation(scenario.answers);

    return {
      name: scenario.name,
      expectedProductId: scenario.expectedProductId,
      actualProductId: result.recommendedProductId,
      passed: result.recommendedProductId === scenario.expectedProductId,
    };
  });
}
