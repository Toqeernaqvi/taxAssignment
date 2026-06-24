import { productFeatureLabels } from "@/lib/productFeatures";
import type { ProductFeatureKey, ProductId } from "@/types/product";
import type {
  CompanyRevenue,
  DeductionOrExpense,
  FilingType,
  HelpPreference,
  IncomeSource,
} from "@/types/recommendation";

export type ParsedAssistantQuestion = {
  filingType: FilingType | null;
  incomeSources: IncomeSource[];
  deductionsOrExpenses: DeductionOrExpense[];
  helpPreference: HelpPreference | null;
  companyRevenue: CompanyRevenue | null;
  mentionedProducts: ProductId[];
  mentionedFeatures: ProductFeatureKey[];
  wantsComparison: boolean;
  asksFeatureSupport: boolean;
  rawQuestion: string;
};

type KeywordRule<TValue extends string> = {
  value: TValue;
  keywords: string[];
};

const filingTypeRules: KeywordRule<FilingType>[] = [
  {
    value: "incorporatedCompany",
    keywords: ["incorporated", "corporation", "corporate", "company", "business corporation"],
  },
  {
    value: "selfEmployed",
    keywords: [
      "freelancer",
      "freelance",
      "self-employed",
      "self employed",
      "contractor",
      "gig worker",
      "sole proprietor",
    ],
  },
  {
    value: "personal",
    keywords: ["personal return", "personal tax", "individual return"],
  },
];

const incomeSourceRules: KeywordRule<IncomeSource>[] = [
  { value: "salaryIncome", keywords: ["salary", "employment income", "job income", "wages"] },
  { value: "studentIncome", keywords: ["student", "tuition", "student income"] },
  { value: "investmentIncome", keywords: ["investment", "dividends", "interest", "stocks"] },
  { value: "capitalGains", keywords: ["capital gain", "capital gains", "sold shares", "sold stock"] },
  { value: "rentalIncome", keywords: ["rental", "landlord", "property income"] },
  { value: "freelanceIncome", keywords: ["freelance", "freelancer", "client work", "contract work"] },
  { value: "gigWorkIncome", keywords: ["gig", "gig work", "uber", "rideshare", "delivery"] },
  { value: "businessRevenue", keywords: ["business revenue", "business income", "company revenue", "revenue"] },
  { value: "foreignIncome", keywords: ["foreign income", "overseas income", "international income"] },
];

const deductionRules: KeywordRule<DeductionOrExpense>[] = [
  { value: "medicalExpenses", keywords: ["medical", "health expenses"] },
  { value: "donations", keywords: ["donations", "donation", "charity", "charitable"] },
  { value: "employmentExpenses", keywords: ["employment expenses", "work expenses"] },
  { value: "homeOfficeExpenses", keywords: ["home office", "home-office", "work from home"] },
  { value: "vehicleExpenses", keywords: ["vehicle", "car expenses", "mileage"] },
  { value: "businessExpenses", keywords: ["business expenses", "supplies", "software expenses"] },
  { value: "noSpecialDeductions", keywords: ["no deductions", "simple return", "basic return", "nothing special"] },
];

const helpPreferenceRules: KeywordRule<HelpPreference>[] = [
  {
    value: "expertFilesForMe",
    keywords: ["someone else to file", "expert to file", "full service", "done for me", "prepare and file"],
  },
  {
    value: "expertHelp",
    keywords: ["expert help", "help while filing", "review my return", "video call", "chat with expert"],
  },
  {
    value: "fileMyself",
    keywords: ["file myself", "do it myself", "self file", "file on my own"],
  },
];

const companyRevenueRules: KeywordRule<CompanyRevenue>[] = [
  { value: "noRevenue", keywords: ["no revenue", "zero revenue", "did not have revenue", "nil return", "inactive company"] },
  { value: "hasRevenue", keywords: ["had revenue", "has revenue", "with revenue", "company made money"] },
];

const productRules: KeywordRule<ProductId>[] = [
  { value: "expert-full-service", keywords: ["expert full service", "full service"] },
  { value: "expert-assist", keywords: ["expert assist"] },
  { value: "nil-corporate-return", keywords: ["nil corporate return"] },
  { value: "business-corporate", keywords: ["business corporate"] },
  { value: "self-employed", keywords: ["self-employed", "self employed"] },
  { value: "premier", keywords: ["premier"] },
  { value: "deluxe", keywords: ["deluxe"] },
  { value: "free", keywords: ["free"] },
];

const featureKeywordRules: KeywordRule<ProductFeatureKey>[] = [
  ...Object.entries(productFeatureLabels).map(([featureKey, label]) => ({
    value: featureKey as ProductFeatureKey,
    keywords: [label.toLowerCase()],
  })),
  { value: "donations", keywords: ["donation", "donations", "charity", "charitable"] },
  { value: "freelanceIncome", keywords: ["freelance", "freelancer", "contract work", "client work"] },
  { value: "homeOfficeExpenses", keywords: ["home office", "home-office", "work from home"] },
  { value: "vehicleExpenses", keywords: ["vehicle", "car expenses", "mileage"] },
  { value: "businessRevenue", keywords: ["revenue", "company revenue", "business revenue"] },
];

export function parseAssistantQuestion(question: string): ParsedAssistantQuestion {
  const normalizedQuestion = question.toLowerCase();

  return {
    filingType: findFirstMatch(normalizedQuestion, filingTypeRules),
    incomeSources: findAllMatches(normalizedQuestion, incomeSourceRules),
    deductionsOrExpenses: findAllMatches(normalizedQuestion, deductionRules),
    helpPreference: findFirstMatch(normalizedQuestion, helpPreferenceRules),
    companyRevenue: findFirstMatch(normalizedQuestion, companyRevenueRules),
    mentionedProducts: findAllMatches(normalizedQuestion, productRules),
    mentionedFeatures: findAllMatches(normalizedQuestion, featureKeywordRules),
    wantsComparison: /\b(compare|comparison|difference|different|vs|versus|better)\b/.test(normalizedQuestion),
    asksFeatureSupport: /\b(can|does|do|handle|support|use|include|includes|work for|good for)\b/.test(
      normalizedQuestion,
    ),
    rawQuestion: question,
  };
}

function findFirstMatch<TValue extends string>(
  question: string,
  rules: KeywordRule<TValue>[],
): TValue | null {
  return rules.find((rule) => hasKeyword(question, rule.keywords))?.value ?? null;
}

function findAllMatches<TValue extends string>(
  question: string,
  rules: KeywordRule<TValue>[],
): TValue[] {
  return Array.from(
    new Set(
      rules
        .filter((rule) => hasKeyword(question, rule.keywords))
        .map((rule) => rule.value),
    ),
  );
}

function hasKeyword(question: string, keywords: string[]): boolean {
  return keywords.some((keyword) => question.includes(keyword));
}
