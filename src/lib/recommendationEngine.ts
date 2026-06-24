import { recommendationDisclaimer } from "@/lib/constants";
import { getProductById } from "@/lib/productUtils";
import {
  DELUXE_TRIGGERS,
  PERSONAL_ONLY_INCOME_SOURCES,
  PREMIER_TRIGGERS,
  PRODUCT_IDS,
  SELF_EMPLOYED_TRIGGERS,
  SIMPLE_PERSONAL_INCOME_SOURCES,
} from "@/lib/recommendationRules";
import { validateRecommendationAnswers } from "@/lib/recommendationValidation";
import type { ProductId } from "@/types/product";
import type {
  DeductionOrExpense,
  IncomeSource,
  RecommendationAnswers,
  RecommendationConfidence,
  RecommendationResult,
} from "@/types/recommendation";

const incomeSourceLabels: Record<IncomeSource, string> = {
  salaryIncome: "salary income",
  studentIncome: "student income",
  investmentIncome: "investment income",
  capitalGains: "capital gains",
  rentalIncome: "rental income",
  freelanceIncome: "freelance income",
  gigWorkIncome: "gig-work income",
  businessRevenue: "business revenue",
  foreignIncome: "foreign income",
};

const deductionLabels: Record<DeductionOrExpense, string> = {
  medicalExpenses: "medical expenses",
  donations: "donations",
  employmentExpenses: "employment expenses",
  homeOfficeExpenses: "home-office expenses",
  vehicleExpenses: "vehicle expenses",
  businessExpenses: "business expenses",
  noSpecialDeductions: "no special deductions",
};

type RecommendationDraft = {
  productId: ProductId;
  reasons: string[];
  matchedInputs: string[];
  engineWarnings?: string[];
};

export function getRecommendation(answers: RecommendationAnswers): RecommendationResult {
  const validation = validateRecommendationAnswers(answers);

  if (!validation.isValid) {
    throw new Error(`Invalid recommendation answers: ${validation.errors.join(" ")}`);
  }

  const draft = resolveRecommendationDraft(answers);
  const product = getRequiredProduct(draft.productId);
  const warnings = uniqueList([...validation.warnings, ...(draft.engineWarnings ?? [])]);

  return {
    recommendedProductId: product.id,
    recommendedProductName: product.name,
    price: product.price,
    currency: product.currency,
    confidence: getConfidence(product.id, warnings),
    reasons: draft.reasons,
    matchedInputs: draft.matchedInputs,
    optionalUpgrade: getOptionalUpgrade(product.id),
    warnings,
    disclaimer: recommendationDisclaimer,
  };
}

function resolveRecommendationDraft(answers: RecommendationAnswers): RecommendationDraft {
  if (answers.filingType === "incorporatedCompany") {
    const productId =
      answers.companyRevenue === "noRevenue"
        ? PRODUCT_IDS.nilCorporateReturn
        : PRODUCT_IDS.businessCorporate;
    const hadNoRevenue = answers.companyRevenue === "noRevenue";
    const engineWarnings = [
      hadNoRevenue
        ? "Nil Corporate Return is only appropriate for incorporated companies with no revenue based on the provided product rules."
        : "Business Corporate is intended for incorporated companies with revenue based on the provided product rules.",
    ];

    if (answers.incomeSources.some((incomeSource) => PERSONAL_ONLY_INCOME_SOURCES.includes(incomeSource))) {
      engineWarnings.push(
        "Your answers include both personal and corporate signals. The incorporated company rule was applied first.",
      );
    }

    return {
      productId,
      matchedInputs: [
        "filingType:incorporatedCompany",
        `companyRevenue:${answers.companyRevenue}`,
      ],
      reasons: [
        "You selected incorporated company filing.",
        hadNoRevenue
          ? "You indicated the company had no revenue."
          : "You indicated the company had revenue.",
        hadNoRevenue
          ? "Nil Corporate Return is designed for incorporated companies with no revenue."
          : "Business Corporate is designed for incorporated companies with revenue.",
        "Corporate rules override personal tax products.",
      ],
      engineWarnings,
    };
  }

  if (answers.helpPreference === "expertFilesForMe") {
    return {
      productId: PRODUCT_IDS.expertFullService,
      matchedInputs: ["helpPreference:expertFilesForMe"],
      reasons: [
        "You want an expert to prepare and file your return.",
        "Expert Full Service supports document upload, expert preparation, and filing.",
      ],
    };
  }

  if (answers.helpPreference === "expertHelp") {
    return {
      productId: PRODUCT_IDS.expertAssist,
      matchedInputs: ["helpPreference:expertHelp"],
      reasons: [
        "You want expert help while filing.",
        "Expert Assist supports expert chat, video calls, and expert review.",
      ],
    };
  }

  const selfEmployedMatches = getSelfEmployedMatches(answers);
  if (selfEmployedMatches.matchedInputs.length > 0) {
    return {
      productId: PRODUCT_IDS.selfEmployed,
      matchedInputs: selfEmployedMatches.matchedInputs,
      reasons: [
        ...selfEmployedMatches.reasons,
        "Self-Employed supports freelance income and business-related expenses.",
      ],
    };
  }

  const premierMatches = getIncomeSourceMatches(answers.incomeSources, PREMIER_TRIGGERS.incomeSources);
  if (premierMatches.matchedInputs.length > 0) {
    return {
      productId: PRODUCT_IDS.premier,
      matchedInputs: premierMatches.matchedInputs,
      reasons: [
        ...premierMatches.reasons,
        "Premier supports investments, rental income, capital gains, and foreign income.",
      ],
    };
  }

  const deluxeMatches = getDeductionMatches(
    answers.deductionsOrExpenses,
    DELUXE_TRIGGERS.deductionsOrExpenses,
  );
  if (deluxeMatches.matchedInputs.length > 0) {
    return {
      productId: PRODUCT_IDS.deluxe,
      matchedInputs: deluxeMatches.matchedInputs,
      reasons: [
        ...deluxeMatches.reasons,
        "Deluxe supports common deductions such as donations, medical expenses, and employment expenses.",
      ],
    };
  }

  return {
    productId: PRODUCT_IDS.free,
    matchedInputs: [
      "filingType:personal",
      ...answers.incomeSources
        .filter((incomeSource) => SIMPLE_PERSONAL_INCOME_SOURCES.includes(incomeSource))
        .map((incomeSource) => `incomeSources:${incomeSource}`),
      ...(answers.deductionsOrExpenses.includes("noSpecialDeductions")
        ? ["deductionsOrExpenses:noSpecialDeductions"]
        : []),
      "helpPreference:fileMyself",
    ],
    reasons: [
      "You have a simple personal filing situation.",
      "No advanced income or deduction triggers were selected.",
      "Free is suitable for basic personal returns.",
    ],
  };
}

function getSelfEmployedMatches(answers: RecommendationAnswers) {
  const matchedInputs: string[] = [];
  const reasons: string[] = [];

  if (answers.filingType === "selfEmployed") {
    matchedInputs.push("filingType:selfEmployed");
    reasons.push("You selected self-employed filing.");
  }

  const incomeMatches = getIncomeSourceMatches(
    answers.incomeSources,
    SELF_EMPLOYED_TRIGGERS.incomeSources,
  );
  const deductionMatches = getDeductionMatches(
    answers.deductionsOrExpenses,
    SELF_EMPLOYED_TRIGGERS.deductionsOrExpenses,
  );

  return {
    matchedInputs: [...matchedInputs, ...incomeMatches.matchedInputs, ...deductionMatches.matchedInputs],
    reasons: [...reasons, ...incomeMatches.reasons, ...deductionMatches.reasons],
  };
}

function getIncomeSourceMatches(incomeSources: IncomeSource[], triggers: readonly IncomeSource[]) {
  const matchedIncomeSources = incomeSources.filter((incomeSource) => triggers.includes(incomeSource));

  return {
    matchedInputs: matchedIncomeSources.map((incomeSource) => `incomeSources:${incomeSource}`),
    reasons: matchedIncomeSources.map(
      (incomeSource) => `You selected ${incomeSourceLabels[incomeSource]}.`,
    ),
  };
}

function getDeductionMatches(
  deductionsOrExpenses: DeductionOrExpense[],
  triggers: readonly DeductionOrExpense[],
) {
  const matchedDeductions = deductionsOrExpenses.filter((deduction) => triggers.includes(deduction));

  return {
    matchedInputs: matchedDeductions.map((deduction) => `deductionsOrExpenses:${deduction}`),
    reasons: matchedDeductions.map((deduction) => `You selected ${deductionLabels[deduction]}.`),
  };
}

function getConfidence(productId: ProductId, warnings: string[]): RecommendationConfidence {
  if (warnings.length >= 2) {
    return "low";
  }

  if (warnings.length === 1 || productId === PRODUCT_IDS.free) {
    return "medium";
  }

  return "high";
}

function getOptionalUpgrade(productId: ProductId): RecommendationResult["optionalUpgrade"] {
  const upgrades: Partial<Record<ProductId, { productId: ProductId; reason: string }>> = {
    [PRODUCT_IDS.free]: {
      productId: PRODUCT_IDS.deluxe,
      reason:
        "If you later need deductions like donations, medical expenses, or employment expenses, Deluxe may be a better fit.",
    },
    [PRODUCT_IDS.deluxe]: {
      productId: PRODUCT_IDS.premier,
      reason:
        "If you also have investments, rental income, capital gains, or foreign income, Premier may be a better fit.",
    },
    [PRODUCT_IDS.premier]: {
      productId: PRODUCT_IDS.expertAssist,
      reason: "If you want expert review while filing, Expert Assist may be useful.",
    },
    [PRODUCT_IDS.selfEmployed]: {
      productId: PRODUCT_IDS.expertAssist,
      reason:
        "If you want help reviewing a more complex personal return, Expert Assist may be useful.",
    },
    [PRODUCT_IDS.expertAssist]: {
      productId: PRODUCT_IDS.expertFullService,
      reason:
        "If you want an expert to prepare and file the return for you, Expert Full Service may be a better fit.",
    },
  };

  const upgrade = upgrades[productId];
  if (!upgrade) {
    return undefined;
  }

  const product = getRequiredProduct(upgrade.productId);

  return {
    productId: product.id,
    productName: product.name,
    reason: upgrade.reason,
  };
}

function getRequiredProduct(productId: ProductId) {
  const product = getProductById(productId);

  if (!product) {
    throw new Error(`Product configuration missing for product id: ${productId}`);
  }

  return product;
}

function uniqueList(values: string[]): string[] {
  return Array.from(new Set(values));
}
