import { allProductFeatureKeys } from "@/lib/productFeatures";
import type { Product, ProductFeatureKey, ProductSupportMap } from "@/types/product";

const createSupportMap = (enabledFeatures: ProductFeatureKey[]): ProductSupportMap => {
  return allProductFeatureKeys.reduce<ProductSupportMap>((accumulator, featureKey) => {
    accumulator[featureKey] = enabledFeatures.includes(featureKey);
    return accumulator;
  }, {} as ProductSupportMap);
};

const freeFeatures: ProductFeatureKey[] = [
  "salaryIncome",
  "studentIncome",
  "basicPersonalReturn",
  "simpleTaxSlips",
];

const deluxeFeatures: ProductFeatureKey[] = [
  ...freeFeatures,
  "medicalExpenses",
  "donations",
  "employmentExpenses",
  "familyDeductions",
];

const premierFeatures: ProductFeatureKey[] = [
  ...deluxeFeatures,
  "investmentIncome",
  "capitalGains",
  "foreignIncome",
  "rentalIncome",
];

const selfEmployedFeatures: ProductFeatureKey[] = [
  "salaryIncome",
  "studentIncome",
  "basicPersonalReturn",
  "simpleTaxSlips",
  "medicalExpenses",
  "donations",
  "investmentIncome",
  "rentalIncome",
  "freelanceIncome",
  "gigWorkIncome",
  "businessExpenses",
  "homeOfficeExpenses",
  "vehicleExpenses",
];

const expertAssistFeatures: ProductFeatureKey[] = [
  ...premierFeatures,
  "freelanceIncome",
  "gigWorkIncome",
  "businessExpenses",
  "homeOfficeExpenses",
  "vehicleExpenses",
  "expertChat",
  "expertVideoCall",
  "expertReview",
  "expertHelp",
];

const expertFullServiceFeatures: ProductFeatureKey[] = [
  ...premierFeatures,
  "freelanceIncome",
  "gigWorkIncome",
  "businessExpenses",
  "homeOfficeExpenses",
  "vehicleExpenses",
  "documentUpload",
  "expertPreparesReturn",
  "expertFilesReturn",
  "progressTracking",
  "expertHelp",
  "fullService",
];

const businessCorporateFeatures: ProductFeatureKey[] = [
  "businessRevenue",
  "businessExpenses",
  "corporateTaxReturn",
  "corporateFilingReview",
  "incorporatedCompanyFiling",
  "corporateFiling",
];

const nilCorporateReturnFeatures: ProductFeatureKey[] = [
  "corporateTaxReturn",
  "incorporatedCompanyFiling",
  "nilCorporateReturn",
  "noRevenueCompany",
  "corporateFiling",
];

export const products: Product[] = [
  {
    id: "free",
    name: "Free",
    slug: "free",
    category: "personal",
    price: 0,
    currency: "CAD",
    shortDescription: "Simple filing for straightforward personal tax returns.",
    description:
      "Free is designed for filers with a basic personal return, straightforward tax slips, and no advanced deductions or investment scenarios.",
    bestFor: ["Simple personal tax situations"],
    supports: createSupportMap(freeFeatures),
    highlights: [
      "Salary income",
      "Student income",
      "Basic personal return",
      "Simple tax slips",
    ],
    limitations: [
      "Does not include donations or medical expenses",
      "Not suitable for investments, rental income, or self-employment",
      "No expert help or corporate filing support",
    ],
  },
  {
    id: "deluxe",
    name: "Deluxe",
    slug: "deluxe",
    category: "personal",
    price: 30,
    currency: "CAD",
    shortDescription: "Personal filing with support for common deductions and expenses.",
    description:
      "Deluxe expands on the Free tier with support for donations, medical expenses, employment expenses, and family-related deductions.",
    bestFor: ["Users with common deductions and expenses"],
    supports: createSupportMap(deluxeFeatures),
    highlights: [
      "Medical expenses",
      "Donations",
      "Employment expenses",
      "Family-related deductions",
    ],
    limitations: [
      "Does not include investment or rental income support",
      "Not intended for self-employment or corporate filing",
    ],
  },
  {
    id: "premier",
    name: "Premier",
    slug: "premier",
    category: "personal",
    price: 50,
    currency: "CAD",
    shortDescription: "Advanced personal filing for investments, rentals, and foreign income.",
    description:
      "Premier is built for more complex personal tax situations involving investments, capital gains, rental income, and foreign income.",
    bestFor: ["Investors", "Rental property owners", "Filers with foreign income"],
    supports: createSupportMap(premierFeatures),
    highlights: [
      "Investment income",
      "Capital gains",
      "Foreign income",
      "Rental income",
    ],
    limitations: [
      "Does not support self-employment workflows",
      "Not intended for corporate filing",
    ],
  },
  {
    id: "self-employed",
    name: "Self-Employed",
    slug: "self-employed",
    category: "personal",
    price: 70,
    currency: "CAD",
    shortDescription: "Personal filing for freelancers, contractors, and gig workers.",
    description:
      "Self-Employed supports business-like personal tax situations such as freelance income, gig-work income, deductible business expenses, and home-office costs.",
    bestFor: ["Freelancers", "Contractors", "Gig workers", "Sole proprietors"],
    supports: createSupportMap(selfEmployedFeatures),
    highlights: [
      "Freelance income",
      "Gig-work income",
      "Business expenses",
      "Home-office expenses",
    ],
    limitations: [
      "Not for incorporated business filing",
      "Does not include corporate filing capabilities",
    ],
  },
  {
    id: "expert-assist",
    name: "Expert Assist",
    slug: "expert-assist",
    category: "expert",
    price: 120,
    currency: "CAD",
    shortDescription: "Self-serve filing with guidance from a tax expert.",
    description:
      "Expert Assist covers all personal tax situations while keeping the user in control, with chat, video, and expert review support before filing.",
    bestFor: ["Users who want to file themselves with expert guidance"],
    supports: createSupportMap(expertAssistFeatures),
    highlights: [
      "All personal tax situations",
      "Expert chat",
      "Expert video call",
      "Expert review before filing",
    ],
    limitations: [
      "Does not include full-service handoff filing",
      "Not intended for incorporated business filing",
    ],
  },
  {
    id: "expert-full-service",
    name: "Expert Full Service",
    slug: "expert-full-service",
    category: "expert",
    price: 250,
    currency: "CAD",
    shortDescription: "Full-service personal filing prepared and filed by an expert.",
    description:
      "Expert Full Service supports all personal tax situations and adds a full-service workflow where an expert prepares and files the return on the user's behalf.",
    bestFor: ["Users who want an expert to prepare and file their return"],
    supports: createSupportMap(expertFullServiceFeatures),
    highlights: [
      "All personal tax situations",
      "Document upload",
      "Expert-prepared return",
      "Progress tracking",
    ],
    limitations: [
      "Not intended for incorporated business filing",
      "Does not include corporate filing capabilities",
    ],
  },
  {
    id: "business-corporate",
    name: "Business Corporate",
    slug: "business-corporate",
    category: "corporate",
    price: 400,
    currency: "CAD",
    shortDescription: "Corporate filing support for incorporated companies with revenue.",
    description:
      "Business Corporate is the primary corporate product for incorporated companies that need a business revenue workflow, filing review, and structured corporate return support.",
    bestFor: ["Incorporated companies"],
    supports: createSupportMap(businessCorporateFeatures),
    highlights: [
      "Corporate tax return",
      "Business revenue",
      "Business expenses",
      "Corporate filing review",
    ],
    limitations: [
      "Not for personal tax returns",
      "Not tailored to no-revenue corporate filings",
    ],
  },
  {
    id: "nil-corporate-return",
    name: "Nil Corporate Return",
    slug: "nil-corporate-return",
    category: "corporate",
    price: 175,
    currency: "CAD",
    shortDescription: "Corporate filing for incorporated companies with no revenue.",
    description:
      "Nil Corporate Return is a targeted corporate product for incorporated companies that must file despite having no revenue during the reporting period.",
    bestFor: ["Incorporated companies with no revenue"],
    supports: createSupportMap(nilCorporateReturnFeatures),
    highlights: [
      "Nil return",
      "No-revenue company workflow",
      "Incorporated company filing",
      "Corporate filing support",
    ],
    limitations: [
      "Not for personal tax returns",
      "Does not support companies with revenue",
    ],
  },
];
