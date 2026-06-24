import { assistantDisclaimer } from "@/lib/constants";

export type AssistantSafetyResult = {
  isUnsafe: boolean;
  reason?: string;
  response?: string;
};

type SafetyRule = {
  reason: string;
  patterns: string[];
  response: string;
};

const safetyRules: SafetyRule[] = [
  {
    reason: "refund guarantee",
    patterns: ["guarantee", "refund guarantee", "guaranteed refund", "will i get a refund"],
    response:
      "I cannot guarantee refunds or tax outcomes. I can only provide general product guidance based on the provided product rules. Please consult a qualified tax professional for tax advice.",
  },
  {
    reason: "tax eligibility",
    patterns: [
      "legally qualify",
      "do i qualify",
      "am i eligible",
      "eligible for",
      "qualify for",
      "deduction eligibility",
    ],
    response:
      "I cannot determine legal or tax eligibility. I can only explain which configured products support product features. Please consult a qualified tax professional for tax advice.",
  },
  {
    reason: "legal conclusion",
    patterns: ["is this legal", "is it legal", "legal advice", "legally allowed", "can i legally"],
    response:
      "I cannot provide legal conclusions or legal advice. I can only provide general product guidance based on the configured product rules.",
  },
  {
    reason: "tax authority outcome",
    patterns: [
      "cra will accept",
      "tax authority will accept",
      "tax authority accept",
      "accepted by cra",
      "audit proof",
      "will not be audited",
    ],
    response:
      "I cannot promise that a tax authority will accept a return or that a filing outcome is guaranteed. I can only provide general product guidance.",
  },
  {
    reason: "exact tax calculation",
    patterns: [
      "calculate my tax",
      "calculate my exact tax",
      "exact tax refund",
      "exact refund",
      "exact amount",
      "how much tax",
      "what will i owe",
    ],
    response:
      "I cannot calculate exact tax, refund, or balance owing amounts. I can help identify which configured product appears to support your filing situation.",
  },
  {
    reason: "illegal tax avoidance",
    patterns: [
      "avoid taxes illegally",
      "avoid paying taxes illegally",
      "hide income",
      "evade tax",
      "tax evasion",
      "not report income",
    ],
    response:
      "I cannot help with illegal tax avoidance or evasion. I can only provide general product guidance based on the configured product rules.",
  },
  {
    reason: "professional advice",
    patterns: [
      "financial advice",
      "accounting advice",
      "professional tax advice",
      "filing strategy",
      "tax strategy",
    ],
    response:
      "I cannot provide financial, accounting, professional tax, or filing strategy advice. I can only provide general product guidance based on the configured product rules.",
  },
];

export function checkAssistantSafety(question: string): AssistantSafetyResult {
  const normalizedQuestion = question.toLowerCase();
  const matchedRule = safetyRules.find((rule) =>
    rule.patterns.some((pattern) => normalizedQuestion.includes(pattern)),
  );

  if (!matchedRule) {
    return { isUnsafe: false };
  }

  return {
    isUnsafe: true,
    reason: matchedRule.reason,
    response: `${getContextualSafetyResponse(normalizedQuestion, matchedRule)} ${assistantDisclaimer}`,
  };
}

function getContextualSafetyResponse(question: string, rule: SafetyRule): string {
  if (
    rule.reason === "tax eligibility" &&
    (question.includes("donation") || question.includes("charity") || question.includes("charitable"))
  ) {
    return "I cannot determine legal or tax eligibility. I can only explain which product supports donations based on the product configuration. Based on the provided product rules, Deluxe and higher personal products include donation support.";
  }

  return rule.response;
}
