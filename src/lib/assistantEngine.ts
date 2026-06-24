import { products } from "@/data/products";
import { assistantDisclaimer } from "@/lib/constants";
import { parseAssistantQuestion, type ParsedAssistantQuestion } from "@/lib/assistantKeywordParser";
import { checkAssistantSafety } from "@/lib/assistantSafety";
import {
  compareProducts,
  describeFeatureSupport,
  getUnknownAssistantAnswer,
  summarizeProduct,
} from "@/lib/assistantResponses";
import { productFeatureLabels } from "@/lib/productFeatures";
import { formatPrice, getProductById } from "@/lib/productUtils";
import { getRecommendation } from "@/lib/recommendationEngine";
import type { AssistantIntent, AssistantResponse } from "@/types/assistant";
import type { Product, ProductFeatureKey, ProductId } from "@/types/product";
import type {
  DeductionOrExpense,
  FilingType,
  HelpPreference,
  IncomeSource,
  RecommendationAnswers,
} from "@/types/recommendation";

const featureSuggestedProductIds: Partial<Record<ProductFeatureKey, ProductId>> = {
  donations: "deluxe",
  medicalExpenses: "deluxe",
  employmentExpenses: "deluxe",
  investmentIncome: "premier",
  capitalGains: "premier",
  rentalIncome: "premier",
  foreignIncome: "premier",
  freelanceIncome: "self-employed",
  gigWorkIncome: "self-employed",
  homeOfficeExpenses: "self-employed",
  vehicleExpenses: "self-employed",
  businessExpenses: "self-employed",
  businessRevenue: "business-corporate",
  expertHelp: "expert-assist",
  fullService: "expert-full-service",
  corporateFiling: "business-corporate",
  nilCorporateReturn: "nil-corporate-return",
  noRevenueCompany: "nil-corporate-return",
};

// Deterministic simulated assistant. This keeps the API shape ready for a future LLM
// while grounding every answer in configured products and rules.
export function answerAssistantQuestion(question: string): AssistantResponse {
  const safetyResult = checkAssistantSafety(question);

  if (safetyResult.isUnsafe) {
    return {
      answer: safetyResult.response ?? assistantDisclaimer,
      intent: "safety",
      confidence: "high",
      reasons: [safetyResult.reason ?? "The question asks for guidance outside product selection."],
      matchedSignals: [],
      warnings: ["The assistant cannot provide tax outcomes, guarantees, or professional advice."],
      disclaimer: assistantDisclaimer,
    };
  }

  const parsedQuestion = parseAssistantQuestion(question);
  const intent = getIntent(parsedQuestion);

  if (intent === "productComparison") {
    return answerProductComparison(parsedQuestion);
  }

  if (intent === "featureSupport") {
    return answerFeatureSupport(parsedQuestion);
  }

  if (intent === "productExplanation") {
    return answerProductExplanation(parsedQuestion);
  }

  if (intent === "recommendation") {
    return answerRecommendation(parsedQuestion);
  }

  return {
    answer: getUnknownAssistantAnswer(),
    intent: "unknown",
    confidence: "low",
    reasons: ["The question did not include enough product-selection signals."],
    matchedSignals: getMatchedSignals(parsedQuestion),
    warnings: ["Try adding a filing type, income source, deduction, help preference, product, or feature."],
    disclaimer: assistantDisclaimer,
  };
}

function getIntent(parsedQuestion: ParsedAssistantQuestion): AssistantIntent {
  if (parsedQuestion.wantsComparison && parsedQuestion.mentionedProducts.length >= 2) {
    return "productComparison";
  }

  if (
    parsedQuestion.asksFeatureSupport &&
    parsedQuestion.mentionedProducts.length >= 1 &&
    parsedQuestion.mentionedFeatures.length >= 1
  ) {
    return "featureSupport";
  }

  if (
    parsedQuestion.mentionedProducts.length === 1 &&
    /what is|explain|who is|best for|what's/.test(parsedQuestion.rawQuestion.toLowerCase())
  ) {
    return "productExplanation";
  }

  if (
    parsedQuestion.filingType ||
    parsedQuestion.incomeSources.length > 0 ||
    parsedQuestion.deductionsOrExpenses.length > 0 ||
    parsedQuestion.helpPreference ||
    parsedQuestion.companyRevenue
  ) {
    return "recommendation";
  }

  return "unknown";
}

function answerRecommendation(parsedQuestion: ParsedAssistantQuestion): AssistantResponse {
  if (parsedQuestion.filingType === "incorporatedCompany" && !parsedQuestion.companyRevenue) {
    return {
      answer:
        "I can help narrow this down, but I need to know whether the incorporated company had revenue. If it had revenue, Business Corporate applies based on the product rules. If it had no revenue, Nil Corporate Return applies.",
      intent: "recommendation",
      confidence: "low",
      reasons: ["Incorporated company filing depends on company revenue status."],
      matchedSignals: getMatchedSignals(parsedQuestion),
      warnings: ["Company revenue status is needed before recommending a corporate product."],
      disclaimer: assistantDisclaimer,
    };
  }

  const answers = buildRecommendationAnswers(parsedQuestion);
  const recommendation = getRecommendation(answers);
  const product = getProductById(recommendation.recommendedProductId);
  const inferredWarnings = getInferenceWarnings(parsedQuestion, answers);
  const answer = [
    `Based on the provided product rules, ${recommendation.recommendedProductName} appears suitable.`,
    recommendation.reasons.join(" "),
    product ? `${product.name} is priced at ${formatPrice(product)}.` : "",
    recommendation.optionalUpgrade
      ? `Optional upgrade note: ${recommendation.optionalUpgrade.reason}`
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  return {
    answer,
    intent: "recommendation",
    recommendedProductId: recommendation.recommendedProductId,
    recommendedProductName: recommendation.recommendedProductName,
    confidence: inferredWarnings.length > 0 ? "medium" : recommendation.confidence,
    reasons: recommendation.reasons,
    matchedSignals: uniqueList([...getMatchedSignals(parsedQuestion), ...recommendation.matchedInputs]),
    warnings: uniqueList([...(recommendation.warnings ?? []), ...inferredWarnings]),
    disclaimer: assistantDisclaimer,
  };
}

function answerProductComparison(parsedQuestion: ParsedAssistantQuestion): AssistantResponse {
  const [firstProductId, secondProductId] = parsedQuestion.mentionedProducts;
  const firstProduct = getProductById(firstProductId);
  const secondProduct = getProductById(secondProductId);

  if (!firstProduct || !secondProduct) {
    return getUnknownResponse(parsedQuestion, "I could not find both products in the configured product data.");
  }

  return {
    answer: compareProducts(firstProduct, secondProduct),
    intent: "productComparison",
    confidence: "high",
    reasons: [
      `${firstProduct.name} and ${secondProduct.name} were detected in the question.`,
      "The comparison uses product price, category, best-for text, and supported features.",
    ],
    matchedSignals: getMatchedSignals(parsedQuestion),
    warnings: [],
    disclaimer: assistantDisclaimer,
  };
}

function answerFeatureSupport(parsedQuestion: ParsedAssistantQuestion): AssistantResponse {
  const product = getProductById(parsedQuestion.mentionedProducts[0]);
  const featureKey = parsedQuestion.mentionedFeatures[0];

  if (!product || !featureKey) {
    return getUnknownResponse(parsedQuestion, "I could not identify both a configured product and a feature.");
  }

  const supportsFeature = product.supports[featureKey];
  const suggestedProduct = supportsFeature ? undefined : getSuggestedProductForFeature(featureKey, product);
  const suggestion = suggestedProduct
    ? ` ${suggestedProduct.name} appears more suitable for ${productFeatureLabels[
        featureKey
      ].toLowerCase()} based on the configured product rules.`
    : "";

  return {
    answer: `${describeFeatureSupport(product, featureKey)}${suggestion}`,
    intent: "featureSupport",
    recommendedProductId: suggestedProduct?.id,
    recommendedProductName: suggestedProduct?.name,
    confidence: "high",
    reasons: [
      `${product.name} was detected in the question.`,
      `${productFeatureLabels[featureKey]} was detected as the feature being checked.`,
    ],
    matchedSignals: getMatchedSignals(parsedQuestion),
    warnings: supportsFeature ? [] : [`${product.name} does not support ${productFeatureLabels[featureKey]}.`],
    disclaimer: assistantDisclaimer,
  };
}

function answerProductExplanation(parsedQuestion: ParsedAssistantQuestion): AssistantResponse {
  const product = getProductById(parsedQuestion.mentionedProducts[0]);

  if (!product) {
    return getUnknownResponse(parsedQuestion, "I could not identify a configured product to explain.");
  }

  return {
    answer: summarizeProduct(product),
    intent: "productExplanation",
    recommendedProductId: product.id,
    recommendedProductName: product.name,
    confidence: "high",
    reasons: [`${product.name} was detected in the question.`],
    matchedSignals: getMatchedSignals(parsedQuestion),
    warnings: [],
    disclaimer: assistantDisclaimer,
  };
}

function buildRecommendationAnswers(parsedQuestion: ParsedAssistantQuestion): RecommendationAnswers {
  const filingType = inferFilingType(parsedQuestion);

  return {
    filingType,
    incomeSources: inferIncomeSources(parsedQuestion, filingType),
    deductionsOrExpenses: inferDeductions(parsedQuestion),
    helpPreference: parsedQuestion.helpPreference ?? "fileMyself",
    companyRevenue: filingType === "incorporatedCompany" ? parsedQuestion.companyRevenue : null,
  };
}

function inferFilingType(parsedQuestion: ParsedAssistantQuestion): FilingType {
  if (parsedQuestion.filingType) {
    return parsedQuestion.filingType;
  }

  if (parsedQuestion.companyRevenue) {
    return "incorporatedCompany";
  }

  if (
    parsedQuestion.incomeSources.some((incomeSource) =>
      ["freelanceIncome", "gigWorkIncome", "businessRevenue"].includes(incomeSource),
    ) ||
    parsedQuestion.deductionsOrExpenses.some((deduction) =>
      ["businessExpenses", "homeOfficeExpenses", "vehicleExpenses"].includes(deduction),
    )
  ) {
    return "selfEmployed";
  }

  return "personal";
}

function inferIncomeSources(
  parsedQuestion: ParsedAssistantQuestion,
  filingType: FilingType,
): IncomeSource[] {
  if (parsedQuestion.incomeSources.length > 0) {
    return parsedQuestion.incomeSources;
  }

  if (filingType === "incorporatedCompany") {
    return ["businessRevenue"];
  }

  if (filingType === "selfEmployed") {
    return ["freelanceIncome"];
  }

  return ["salaryIncome"];
}

function inferDeductions(parsedQuestion: ParsedAssistantQuestion): DeductionOrExpense[] {
  const advancedDeductions = parsedQuestion.deductionsOrExpenses.filter(
    (deduction) => deduction !== "noSpecialDeductions",
  );

  return advancedDeductions.length > 0 ? advancedDeductions : ["noSpecialDeductions"];
}

function getInferenceWarnings(
  parsedQuestion: ParsedAssistantQuestion,
  answers: RecommendationAnswers,
): string[] {
  const warnings: string[] = [];

  if (!parsedQuestion.filingType) {
    warnings.push(`Filing type was inferred as ${answers.filingType}.`);
  }

  if (parsedQuestion.incomeSources.length === 0) {
    warnings.push("Income source was inferred so the recommendation engine could evaluate the question.");
  }

  if (parsedQuestion.deductionsOrExpenses.length === 0) {
    warnings.push("No special deductions were assumed because none were mentioned.");
  }

  if (!parsedQuestion.helpPreference) {
    warnings.push("File myself was assumed because no help preference was mentioned.");
  }

  return warnings;
}

function getSuggestedProductForFeature(featureKey: ProductFeatureKey, currentProduct: Product): Product | undefined {
  const suggestedProductId = featureSuggestedProductIds[featureKey];
  const preferredProduct = suggestedProductId ? getProductById(suggestedProductId) : undefined;

  if (preferredProduct?.supports[featureKey]) {
    return preferredProduct;
  }

  return products.find((product) => product.id !== currentProduct.id && product.supports[featureKey]);
}

function getMatchedSignals(parsedQuestion: ParsedAssistantQuestion): string[] {
  return [
    parsedQuestion.filingType ? `filingType:${parsedQuestion.filingType}` : "",
    ...parsedQuestion.incomeSources.map((incomeSource) => `incomeSources:${incomeSource}`),
    ...parsedQuestion.deductionsOrExpenses.map((deduction) => `deductionsOrExpenses:${deduction}`),
    parsedQuestion.helpPreference ? `helpPreference:${parsedQuestion.helpPreference}` : "",
    parsedQuestion.companyRevenue ? `companyRevenue:${parsedQuestion.companyRevenue}` : "",
    ...parsedQuestion.mentionedProducts.map((productId) => `product:${productId}`),
    ...parsedQuestion.mentionedFeatures.map((featureKey) => `feature:${featureKey}`),
  ].filter(Boolean);
}

function getUnknownResponse(parsedQuestion: ParsedAssistantQuestion, warning: string): AssistantResponse {
  return {
    answer: getUnknownAssistantAnswer(),
    intent: "unknown",
    confidence: "low",
    reasons: ["The assistant could not resolve the question against the configured product data."],
    matchedSignals: getMatchedSignals(parsedQuestion),
    warnings: [warning],
    disclaimer: assistantDisclaimer,
  };
}

function uniqueList(values: string[]): string[] {
  return Array.from(new Set(values));
}
