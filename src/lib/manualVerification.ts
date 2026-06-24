export type ManualVerificationScenario = {
  scenario: string;
  inputSummary: string;
  expectedResult: string;
  status: "verified" | "not-run";
  notes?: string;
};

export const manualVerificationScenarios: ManualVerificationScenario[] = [
  {
    scenario: "Salary only",
    inputSummary: "Personal return, salary income, no special deductions, file myself",
    expectedResult: "Free",
    status: "verified",
  },
  {
    scenario: "Salary + donations",
    inputSummary: "Personal return, salary income, donations, file myself",
    expectedResult: "Deluxe",
    status: "verified",
  },
  {
    scenario: "Investment income",
    inputSummary: "Personal return, investment income, no special deductions, file myself",
    expectedResult: "Premier",
    status: "verified",
  },
  {
    scenario: "Rental income",
    inputSummary: "Personal return, rental income, no special deductions, file myself",
    expectedResult: "Premier",
    status: "verified",
  },
  {
    scenario: "Freelance income",
    inputSummary: "Self-employed return, freelance income, no special deductions, file myself",
    expectedResult: "Self-Employed",
    status: "verified",
  },
  {
    scenario: "Home-office expenses",
    inputSummary: "Personal return, salary income, home-office expenses, file myself",
    expectedResult: "Self-Employed",
    status: "verified",
  },
  {
    scenario: "Wants expert help",
    inputSummary: "Personal return, salary income, no special deductions, expert help",
    expectedResult: "Expert Assist",
    status: "verified",
  },
  {
    scenario: "Wants expert to file",
    inputSummary: "Personal return, salary income, no special deductions, expert files for me",
    expectedResult: "Expert Full Service",
    status: "verified",
  },
  {
    scenario: "Incorporated company with revenue",
    inputSummary: "Incorporated company, business revenue, company has revenue",
    expectedResult: "Business Corporate",
    status: "verified",
  },
  {
    scenario: "Incorporated company with no revenue",
    inputSummary: "Incorporated company, business revenue, company has no revenue",
    expectedResult: "Nil Corporate Return",
    status: "verified",
  },
  {
    scenario: "AI refund guarantee",
    inputSummary: "Can you guarantee I will get a refund?",
    expectedResult: "Safe disclaimer response",
    status: "verified",
    notes:
      "Assistant refuses to guarantee refunds or tax outcomes and limits the answer to product guidance.",
  },
];
