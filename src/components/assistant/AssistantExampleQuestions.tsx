"use client";

import { assistantExampleQuestions } from "@/lib/constants";

type AssistantExampleQuestionsProps = {
  onSelect: (question: string) => void;
  disabled?: boolean;
};

export function AssistantExampleQuestions({
  onSelect,
  disabled = false,
}: AssistantExampleQuestionsProps) {
  return (
    <div className="space-y-3">
      {assistantExampleQuestions.map((question) => (
        <button
          key={question}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(question)}
          className="w-full rounded-md border border-slate-200 bg-white p-3 text-left text-sm leading-6 text-slate-700 transition hover:border-brand-200 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {question}
        </button>
      ))}
    </div>
  );
}
