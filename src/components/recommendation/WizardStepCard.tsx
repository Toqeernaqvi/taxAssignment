import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

type WizardStepCardProps = {
  title: string;
  description: string;
  error?: string | null;
  children: ReactNode;
};

export function WizardStepCard({ title, description, error, children }: WizardStepCardProps) {
  return (
    <Card>
      <fieldset aria-describedby={error ? "wizard-step-error" : undefined}>
        <legend className="text-2xl font-semibold tracking-tight text-slate-950">{title}</legend>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
        {error ? (
          <p
            id="wizard-step-error"
            className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
            aria-live="polite"
          >
            {error}
          </p>
        ) : null}
        <div className="mt-6">{children}</div>
      </fieldset>
    </Card>
  );
}
