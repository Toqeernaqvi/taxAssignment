import { allProductFeatureKeys } from "@/lib/productFeatures";
import type { Product, ProductFeatureKey } from "@/types/product";

export type ProductConfigIssueSeverity = "error" | "warning";

export type ProductConfigIssue = {
  severity: ProductConfigIssueSeverity;
  productId: string;
  message: string;
};

export type ProductConfigValidationResult = {
  isValid: boolean;
  issues: ProductConfigIssue[];
};

const featureKeySet = new Set<string>(allProductFeatureKeys);

export function validateProductConfig(products: Product[]): ProductConfigValidationResult {
  const issues: ProductConfigIssue[] = [];
  const productIds = new Set<string>();
  const slugs = new Set<string>();

  for (const product of products) {
    const productId = product.id || "unknown";

    addRequiredFieldIssues(product, issues);

    if (product.id) {
      if (productIds.has(product.id)) {
        addIssue(issues, "error", productId, `Duplicate product ID "${product.id}".`);
      }
      productIds.add(product.id);
    }

    if (product.slug) {
      if (slugs.has(product.slug)) {
        addIssue(issues, "error", productId, `Duplicate product slug "${product.slug}".`);
      }
      slugs.add(product.slug);
    }

    addFeatureMapIssues(product, issues);
    addBusinessRuleIssues(product, issues);
  }

  return {
    isValid: !issues.some((issue) => issue.severity === "error"),
    issues,
  };
}

function addRequiredFieldIssues(product: Product, issues: ProductConfigIssue[]) {
  const productId = product.id || "unknown";

  if (!product.id) addIssue(issues, "error", productId, "Product ID is required.");
  if (!product.slug) addIssue(issues, "error", productId, "Slug is required.");
  if (!product.name) addIssue(issues, "error", productId, "Name is required.");
  if (!product.category) addIssue(issues, "error", productId, "Category is required.");
  if (product.currency !== "CAD") addIssue(issues, "error", productId, 'Currency must be "CAD".');
  if (typeof product.price !== "number" || Number.isNaN(product.price)) {
    addIssue(issues, "error", productId, "Price must be a number.");
  } else if (product.price < 0) {
    addIssue(issues, "error", productId, "Price cannot be negative.");
  }
  if (!product.shortDescription) addIssue(issues, "error", productId, "Short description is required.");
  if (!product.description) addIssue(issues, "error", productId, "Description is required.");
  if (!Array.isArray(product.bestFor) || product.bestFor.length === 0) {
    addIssue(issues, "error", productId, "Best for must include at least one item.");
  }
  if (!Array.isArray(product.highlights) || product.highlights.length === 0) {
    addIssue(issues, "error", productId, "Highlights must include at least one item.");
  }
  if (!Array.isArray(product.limitations)) {
    addIssue(issues, "error", productId, "Limitations must exist.");
  }
  if (!product.supports) addIssue(issues, "error", productId, "Supports map is required.");
}

function addFeatureMapIssues(product: Product, issues: ProductConfigIssue[]) {
  const supportKeys = Object.keys(product.supports ?? {});

  for (const featureKey of allProductFeatureKeys) {
    if (!(featureKey in (product.supports ?? {}))) {
      addIssue(issues, "error", product.id || "unknown", `Missing feature support key "${featureKey}".`);
    }
  }

  for (const supportKey of supportKeys) {
    if (!featureKeySet.has(supportKey)) {
      addIssue(issues, "warning", product.id || "unknown", `Unknown feature support key "${supportKey}".`);
    }
  }
}

function addBusinessRuleIssues(product: Product, issues: ProductConfigIssue[]) {
  if (product.category === "personal" && supports(product, "corporateFiling")) {
    addIssue(issues, "error", product.id, "Personal products should not support corporate filing.");
  }

  if (product.category === "expert" && supports(product, "corporateFiling")) {
    addIssue(issues, "error", product.id, "Expert products should not support corporate filing.");
  }

  if (product.category === "corporate" && supports(product, "basicPersonalReturn")) {
    addIssue(issues, "error", product.id, "Corporate products should not support basic personal returns.");
  }

  if (product.id === "nil-corporate-return") {
    if (!supports(product, "nilCorporateReturn")) {
      addIssue(issues, "error", product.id, "Nil Corporate Return should support nil corporate returns.");
    }
    if (supports(product, "businessRevenue")) {
      addIssue(issues, "error", product.id, "Nil Corporate Return should not support business revenue.");
    }
  }

  if (product.id === "business-corporate" && !supports(product, "businessRevenue")) {
    addIssue(issues, "error", product.id, "Business Corporate should support business revenue.");
  }

  if (product.id === "expert-full-service" && !supports(product, "fullService")) {
    addIssue(issues, "error", product.id, "Expert Full Service should support full service.");
  }

  if (product.id === "expert-assist" && !supports(product, "expertHelp")) {
    addIssue(issues, "error", product.id, "Expert Assist should support expert help.");
  }

  if (product.id === "free" && supports(product, "donations")) {
    addIssue(issues, "warning", product.id, "Free should not support donations.");
  }

  if (product.id === "deluxe" && !supports(product, "donations")) {
    addIssue(issues, "warning", product.id, "Deluxe should support donations.");
  }

  if (product.id === "premier" && !supports(product, "investmentIncome")) {
    addIssue(issues, "warning", product.id, "Premier should support investment income.");
  }

  if (
    product.id === "self-employed" &&
    !supports(product, "freelanceIncome") &&
    !supports(product, "businessExpenses")
  ) {
    addIssue(issues, "warning", product.id, "Self-Employed should support freelance income or business expenses.");
  }
}

function supports(product: Product, featureKey: ProductFeatureKey): boolean {
  return Boolean(product.supports?.[featureKey]);
}

function addIssue(
  issues: ProductConfigIssue[],
  severity: ProductConfigIssueSeverity,
  productId: string,
  message: string,
) {
  issues.push({ severity, productId, message });
}
