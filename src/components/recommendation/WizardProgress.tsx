import { cn } from "@/lib/utils";

type ProgressStep = {
  id: string;
  label: string;
};

type WizardProgressProps = {
  steps: ProgressStep[];
  currentStepId: string;
};

export function WizardProgress({ steps, currentStepId }: WizardProgressProps) {
  const currentIndex = Math.max(
    0,
    steps.findIndex((step) => step.id === currentStepId),
  );
  const progress = steps.length > 1 ? (currentIndex / (steps.length - 1)) * 100 : 100;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-slate-950">
          Step {currentIndex + 1} of {steps.length}
        </p>
        <p className="text-sm text-slate-500">{steps[currentIndex]?.label}</p>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
        <div className="h-full rounded-full bg-brand-700 transition-all" style={{ width: `${progress}%` }} />
      </div>
      <ol className="mt-4 grid gap-2 text-xs font-medium text-slate-500 sm:grid-cols-3 lg:grid-cols-none">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className={cn(
              "flex items-center gap-2 rounded-md px-2 py-1.5",
              index === currentIndex && "bg-brand-50 text-brand-800",
              index < currentIndex && "text-slate-900",
            )}
          >
            <span
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px]",
                index <= currentIndex
                  ? "border-brand-700 bg-brand-700 text-white"
                  : "border-slate-200 bg-white text-slate-500",
              )}
            >
              {index + 1}
            </span>
            <span className="truncate">{step.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
