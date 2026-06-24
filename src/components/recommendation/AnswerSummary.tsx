import { Badge } from "@/components/ui/Badge";
import {
  companyRevenueLabels,
  deductionOrExpenseLabels,
  filingTypeLabels,
  helpPreferenceLabels,
  incomeSourceLabels,
} from "@/lib/wizardOptions";
import type { RecommendationAnswers } from "@/types/recommendation";

type AnswerSummaryProps = {
  answers: RecommendationAnswers;
};

export function AnswerSummary({ answers }: AnswerSummaryProps) {
  const rows = [
    {
      label: "Filing type",
      values: answers.filingType ? [filingTypeLabels[answers.filingType]] : [],
    },
    {
      label: "Income sources",
      values: answers.incomeSources.map((source) => incomeSourceLabels[source]),
    },
    {
      label: "Deductions / expenses",
      values: answers.deductionsOrExpenses.map((deduction) => deductionOrExpenseLabels[deduction]),
    },
    {
      label: "Help preference",
      values: answers.helpPreference ? [helpPreferenceLabels[answers.helpPreference]] : [],
    },
    {
      label: "Company revenue",
      values: answers.companyRevenue ? [companyRevenueLabels[answers.companyRevenue]] : [],
    },
  ];

  return (
    <div className="space-y-5">
      {rows.map((row) => (
        <div key={row.label}>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{row.label}</p>
          {row.values.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {row.values.map((value) => (
                <Badge key={value} tone="slate">
                  {value}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-500">Not answered yet</p>
          )}
        </div>
      ))}
    </div>
  );
}
