import type {
  CompanyRevenue,
  DeductionOrExpense,
  FilingType,
  HelpPreference,
  IncomeSource,
} from "@/types/recommendation";

type WizardOption<TValue extends string> = {
  value: TValue;
  label: string;
  description: string;
};

export const filingTypeLabels: Record<FilingType, string> = {
  personal: "Personal return",
  selfEmployed: "Freelancer / self-employed",
  incorporatedCompany: "Incorporated company",
};

export const incomeSourceLabels: Record<IncomeSource, string> = {
  salaryIncome: "Salary income",
  studentIncome: "Student income",
  investmentIncome: "Investment income",
  capitalGains: "Capital gains",
  rentalIncome: "Rental income",
  freelanceIncome: "Freelance income",
  gigWorkIncome: "Gig-work income",
  businessRevenue: "Business revenue",
  foreignIncome: "Foreign income",
};

export const deductionOrExpenseLabels: Record<DeductionOrExpense, string> = {
  medicalExpenses: "Medical expenses",
  donations: "Donations",
  employmentExpenses: "Employment expenses",
  homeOfficeExpenses: "Home-office expenses",
  vehicleExpenses: "Vehicle expenses",
  businessExpenses: "Business expenses",
  noSpecialDeductions: "No special deductions",
};

export const helpPreferenceLabels: Record<HelpPreference, string> = {
  fileMyself: "I want to file myself",
  expertHelp: "I want expert help while filing",
  expertFilesForMe: "I want an expert to file for me",
};

export const companyRevenueLabels: Record<CompanyRevenue, string> = {
  hasRevenue: "Yes, company had revenue",
  noRevenue: "No, company had no revenue",
};

export const filingTypeOptions: Array<WizardOption<FilingType>> = [
  {
    value: "personal",
    label: filingTypeLabels.personal,
    description: "For salary, student income, deductions, investments, or rental income.",
  },
  {
    value: "selfEmployed",
    label: filingTypeLabels.selfEmployed,
    description: "For freelance, gig work, sole proprietor, or business-related expenses.",
  },
  {
    value: "incorporatedCompany",
    label: filingTypeLabels.incorporatedCompany,
    description: "For corporate filing, business revenue, or nil corporate returns.",
  },
];

export const incomeSourceOptions: Array<WizardOption<IncomeSource>> = [
  {
    value: "salaryIncome",
    label: incomeSourceLabels.salaryIncome,
    description: "Employment income reported on standard tax slips.",
  },
  {
    value: "studentIncome",
    label: incomeSourceLabels.studentIncome,
    description: "Student income, tuition amounts, or education-related slips.",
  },
  {
    value: "investmentIncome",
    label: incomeSourceLabels.investmentIncome,
    description: "Interest, dividends, or investment account slips.",
  },
  {
    value: "capitalGains",
    label: incomeSourceLabels.capitalGains,
    description: "Sold investments, crypto, or other assets with gains or losses.",
  },
  {
    value: "rentalIncome",
    label: incomeSourceLabels.rentalIncome,
    description: "Income from rental property or shared accommodations.",
  },
  {
    value: "freelanceIncome",
    label: incomeSourceLabels.freelanceIncome,
    description: "Contract, freelance, consulting, or sole-proprietor income.",
  },
  {
    value: "gigWorkIncome",
    label: incomeSourceLabels.gigWorkIncome,
    description: "Platform, delivery, rideshare, or other gig-work income.",
  },
  {
    value: "businessRevenue",
    label: incomeSourceLabels.businessRevenue,
    description: "Business revenue from self-employment or an incorporated company.",
  },
  {
    value: "foreignIncome",
    label: incomeSourceLabels.foreignIncome,
    description: "Income earned outside Canada or foreign tax slips.",
  },
];

export const deductionOrExpenseOptions: Array<WizardOption<DeductionOrExpense>> = [
  {
    value: "medicalExpenses",
    label: deductionOrExpenseLabels.medicalExpenses,
    description: "Medical costs, prescriptions, dental, or eligible health expenses.",
  },
  {
    value: "donations",
    label: deductionOrExpenseLabels.donations,
    description: "Charitable donation receipts or similar credits.",
  },
  {
    value: "employmentExpenses",
    label: deductionOrExpenseLabels.employmentExpenses,
    description: "Eligible work expenses required by your employer.",
  },
  {
    value: "homeOfficeExpenses",
    label: deductionOrExpenseLabels.homeOfficeExpenses,
    description: "Workspace costs for employment or self-employment.",
  },
  {
    value: "vehicleExpenses",
    label: deductionOrExpenseLabels.vehicleExpenses,
    description: "Mileage, fuel, insurance, or vehicle costs for business use.",
  },
  {
    value: "businessExpenses",
    label: deductionOrExpenseLabels.businessExpenses,
    description: "Supplies, software, professional fees, or other business costs.",
  },
  {
    value: "noSpecialDeductions",
    label: deductionOrExpenseLabels.noSpecialDeductions,
    description: "You do not expect any deductions or expenses beyond a basic return.",
  },
];

export const helpPreferenceOptions: Array<WizardOption<HelpPreference>> = [
  {
    value: "fileMyself",
    label: helpPreferenceLabels.fileMyself,
    description: "Use guided software and complete the return on your own.",
  },
  {
    value: "expertHelp",
    label: helpPreferenceLabels.expertHelp,
    description: "File yourself with expert chat, calls, or review available.",
  },
  {
    value: "expertFilesForMe",
    label: helpPreferenceLabels.expertFilesForMe,
    description: "Hand off your documents and have an expert prepare the return.",
  },
];

export const companyRevenueOptions: Array<WizardOption<CompanyRevenue>> = [
  {
    value: "hasRevenue",
    label: companyRevenueLabels.hasRevenue,
    description: "The incorporated company earned revenue during the period.",
  },
  {
    value: "noRevenue",
    label: companyRevenueLabels.noRevenue,
    description: "The incorporated company needs a return but had no revenue.",
  },
];
