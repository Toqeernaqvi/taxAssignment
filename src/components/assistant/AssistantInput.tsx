"use client";

import { Button } from "@/components/ui/Button";

type AssistantInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  error?: string | null;
};

export function AssistantInput({
  value,
  onChange,
  onSubmit,
  isLoading,
  error,
}: AssistantInputProps) {
  return (
    <form
      className="border-t border-slate-200 bg-white p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor="assistant-question" className="text-sm font-semibold text-slate-900">
        Ask a product question
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <textarea
          id="assistant-question"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
              event.preventDefault();
              onSubmit();
            }
          }}
          disabled={isLoading}
          rows={2}
          placeholder="Ask about products, features, or your filing situation..."
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "assistant-input-error" : undefined}
          className="min-h-20 flex-1 resize-none rounded-md border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 disabled:bg-slate-50 disabled:text-slate-500"
        />
        <Button
          type="submit"
          disabled={isLoading || value.trim().length === 0}
          className="self-start sm:h-20"
        >
          {isLoading ? "Sending..." : "Send"}
        </Button>
      </div>
      <div className="mt-2 flex flex-col gap-1 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>Use Ctrl or Cmd + Enter to send from the textarea.</span>
        {error && (
          <span id="assistant-input-error" className="font-medium text-red-700">
            {error}
          </span>
        )}
      </div>
    </form>
  );
}
