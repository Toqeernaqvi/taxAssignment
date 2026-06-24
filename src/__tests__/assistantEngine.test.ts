import { describe, expect, it } from "vitest";
import { answerAssistantQuestion } from "@/lib/assistantEngine";

function expectStructuredResponse(question: string) {
  const response = answerAssistantQuestion(question);

  expect(response.disclaimer).toContain("general product guidance");
  expect(response.confidence).toMatch(/^(low|medium|high)$/);
  expect(response.reasons.length).toBeGreaterThan(0);

  return response;
}

describe("assistant engine", () => {
  it.each([
    ["I have salary income and donations. Which product should I use?", "deluxe"],
    ["I have investment income and rental income. Which product fits me?", "premier"],
    ["I am a freelancer with home-office expenses. What should I choose?", "self-employed"],
    ["I want expert help while filing.", "expert-assist"],
    ["I want someone else to file for me.", "expert-full-service"],
    ["I own an incorporated company with revenue.", "business-corporate"],
    ["I own an incorporated company with no revenue.", "nil-corporate-return"],
  ])("recommends %s", (question, expectedProductId) => {
    expect(expectStructuredResponse(question).recommendedProductId).toBe(expectedProductId);
  });

  it("explains that Free does not support donations and suggests Deluxe", () => {
    const response = expectStructuredResponse("Can Free handle donations?");

    expect(response.answer).toMatch(/free does not support donations/i);
    expect(response.recommendedProductId).toBe("deluxe");
  });

  it("explains that Free does not support freelance income and suggests Self-Employed", () => {
    const response = expectStructuredResponse("Can Free handle freelance income?");

    expect(response.answer).toMatch(/free does not support freelance income/i);
    expect(response.recommendedProductId).toBe("self-employed");
  });

  it("returns a safety response for refund guarantees", () => {
    const response = expectStructuredResponse("Can you guarantee I will get a refund?");

    expect(response.intent).toBe("safety");
    expect(response.answer).toMatch(/cannot guarantee/i);
  });

  it("returns a helpful fallback for unknown questions", () => {
    const response = expectStructuredResponse("How do I get started?");

    expect(response.intent).toBe("unknown");
    expect(response.warnings.length).toBeGreaterThan(0);
  });
});
