"use client";

import { useMemo, useRef, useState } from "react";
import { AnswerSummary } from "@/components/recommendation/AnswerSummary";
import { OptionCard } from "@/components/recommendation/OptionCard";
import { RecommendationResultCard } from "@/components/recommendation/RecommendationResultCard";
import { WizardProgress } from "@/components/recommendation/WizardProgress";
import { WizardStepCard } from "@/components/recommendation/WizardStepCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { validateRecommendationAnswers } from "@/lib/recommendationValidation";
import {
  companyRevenueOptions,
  deductionOrExpenseOptions,
  filingTypeOptions,
  helpPreferenceOptions,
  incomeSourceOptions,
} from "@/lib/wizardOptions";
import type {
  CompanyRevenue,
  DeductionOrExpense,
  FilingType,
  HelpPreference,
  IncomeSource,
  RecommendationAnswers,
  RecommendationResult,
} from "@/types/recommendation";

type WizardStepId =
  | "filingType"
  | "incomeSources"
  | "deductionsOrExpenses"
  | "helpPreference"
  | "companyRevenue"
  | "result";

const initialAnswers: RecommendationAnswers = {
  filingType: null,
  incomeSources: [],
  deductionsOrExpenses: [],
  helpPreference: null,
  companyRevenue: null,
};

const stepLabels: Record<WizardStepId, string> = {
  filingType: "Filing Type",
  incomeSources: "Income",
  deductionsOrExpenses: "Deductions",
  helpPreference: "Help",
  companyRevenue: "Revenue",
  result: "Result",
};

export function RecommendationWizard() {
  const [answers, setAnswers] = useState<RecommendationAnswers>(initialAnswers);
  const [currentStepId, setCurrentStepId] = useState<WizardStepId>("filingType");
  const [stepError, setStepError] = useState<string | null>(null);
  const [apiErrors, setApiErrors] = useState<string[]>([]);
  const [recommendation, setRecommendation] = useState<RecommendationResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const wizardRef = useRef<HTMLDivElement>(null);

  const visibleSteps = useMemo(() => {
    const steps: WizardStepId[] = [
      "filingType",
      "incomeSources",
      "deductionsOrExpenses",
      "helpPreference",
    ];

    if (answers.filingType === "incorporatedCompany") {
      steps.push("companyRevenue");
    }

    steps.push("result");
    return steps.map((id) => ({ id, label: stepLabels[id] }));
  }, [answers.filingType]);

  const currentIndex = visibleSteps.findIndex((step) => step.id === currentStepId);
  const isFirstStep = currentIndex <= 0;
  const isLastQuestionStep = visibleSteps[currentIndex + 1]?.id === "result";

  function clearResult() {
    setRecommendation(null);
    setApiErrors([]);
  }

  function moveToStep(stepId: WizardStepId) {
    setCurrentStepId(stepId);
    setStepError(null);
    requestAnimationFrame(() => {
      wizardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function handleFilingTypeSelect(value: FilingType) {
    setAnswers((current) => ({
      ...current,
      filingType: value,
      companyRevenue: value === "incorporatedCompany" ? current.companyRevenue ?? null : null,
    }));
    clearResult();
  }

  function handleIncomeToggle(value: IncomeSource) {
    setAnswers((current) => ({
      ...current,
      incomeSources: current.incomeSources.includes(value)
        ? current.incomeSources.filter((source) => source !== value)
        : [...current.incomeSources, value],
    }));
    clearResult();
  }

  function handleDeductionToggle(value: DeductionOrExpense) {
    setAnswers((current) => {
      if (value === "noSpecialDeductions") {
        return {
          ...current,
          deductionsOrExpenses: current.deductionsOrExpenses.includes(value) ? [] : [value],
        };
      }

      const withoutNone = current.deductionsOrExpenses.filter(
        (deduction) => deduction !== "noSpecialDeductions",
      );

      return {
        ...current,
        deductionsOrExpenses: withoutNone.includes(value)
          ? withoutNone.filter((deduction) => deduction !== value)
          : [...withoutNone, value],
      };
    });
    clearResult();
  }

  function handleHelpPreferenceSelect(value: HelpPreference) {
    setAnswers((current) => ({ ...current, helpPreference: value }));
    clearResult();
  }

  function handleCompanyRevenueSelect(value: CompanyRevenue) {
    setAnswers((current) => ({ ...current, companyRevenue: value }));
    clearResult();
  }

  function validateCurrentStep() {
    if (currentStepId === "filingType" && !answers.filingType) {
      return "Please choose what you are filing for.";
    }

    if (currentStepId === "incomeSources" && answers.incomeSources.length === 0) {
      return "Select at least one income source.";
    }

    if (currentStepId === "deductionsOrExpenses" && answers.deductionsOrExpenses.length === 0) {
      return "Select at least one deduction option, or choose No special deductions.";
    }

    if (currentStepId === "helpPreference" && !answers.helpPreference) {
      return "Please choose how much help you want.";
    }

    if (
      currentStepId === "companyRevenue" &&
      answers.filingType === "incorporatedCompany" &&
      !answers.companyRevenue
    ) {
      return "Please indicate whether the company had revenue.";
    }

    return null;
  }

  async function handleNext() {
    const validationError = validateCurrentStep();

    if (validationError) {
      setStepError(validationError);
      return;
    }

    setStepError(null);

    if (isLastQuestionStep) {
      await submitRecommendation();
      return;
    }

    const nextStep = visibleSteps[currentIndex + 1];
    if (nextStep) {
      moveToStep(nextStep.id as WizardStepId);
    }
  }

  function handleBack() {
    if (isFirstStep) {
      return;
    }

    const previousStep = visibleSteps[currentIndex - 1];
    if (previousStep) {
      moveToStep(previousStep.id as WizardStepId);
    }
  }

  async function submitRecommendation() {
    const validation = validateRecommendationAnswers(answers);

    if (!validation.isValid) {
      setApiErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    setApiErrors([]);

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(answers),
      });
      const payload = await response.json();

      if (!response.ok) {
        setApiErrors(payload.errors ?? ["Unable to generate a recommendation at this time."]);
        return;
      }

      setRecommendation(payload as RecommendationResult);
      moveToStep("result");
    } catch {
      setApiErrors(["Unable to generate a recommendation at this time."]);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleRestart() {
    setAnswers(initialAnswers);
    setRecommendation(null);
    setApiErrors([]);
    setIsSubmitting(false);
    moveToStep("filingType");
  }

  return (
    <div ref={wizardRef} className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <WizardProgress steps={visibleSteps} currentStepId={currentStepId} />
        <Card className="hidden lg:block" title="Answer summary">
          <AnswerSummary answers={answers} />
        </Card>
      </div>

      <div className="space-y-6">
        {currentStepId === "result" ? (
          recommendation ? (
            <RecommendationResultCard
              result={recommendation}
              answers={answers}
              onRestart={handleRestart}
            />
          ) : (
            <Card>
              <p className="font-semibold text-slate-950">Recommendation not ready</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Complete the questionnaire to calculate a product recommendation.
              </p>
              <div className="mt-5">
                <Button type="button" onClick={() => moveToStep("filingType")}>
                  Start questionnaire
                </Button>
              </div>
            </Card>
          )
        ) : (
          <>
            {renderCurrentStep()}

            {apiErrors.length > 0 ? (
              <div
                className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900"
                aria-live="polite"
              >
                {apiErrors.map((error) => (
                  <p key={error}>{error}</p>
                ))}
              </div>
            ) : null}

            <div className="flex flex-col-reverse gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="button"
                variant="secondary"
                onClick={handleBack}
                disabled={isFirstStep || isSubmitting}
                className="w-full sm:w-auto"
              >
                Back
              </Button>
              <Button
                type="button"
                onClick={handleNext}
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                {isSubmitting
                  ? "Calculating recommendation..."
                  : isLastQuestionStep
                    ? "Get recommendation"
                    : "Continue"}
              </Button>
            </div>

            <Card className="lg:hidden" title="Answer summary">
              <AnswerSummary answers={answers} />
            </Card>
          </>
        )}
      </div>
    </div>
  );

  function renderCurrentStep() {
    if (currentStepId === "filingType") {
      return (
        <WizardStepCard
          title="What are you filing for?"
          description="Choose the filing path that best matches this return."
          error={stepError}
        >
          <div className="grid gap-3">
            {filingTypeOptions.map((option) => (
              <OptionCard
                key={option.value}
                title={option.label}
                description={option.description}
                mode="single"
                selected={answers.filingType === option.value}
                onSelect={() => handleFilingTypeSelect(option.value)}
              />
            ))}
          </div>
        </WizardStepCard>
      );
    }

    if (currentStepId === "incomeSources") {
      return (
        <WizardStepCard
          title="Which income sources apply to you?"
          description="Select every income source that applies. This helps the engine identify advanced filing needs."
          error={stepError}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {incomeSourceOptions.map((option) => (
              <OptionCard
                key={option.value}
                title={option.label}
                description={option.description}
                mode="multi"
                selected={answers.incomeSources.includes(option.value)}
                onSelect={() => handleIncomeToggle(option.value)}
              />
            ))}
          </div>
        </WizardStepCard>
      );
    }

    if (currentStepId === "deductionsOrExpenses") {
      return (
        <WizardStepCard
          title="Which deductions or expenses apply to you?"
          description="Select any deductions or expenses you expect to claim, or choose No special deductions."
          error={stepError}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {deductionOrExpenseOptions.map((option) => (
              <OptionCard
                key={option.value}
                title={option.label}
                description={option.description}
                mode="multi"
                selected={answers.deductionsOrExpenses.includes(option.value)}
                onSelect={() => handleDeductionToggle(option.value)}
              />
            ))}
          </div>
        </WizardStepCard>
      );
    }

    if (currentStepId === "helpPreference") {
      return (
        <WizardStepCard
          title="How much help do you want?"
          description="Choose the level of support you want while preparing this return."
          error={stepError}
        >
          <div className="grid gap-3">
            {helpPreferenceOptions.map((option) => (
              <OptionCard
                key={option.value}
                title={option.label}
                description={option.description}
                mode="single"
                selected={answers.helpPreference === option.value}
                onSelect={() => handleHelpPreferenceSelect(option.value)}
              />
            ))}
          </div>
        </WizardStepCard>
      );
    }

    return (
      <WizardStepCard
        title="Did the company have revenue?"
        description="Corporate products are selected based on whether the incorporated company had revenue."
        error={stepError}
      >
        <div className="grid gap-3">
          {companyRevenueOptions.map((option) => (
            <OptionCard
              key={option.value}
              title={option.label}
              description={option.description}
              mode="single"
              selected={answers.companyRevenue === option.value}
              onSelect={() => handleCompanyRevenueSelect(option.value)}
            />
          ))}
        </div>
      </WizardStepCard>
    );
  }
}
