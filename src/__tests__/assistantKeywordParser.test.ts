import { describe, expect, it } from "vitest";
import { parseAssistantQuestion } from "@/lib/assistantKeywordParser";

describe("assistant keyword parser", () => {
  it("detects salary income and donations", () => {
    const parsed = parseAssistantQuestion("I have salary income and donations");

    expect(parsed.incomeSources).toContain("salaryIncome");
    expect(parsed.deductionsOrExpenses).toContain("donations");
  });

  it("detects freelancer and home-office signals", () => {
    const parsed = parseAssistantQuestion("I am a freelancer with home-office expenses");

    expect(parsed.filingType).toBe("selfEmployed");
    expect(parsed.incomeSources).toContain("freelanceIncome");
    expect(parsed.deductionsOrExpenses).toContain("homeOfficeExpenses");
  });

  it("detects incorporated company with no revenue", () => {
    const parsed = parseAssistantQuestion("I own an incorporated company with no revenue");

    expect(parsed.filingType).toBe("incorporatedCompany");
    expect(parsed.companyRevenue).toBe("noRevenue");
  });

  it("detects investment and rental income", () => {
    const parsed = parseAssistantQuestion("I have investment income and rental income");

    expect(parsed.incomeSources).toEqual(expect.arrayContaining(["investmentIncome", "rentalIncome"]));
  });

  it("detects expert full-service preference", () => {
    const parsed = parseAssistantQuestion("I want someone else to file for me");

    expect(parsed.helpPreference).toBe("expertFilesForMe");
  });

  it("detects product comparison questions", () => {
    const parsed = parseAssistantQuestion("What is the difference between Premier and Self-Employed?");

    expect(parsed.mentionedProducts).toEqual(expect.arrayContaining(["premier", "self-employed"]));
    expect(parsed.wantsComparison).toBe(true);
  });

  it("detects product feature support questions", () => {
    const parsed = parseAssistantQuestion("Can Free handle donations?");

    expect(parsed.mentionedProducts).toContain("free");
    expect(parsed.mentionedFeatures).toContain("donations");
    expect(parsed.asksFeatureSupport).toBe(true);
  });
});
