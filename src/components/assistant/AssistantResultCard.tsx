import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { AssistantResponse } from "@/types/assistant";

type AssistantResultCardProps = {
  response: AssistantResponse;
};

const intentLabels: Record<AssistantResponse["intent"], string> = {
  recommendation: "Recommendation",
  productComparison: "Comparison",
  featureSupport: "Feature support",
  productExplanation: "Product details",
  safety: "Safety",
  unknown: "Needs detail",
};

const confidenceTones: Record<AssistantResponse["confidence"], "green" | "amber" | "slate"> = {
  high: "green",
  medium: "amber",
  low: "slate",
};

export function AssistantResultCard({ response }: AssistantResultCardProps) {
  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap gap-2">
        <Badge tone="blue">{intentLabels[response.intent]}</Badge>
        <Badge tone={confidenceTones[response.confidence]}>
          {response.confidence} confidence
        </Badge>
      </div>

      {response.recommendedProductName && (
        <div className="mt-4 rounded-md bg-brand-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-800">
            Product guidance
          </p>
          <p className="mt-1 font-semibold text-slate-950">{response.recommendedProductName}</p>
        </div>
      )}

      {response.reasons.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-semibold text-slate-950">Why this answer</p>
          <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-600">
            {response.reasons.map((reason) => (
              <li key={reason}>- {reason}</li>
            ))}
          </ul>
        </div>
      )}

      {response.matchedSignals.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-semibold text-slate-950">Matched signals</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {Array.from(new Set(response.matchedSignals)).map((signal) => (
              <span
                key={signal}
                className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {signal}
              </span>
            ))}
          </div>
        </div>
      )}

      {response.warnings.length > 0 && (
        <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3">
          <p className="text-sm font-semibold text-amber-950">Notes</p>
          <ul className="mt-2 space-y-1 text-sm leading-6 text-amber-950">
            {response.warnings.map((warning) => (
              <li key={warning}>- {warning}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-4 text-xs leading-5 text-slate-500">{response.disclaimer}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button href="/recommend" variant="secondary" size="sm">
          Use recommendation wizard
        </Button>
        <Button href="/compare" variant="secondary" size="sm">
          Compare products
        </Button>
        <Button href="/products" variant="ghost" size="sm">
          View products
        </Button>
      </div>
    </div>
  );
}
