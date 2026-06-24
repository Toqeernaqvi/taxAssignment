export type AssistantRequest = {
  question: string;
};

export type AssistantConfidence = "low" | "medium" | "high";

export type AssistantIntent =
  | "recommendation"
  | "productComparison"
  | "featureSupport"
  | "productExplanation"
  | "safety"
  | "unknown";

export type AssistantResponse = {
  answer: string;
  intent: AssistantIntent;
  recommendedProductId?: string;
  recommendedProductName?: string;
  confidence: AssistantConfidence;
  reasons: string[];
  matchedSignals: string[];
  warnings: string[];
  disclaimer: string;
};
