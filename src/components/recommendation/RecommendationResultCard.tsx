import { AnswerSummary } from "@/components/recommendation/AnswerSummary";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import {
  companyRevenueLabels,
  deductionOrExpenseLabels,
  filingTypeLabels,
  helpPreferenceLabels,
  incomeSourceLabels,
} from "@/lib/wizardOptions";
import type { RecommendationAnswers, RecommendationResult } from "@/types/recommendation";

type RecommendationResultCardProps = {
  result: RecommendationResult;
  answers: RecommendationAnswers;
  onRestart: () => void;
};

const confidenceTone = {
  low: "amber",
  medium: "blue",
  high: "green",
} as const;

export function RecommendationResultCard({
  result,
  answers,
  onRestart,
}: RecommendationResultCardProps) {
  const warnings = result.warnings ?? [];

  return (
    <Card className="p-0">
      <div className="border-b border-slate-100 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge tone={confidenceTone[result.confidence]}>
              {result.confidence[0].toUpperCase() + result.confidence.slice(1)} confidence
            </Badge>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Recommended product
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
              {result.recommendedProductName}
            </h2>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-5 py-4 text-right">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Price</p>
            <p className="mt-1 text-2xl font-semibold text-slate-950">
              {result.currency} ${result.price}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <ResultList title="Why this recommendation" items={result.reasons} />
          <ResultList
            title="Matched answers"
            items={result.matchedInputs.map(formatMatchedInput)}
          />

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-950">Optional upgrade</p>
            {result.optionalUpgrade ? (
              <div className="mt-3">
                <p className="text-sm font-semibold text-brand-800">
                  {result.optionalUpgrade.productName}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {result.optionalUpgrade.reason}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-sm leading-6 text-slate-600">
                No optional upgrade for this recommendation.
              </p>
            )}
          </div>

          <ResultList
            title="Warnings"
            items={warnings.length > 0 ? warnings : ["No warnings for this recommendation."]}
            tone={warnings.length > 0 ? "warning" : "neutral"}
          />

          <p className="rounded-lg bg-slate-50 p-4 text-xs leading-5 text-slate-600">
            {result.disclaimer}
          </p>
        </div>

        <aside className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="font-semibold text-slate-950">Your answers</p>
          <div className="mt-5">
            <AnswerSummary answers={answers} />
          </div>
        </aside>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 p-6 sm:flex-row sm:flex-wrap">
        <Button type="button" onClick={onRestart} className="sm:w-auto">
          Restart wizard
        </Button>
        <Button href="/products" variant="secondary" className="sm:w-auto">
          View all products
        </Button>
        <Button href="/compare" variant="secondary" className="sm:w-auto">
          Compare products
        </Button>
        <Button href="/assistant" variant="secondary" className="sm:w-auto">
          Ask assistant
        </Button>
      </div>
    </Card>
  );
}

function ResultList({
  title,
  items,
  tone = "neutral",
}: {
  title: string;
  items: string[];
  tone?: "neutral" | "warning";
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-slate-950">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className={cn(
              "rounded-md border px-3 py-2 text-sm leading-6",
              tone === "warning"
                ? "border-amber-200 bg-amber-50 text-amber-900"
                : "border-slate-200 bg-white text-slate-700",
            )}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatMatchedInput(input: string): string {
  const [group, value] = input.split(":");

  if (group === "filingType" && value in filingTypeLabels) {
    return filingTypeLabels[value as keyof typeof filingTypeLabels];
  }

  if (group === "incomeSources" && value in incomeSourceLabels) {
    return incomeSourceLabels[value as keyof typeof incomeSourceLabels];
  }

  if (group === "deductionsOrExpenses" && value in deductionOrExpenseLabels) {
    return deductionOrExpenseLabels[value as keyof typeof deductionOrExpenseLabels];
  }

  if (group === "helpPreference" && value in helpPreferenceLabels) {
    return helpPreferenceLabels[value as keyof typeof helpPreferenceLabels];
  }

  if (group === "companyRevenue" && value in companyRevenueLabels) {
    return companyRevenueLabels[value as keyof typeof companyRevenueLabels];
  }

  return input;
}
