import type { ProductId } from "@/types/product";
import type {
  DeductionOrExpense,
  FilingType,
  HelpPreference,
  IncomeSource,
} from "@/types/recommendation";

export const PRODUCT_IDS = {
  free: "free",
  deluxe: "deluxe",
  premier: "premier",
  selfEmployed: "self-employed",
  expertAssist: "expert-assist",
  expertFullService: "expert-full-service",
  businessCorporate: "business-corporate",
  nilCorporateReturn: "nil-corporate-return",
} as const satisfies Record<string, ProductId>;

export const SELF_EMPLOYED_TRIGGERS = {
  filingTypes: ["selfEmployed"] satisfies FilingType[],
  incomeSources: ["freelanceIncome", "gigWorkIncome", "businessRevenue"] satisfies IncomeSource[],
  deductionsOrExpenses: [
    "businessExpenses",
    "homeOfficeExpenses",
    "vehicleExpenses",
  ] satisfies DeductionOrExpense[],
};

export const PREMIER_TRIGGERS = {
  incomeSources: [
    "investmentIncome",
    "capitalGains",
    "rentalIncome",
    "foreignIncome",
  ] satisfies IncomeSource[],
};

export const DELUXE_TRIGGERS = {
  deductionsOrExpenses: [
    "medicalExpenses",
    "donations",
    "employmentExpenses",
  ] satisfies DeductionOrExpense[],
};

export const SIMPLE_PERSONAL_INCOME_SOURCES: readonly IncomeSource[] = [
  "salaryIncome",
  "studentIncome",
] as const;

export const PERSONAL_ONLY_INCOME_SOURCES: readonly IncomeSource[] = [
  "salaryIncome",
  "studentIncome",
  "freelanceIncome",
  "gigWorkIncome",
  "investmentIncome",
  "capitalGains",
  "rentalIncome",
  "foreignIncome",
] as const;

export const ADVANCED_DEDUCTIONS: readonly DeductionOrExpense[] = [
  "medicalExpenses",
  "donations",
  "employmentExpenses",
  "homeOfficeExpenses",
  "vehicleExpenses",
  "businessExpenses",
] as const;

export const EXPERT_HELP_PREFERENCES: readonly HelpPreference[] = [
  "expertHelp",
  "expertFilesForMe",
] as const;

export const RECOMMENDATION_PRIORITY = [
  "corporate",
  "expertFullService",
  "expertAssist",
  "selfEmployed",
  "premier",
  "deluxe",
  "free",
] as const;

export type RecommendationPriorityRule = (typeof RECOMMENDATION_PRIORITY)[number];
