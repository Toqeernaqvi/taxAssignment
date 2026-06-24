export type FilingType = "personal" | "selfEmployed" | "incorporatedCompany";

export type IncomeSource =
  | "salaryIncome"
  | "studentIncome"
  | "investmentIncome"
  | "capitalGains"
  | "rentalIncome"
  | "freelanceIncome"
  | "gigWorkIncome"
  | "businessRevenue"
  | "foreignIncome";

export type DeductionOrExpense =
  | "medicalExpenses"
  | "donations"
  | "employmentExpenses"
  | "homeOfficeExpenses"
  | "vehicleExpenses"
  | "businessExpenses"
  | "noSpecialDeductions";

export type HelpPreference = "fileMyself" | "expertHelp" | "expertFilesForMe";

export type CompanyRevenue = "hasRevenue" | "noRevenue";

export type RecommendationAnswers = {
  filingType: FilingType | null;
  incomeSources: IncomeSource[];
  deductionsOrExpenses: DeductionOrExpense[];
  helpPreference: HelpPreference | null;
  companyRevenue?: CompanyRevenue | null;
};

export type RecommendationConfidence = "low" | "medium" | "high";

export type RecommendationResult = {
  recommendedProductId: string;
  recommendedProductName: string;
  price: number;
  currency: "CAD";
  confidence: RecommendationConfidence;
  reasons: string[];
  matchedInputs: string[];
  optionalUpgrade?: {
    productId: string;
    productName: string;
    reason: string;
  };
  warnings?: string[];
  disclaimer: string;
};

export type RecommendationValidationResult = {
  isValid: boolean;
  errors: string[];
  warnings: string[];
};
