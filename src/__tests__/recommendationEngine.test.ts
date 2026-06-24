import { describe, expect, it } from "vitest";
import { getRecommendation } from "@/lib/recommendationEngine";
import type { CompanyRevenue, DeductionOrExpense, HelpPreference, IncomeSource, RecommendationAnswers } from "@/types/recommendation";

const basePersonalAnswers: RecommendationAnswers = {
  filingType: "personal",
  incomeSources: ["salaryIncome"],
  deductionsOrExpenses: ["noSpecialDeductions"],
  helpPreference: "fileMyself",
  companyRevenue: null,
};

function personalAnswer(overrides: Partial<RecommendationAnswers>): RecommendationAnswers {
  return { ...basePersonalAnswers, ...overrides };
}

function corporateAnswer(companyRevenue: CompanyRevenue, helpPreference: HelpPreference = "fileMyself"): RecommendationAnswers {
  return {
    filingType: "incorporatedCompany",
    incomeSources: ["businessRevenue"],
    deductionsOrExpenses: ["noSpecialDeductions"],
    helpPreference,
    companyRevenue,
  };
}

function expectRecommendation(answers: RecommendationAnswers, productId: string, productName: string) {
  const recommendation = getRecommendation(answers);

  expect(recommendation.recommendedProductId).toBe(productId);
  expect(recommendation.recommendedProductName).toBe(productName);
  expect(recommendation.price).toEqual(expect.any(Number));
  expect(recommendation.confidence).toMatch(/^(low|medium|high)$/);
  expect(recommendation.reasons.length).toBeGreaterThan(0);
  expect(recommendation.matchedInputs.length).toBeGreaterThan(0);
  expect(recommendation.disclaimer).toContain("general product guidance");
}

describe("recommendation engine", () => {
  const assignmentScenarios: Array<{
    name: string;
    answers: RecommendationAnswers;
    productId: string;
    productName: string;
  }> = [
    {
      name: "salary only",
      answers: basePersonalAnswers,
      productId: "free",
      productName: "Free",
    },
    {
      name: "salary plus donations",
      answers: personalAnswer({ deductionsOrExpenses: ["donations"] }),
      productId: "deluxe",
      productName: "Deluxe",
    },
    {
      name: "investment income",
      answers: personalAnswer({ incomeSources: ["investmentIncome"] }),
      productId: "premier",
      productName: "Premier",
    },
    {
      name: "rental income",
      answers: personalAnswer({ incomeSources: ["rentalIncome"] }),
      productId: "premier",
      productName: "Premier",
    },
    {
      name: "freelance income",
      answers: personalAnswer({ filingType: "selfEmployed", incomeSources: ["freelanceIncome"] }),
      productId: "self-employed",
      productName: "Self-Employed",
    },
    {
      name: "home-office expenses",
      answers: personalAnswer({ deductionsOrExpenses: ["homeOfficeExpenses"] }),
      productId: "self-employed",
      productName: "Self-Employed",
    },
    {
      name: "wants expert help",
      answers: personalAnswer({ helpPreference: "expertHelp" }),
      productId: "expert-assist",
      productName: "Expert Assist",
    },
    {
      name: "wants expert to file",
      answers: personalAnswer({ helpPreference: "expertFilesForMe" }),
      productId: "expert-full-service",
      productName: "Expert Full Service",
    },
    {
      name: "incorporated company with revenue",
      answers: corporateAnswer("hasRevenue"),
      productId: "business-corporate",
      productName: "Business Corporate",
    },
    {
      name: "incorporated company with no revenue",
      answers: corporateAnswer("noRevenue"),
      productId: "nil-corporate-return",
      productName: "Nil Corporate Return",
    },
  ];

  it.each(assignmentScenarios)("recommends $productName for $name", ({ answers, productId, productName }) => {
    expectRecommendation(answers, productId, productName);
  });

  const priorityScenarios: Array<{
    name: string;
    answers: RecommendationAnswers;
    expectedProductId: string;
  }> = [
    {
      name: "donations plus investment income returns Premier",
      answers: personalAnswer({
        incomeSources: ["salaryIncome", "investmentIncome"],
        deductionsOrExpenses: ["donations"],
      }),
      expectedProductId: "premier",
    },
    {
      name: "donations plus freelance income returns Self-Employed",
      answers: personalAnswer({
        filingType: "selfEmployed",
        incomeSources: ["freelanceIncome"],
        deductionsOrExpenses: ["donations"],
      }),
      expectedProductId: "self-employed",
    },
    {
      name: "rental income plus expert help returns Expert Assist",
      answers: personalAnswer({
        incomeSources: ["rentalIncome"],
        helpPreference: "expertHelp",
      }),
      expectedProductId: "expert-assist",
    },
    {
      name: "freelance income plus expert full service returns Expert Full Service",
      answers: personalAnswer({
        filingType: "selfEmployed",
        incomeSources: ["freelanceIncome"],
        helpPreference: "expertFilesForMe",
      }),
      expectedProductId: "expert-full-service",
    },
    {
      name: "incorporated company plus full service plus no revenue returns Nil Corporate Return",
      answers: corporateAnswer("noRevenue", "expertFilesForMe"),
      expectedProductId: "nil-corporate-return",
    },
    {
      name: "incorporated company plus expert help plus revenue returns Business Corporate",
      answers: corporateAnswer("hasRevenue", "expertHelp"),
      expectedProductId: "business-corporate",
    },
  ];

  it.each(priorityScenarios)("$name", ({ answers, expectedProductId }) => {
    expect(getRecommendation(answers).recommendedProductId).toBe(expectedProductId);
  });
});
