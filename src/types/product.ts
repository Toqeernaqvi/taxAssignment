export type ProductId =
  | "free"
  | "deluxe"
  | "premier"
  | "self-employed"
  | "expert-assist"
  | "expert-full-service"
  | "business-corporate"
  | "nil-corporate-return";

export type ProductCategory = "personal" | "expert" | "corporate";

export type ProductFeatureKey =
  | "salaryIncome"
  | "studentIncome"
  | "basicPersonalReturn"
  | "simpleTaxSlips"
  | "medicalExpenses"
  | "donations"
  | "employmentExpenses"
  | "familyDeductions"
  | "investmentIncome"
  | "capitalGains"
  | "foreignIncome"
  | "rentalIncome"
  | "freelanceIncome"
  | "gigWorkIncome"
  | "businessRevenue"
  | "businessExpenses"
  | "homeOfficeExpenses"
  | "vehicleExpenses"
  | "expertChat"
  | "expertVideoCall"
  | "expertReview"
  | "documentUpload"
  | "expertPreparesReturn"
  | "expertFilesReturn"
  | "progressTracking"
  | "corporateTaxReturn"
  | "corporateFilingReview"
  | "incorporatedCompanyFiling"
  | "nilCorporateReturn"
  | "noRevenueCompany"
  | "fullService"
  | "expertHelp"
  | "corporateFiling";

export type ProductSupportMap = Record<ProductFeatureKey, boolean>;

export type Product = {
  id: ProductId;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  currency: "CAD";
  shortDescription: string;
  description: string;
  bestFor: string[];
  supports: ProductSupportMap;
  highlights: string[];
  limitations: string[];
};
