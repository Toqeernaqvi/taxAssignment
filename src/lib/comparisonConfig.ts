import type { ProductFeatureKey } from "@/types/product";

export type MetadataComparisonKey = "price" | "category" | "bestFor";

export type ComparisonRow =
  | {
      type: "metadata";
      key: MetadataComparisonKey;
      label: string;
    }
  | {
      type: "feature";
      key: ProductFeatureKey;
      label: string;
    };

export type ComparisonSection = {
  id: string;
  title: string;
  description?: string;
  rows: ComparisonRow[];
};

export const keyComparisonRowKeys: Array<MetadataComparisonKey | ProductFeatureKey> = [
  "price",
  "category",
  "salaryIncome",
  "donations",
  "medicalExpenses",
  "investmentIncome",
  "rentalIncome",
  "freelanceIncome",
  "businessExpenses",
  "expertHelp",
  "fullService",
  "corporateFiling",
  "nilCorporateReturn",
];

export const comparisonSections = [
  {
    id: "plan-basics",
    title: "Plan basics",
    description: "Quick context for pricing, category, and best-fit situations.",
    rows: [
      { type: "metadata", key: "price", label: "Price" },
      { type: "metadata", key: "category", label: "Category" },
      { type: "metadata", key: "bestFor", label: "Best for" },
    ],
  },
  {
    id: "personal-filing",
    title: "Personal filing",
    rows: [
      { type: "feature", key: "salaryIncome", label: "Salary income" },
      { type: "feature", key: "studentIncome", label: "Student income" },
      { type: "feature", key: "basicPersonalReturn", label: "Basic personal return" },
      { type: "feature", key: "simpleTaxSlips", label: "Simple tax slips" },
    ],
  },
  {
    id: "deductions-expenses",
    title: "Deductions and expenses",
    rows: [
      { type: "feature", key: "medicalExpenses", label: "Medical expenses" },
      { type: "feature", key: "donations", label: "Donations" },
      { type: "feature", key: "employmentExpenses", label: "Employment expenses" },
      { type: "feature", key: "familyDeductions", label: "Family-related deductions" },
    ],
  },
  {
    id: "investments-property",
    title: "Investments and property",
    rows: [
      { type: "feature", key: "investmentIncome", label: "Investment income" },
      { type: "feature", key: "capitalGains", label: "Capital gains" },
      { type: "feature", key: "foreignIncome", label: "Foreign income" },
      { type: "feature", key: "rentalIncome", label: "Rental income" },
    ],
  },
  {
    id: "self-employment",
    title: "Self-employment",
    rows: [
      { type: "feature", key: "freelanceIncome", label: "Freelance income" },
      { type: "feature", key: "gigWorkIncome", label: "Gig-work income" },
      { type: "feature", key: "businessRevenue", label: "Business revenue" },
      { type: "feature", key: "businessExpenses", label: "Business expenses" },
      { type: "feature", key: "homeOfficeExpenses", label: "Home-office expenses" },
      { type: "feature", key: "vehicleExpenses", label: "Vehicle expenses" },
    ],
  },
  {
    id: "expert-services",
    title: "Expert services",
    rows: [
      { type: "feature", key: "expertHelp", label: "Expert help" },
      { type: "feature", key: "expertChat", label: "Expert chat" },
      { type: "feature", key: "expertVideoCall", label: "Expert video call" },
      { type: "feature", key: "expertReview", label: "Expert review before filing" },
      { type: "feature", key: "fullService", label: "Full service" },
      { type: "feature", key: "documentUpload", label: "Document upload" },
      { type: "feature", key: "expertPreparesReturn", label: "Expert prepares return" },
      { type: "feature", key: "expertFilesReturn", label: "Expert files return" },
      { type: "feature", key: "progressTracking", label: "Progress tracking" },
    ],
  },
  {
    id: "corporate-filing",
    title: "Corporate filing",
    rows: [
      { type: "feature", key: "corporateFiling", label: "Corporate filing" },
      { type: "feature", key: "corporateTaxReturn", label: "Corporate tax return" },
      { type: "feature", key: "corporateFilingReview", label: "Corporate filing review" },
      { type: "feature", key: "incorporatedCompanyFiling", label: "Incorporated company filing" },
      { type: "feature", key: "nilCorporateReturn", label: "Nil return" },
      { type: "feature", key: "noRevenueCompany", label: "No-revenue company" },
    ],
  },
] satisfies ComparisonSection[];

export type ComparisonSectionId = (typeof comparisonSections)[number]["id"];
