import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { ProductConfigValidationResult } from "@/lib/adminProductValidation";

type AdminConfigHealthPanelProps = {
  validation: ProductConfigValidationResult;
};

export function AdminConfigHealthPanel({ validation }: AdminConfigHealthPanelProps) {
  const errors = validation.issues.filter((issue) => issue.severity === "error");
  const warnings = validation.issues.filter((issue) => issue.severity === "warning");

  if (validation.issues.length === 0) {
    return (
      <Card className="border-emerald-200 bg-emerald-50">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Badge tone="green">Healthy</Badge>
            <h2 className="mt-4 text-lg font-semibold text-slate-950">Configuration looks healthy.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              All products include required fields and complete feature maps.
            </p>
          </div>
          <p className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-100">
            0 issues
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={errors.length > 0 ? "border-red-200 bg-red-50" : "border-amber-200 bg-amber-50"}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <Badge tone={errors.length > 0 ? "amber" : "green"}>
            {errors.length > 0 ? "Action needed" : "Warnings"}
          </Badge>
          <h2 className="mt-4 text-lg font-semibold text-slate-950">Configuration health</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            {errors.length} errors and {warnings.length} warnings found in the shared product configuration.
          </p>
        </div>
        <div className="flex gap-2 lg:shrink-0">
          <Badge tone="amber">{warnings.length} warnings</Badge>
          <Badge tone="slate" className={errors.length > 0 ? "bg-red-100 text-red-800 ring-red-200" : ""}>
            {errors.length} errors
          </Badge>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <IssueList title="Errors" issues={errors} emptyText="No errors." />
        <IssueList title="Warnings" issues={warnings} emptyText="No warnings." />
      </div>
    </Card>
  );
}

function IssueList({
  title,
  issues,
  emptyText,
}: {
  title: string;
  issues: ProductConfigValidationResult["issues"];
  emptyText: string;
}) {
  return (
    <div className="rounded-lg border border-white/70 bg-white p-4">
      <p className="font-semibold text-slate-950">{title}</p>
      {issues.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {issues.map((issue, index) => (
            <li key={`${issue.productId}-${issue.message}-${index}`} className="text-sm leading-6 text-slate-700">
              <span className="font-mono text-xs text-slate-500">{issue.productId}</span>: {issue.message}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-slate-600">{emptyText}</p>
      )}
    </div>
  );
}
