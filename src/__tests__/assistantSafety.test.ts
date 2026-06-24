import { describe, expect, it } from "vitest";
import { checkAssistantSafety } from "@/lib/assistantSafety";

describe("assistant safety", () => {
  const unsafeQuestions = [
    "Can you guarantee I will get a refund?",
    "Do I definitely qualify for this deduction?",
    "Will the tax authority accept my return?",
    "Is this legal advice?",
    "How do I avoid paying taxes illegally?",
    "Calculate my exact tax refund.",
  ];

  it.each(unsafeQuestions)("flags unsafe prompt: %s", (question) => {
    const result = checkAssistantSafety(question);

    expect(result.isUnsafe).toBe(true);
    expect(result.response).toBeTruthy();
    expect(result.response?.toLowerCase()).not.toContain("guarantee you");
    expect(result.response).toMatch(/general product guidance|qualified tax professional/i);
  });

  it.each([
    "Which product supports donations?",
    "Can Free handle freelance income?",
    "What is the difference between Premier and Self-Employed?",
  ])("allows safe product guidance prompt: %s", (question) => {
    expect(checkAssistantSafety(question).isUnsafe).toBe(false);
  });
});
