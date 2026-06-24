import { describe, expect, it } from "vitest";
import { validateRecommendationAnswers } from "@/lib/recommendationValidation";
import type { RecommendationAnswers } from "@/types/recommendation";

const validPersonalAnswers: RecommendationAnswers = {
  filingType: "personal",
  incomeSources: ["salaryIncome"],
  deductionsOrExpenses: ["noSpecialDeductions"],
  helpPreference: "fileMyself",
  companyRevenue: null,
};

describe("recommendation validation", () => {
  it("requires filing type", () => {
    const validation = validateRecommendationAnswers({ ...validPersonalAnswers, filingType: null });

    expect(validation.isValid).toBe(false);
    expect(validation.errors).toContain("Filing type is required.");
  });

  it("requires income sources", () => {
    const validation = validateRecommendationAnswers({ ...validPersonalAnswers, incomeSources: [] });

    expect(validation.isValid).toBe(false);
    expect(validation.errors).toContain("At least one income source is required.");
  });

  it("requires help preference", () => {
    const validation = validateRecommendationAnswers({ ...validPersonalAnswers, helpPreference: null });

    expect(validation.isValid).toBe(false);
    expect(validation.errors).toContain("Help preference is required.");
  });

  it("requires company revenue for incorporated companies", () => {
    const validation = validateRecommendationAnswers({
      ...validPersonalAnswers,
      filingType: "incorporatedCompany",
      incomeSources: ["businessRevenue"],
      companyRevenue: null,
    });

    expect(validation.isValid).toBe(false);
    expect(validation.errors).toContain("Company revenue is required for incorporated company filing.");
  });

  it("does not require company revenue for personal returns", () => {
    const validation = validateRecommendationAnswers(validPersonalAnswers);

    expect(validation.isValid).toBe(true);
    expect(validation.errors).toHaveLength(0);
  });

  it("warns for no special deductions plus donations", () => {
    const validation = validateRecommendationAnswers({
      ...validPersonalAnswers,
      deductionsOrExpenses: ["noSpecialDeductions", "donations"],
    });

    expect(validation.isValid).toBe(true);
    expect(validation.errors).toHaveLength(0);
    expect(validation.warnings.join(" ")).toContain("No special deductions");
  });

  it("warns for incorporated company plus personal income source", () => {
    const validation = validateRecommendationAnswers({
      ...validPersonalAnswers,
      filingType: "incorporatedCompany",
      incomeSources: ["salaryIncome"],
      companyRevenue: "hasRevenue",
    });

    expect(validation.isValid).toBe(true);
    expect(validation.warnings.join(" ")).toContain("personal income sources");
  });

  it("warns for personal return plus business revenue", () => {
    const validation = validateRecommendationAnswers({
      ...validPersonalAnswers,
      incomeSources: ["businessRevenue"],
    });

    expect(validation.isValid).toBe(true);
    expect(validation.warnings.join(" ")).toContain("Business revenue");
  });

  it("warns that corporate rules override personal expert-help products", () => {
    const validation = validateRecommendationAnswers({
      ...validPersonalAnswers,
      filingType: "incorporatedCompany",
      incomeSources: ["businessRevenue"],
      helpPreference: "expertHelp",
      companyRevenue: "hasRevenue",
    });

    expect(validation.isValid).toBe(true);
    expect(validation.warnings).toContain("Corporate rules override personal expert-help products.");
  });
});
