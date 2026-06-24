export const appName = "TaxWise AI";
export const appDescription = "AI-assisted tax software product recommendation platform.";
export const appTagline = "Product Recommendation Platform";
export const appDisclaimer =
  "This platform provides general product guidance only and does not provide tax, legal, financial, or accounting advice.";
export const recommendationDisclaimer =
  "This recommendation provides general product guidance only and is not tax, legal, financial, accounting, or professional advice.";
export const comparisonDisclaimer =
  "This comparison provides general product guidance only and is not tax, legal, financial, accounting, or professional advice.";
export const assistantDisclaimer =
  "This is general product guidance only and is not tax, legal, financial, accounting, or professional advice.";
export const adminReadOnlyNotice =
  "This admin view is read-only for the assignment. Product data is currently managed through the shared product configuration file.";
export const adminConfigNotice =
  "Product configuration is centralized in the shared data layer. Public pages and recommendation features should consume this data rather than duplicating product rules in UI components.";
export const adminFutureConfigNotice =
  "Editing is intentionally disabled for this assignment version. A future version could add schema validation, audit history, and database-backed configuration management.";

export const wizardSteps = [
  "Filing Type",
  "Income Sources",
  "Deductions / Expenses",
  "Help Preference",
  "Company Revenue",
  "Result",
];

export const assistantExampleQuestions = [
  "I have salary income and donations. Which product should I use?",
  "I am a freelancer with home-office expenses. Can I use Free?",
  "I own an incorporated company with no revenue. What should I choose?",
  "I have investment income and rental income. Which product fits me?",
  "What is the difference between Premier and Self-Employed?",
  "I want someone else to file for me. What should I select?",
  "Can you guarantee I will get a refund?",
];

export const recommendationPriorityLabels = [
  "Incorporated company",
  "Expert Full Service",
  "Expert Assist",
  "Self-Employed",
  "Premier",
  "Deluxe",
  "Free",
];

export const landingFaqItems = [
  {
    question: "Is this tax advice?",
    answer:
      "No. TaxWise AI provides general product guidance based on the fictional product rules in this assignment. It does not provide tax, legal, financial, accounting, or professional advice.",
  },
  {
    question: "How does the recommendation work?",
    answer:
      "The app uses a rule-based recommendation engine. It checks incorporated company rules first, then expert-service preferences, self-employment signals, investment/rental income, common deductions, and finally simple personal filing.",
  },
  {
    question: "Can I compare products before using the wizard?",
    answer: "Yes. The comparison page shows product pricing and supported features side by side.",
  },
  {
    question: "What happens if I have an incorporated company?",
    answer:
      "Corporate filing rules override personal products. Companies with revenue are guided to Business Corporate, while no-revenue companies are guided to Nil Corporate Return.",
  },
  {
    question: "Does the AI assistant use real tax law?",
    answer:
      "No. The assistant should answer only from the provided product data and recommendation rules. It should not invent tax rules or provide professional advice.",
  },
  {
    question: "Can I change my answers?",
    answer:
      "Yes. The recommendation wizard includes back navigation and a restart option so users can review or change their answers.",
  },
];
