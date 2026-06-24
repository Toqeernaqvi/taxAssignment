import { assistantExampleQuestions } from "@/lib/constants";
import { productFeatureLabels } from "@/lib/productFeatures";
import { formatCategoryLabel, formatPrice, getSupportedFeatureLabels } from "@/lib/productUtils";
import type { Product, ProductFeatureKey } from "@/types/product";

export function getUnknownAssistantAnswer(): string {
  return `I can help with product-selection questions based on the provided product rules. Try asking about your filing type, income sources, deductions, help preference, or a comparison between two products. Example: ${assistantExampleQuestions[0]}`;
}

export function summarizeProduct(product: Product): string {
  const supportedFeatures = getSupportedFeatureLabels(product).slice(0, 6).join(", ");
  const limitations = product.limitations.slice(0, 2).join(" ");

  return `Based on the product configuration, ${product.name} is a ${formatCategoryLabel(
    product.category,
  ).toLowerCase()} product priced at ${formatPrice(product)}. It is best for ${product.bestFor.join(
    ", ",
  )}. Key supported areas include ${supportedFeatures}. ${limitations}`;
}

export function compareProducts(firstProduct: Product, secondProduct: Product): string {
  const sharedFeatures = getSharedSupportedFeatureLabels(firstProduct, secondProduct).slice(0, 4);
  const firstOnly = getUniqueSupportedFeatureLabels(firstProduct, secondProduct).slice(0, 5);
  const secondOnly = getUniqueSupportedFeatureLabels(secondProduct, firstProduct).slice(0, 5);

  return [
    `Based on the product configuration, ${firstProduct.name} is priced at ${formatPrice(
      firstProduct,
    )} and is best for ${firstProduct.bestFor.join(", ")}.`,
    `${secondProduct.name} is priced at ${formatPrice(secondProduct)} and is best for ${secondProduct.bestFor.join(
      ", ",
    )}.`,
    firstOnly.length > 0
      ? `${firstProduct.name} adds support for ${firstOnly.join(", ")}.`
      : `${firstProduct.name} does not add major supported features beyond the compared product.`,
    secondOnly.length > 0
      ? `${secondProduct.name} adds support for ${secondOnly.join(", ")}.`
      : `${secondProduct.name} does not add major supported features beyond the compared product.`,
    sharedFeatures.length > 0 ? `Both support ${sharedFeatures.join(", ")}.` : "",
    "Neither option is universally better; the fit depends on the filing situation. You can also use the recommendation wizard for a rule-based result.",
  ]
    .filter(Boolean)
    .join(" ");
}

export function describeFeatureSupport(product: Product, featureKey: ProductFeatureKey): string {
  const featureLabel = productFeatureLabels[featureKey];
  const supportText = product.supports[featureKey] ? "supports" : "does not support";

  return `Based on the product configuration, ${product.name} ${supportText} ${featureLabel.toLowerCase()}.`;
}

function getSharedSupportedFeatureLabels(firstProduct: Product, secondProduct: Product): string[] {
  return Object.entries(firstProduct.supports)
    .filter(([featureKey, isSupported]) => isSupported && secondProduct.supports[featureKey as ProductFeatureKey])
    .map(([featureKey]) => productFeatureLabels[featureKey as ProductFeatureKey]);
}

function getUniqueSupportedFeatureLabels(baseProduct: Product, comparedProduct: Product): string[] {
  return Object.entries(baseProduct.supports)
    .filter(([featureKey, isSupported]) => isSupported && !comparedProduct.supports[featureKey as ProductFeatureKey])
    .map(([featureKey]) => productFeatureLabels[featureKey as ProductFeatureKey]);
}
