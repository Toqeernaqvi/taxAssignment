import { cn } from "@/lib/utils";

type OptionCardProps = {
  title: string;
  description: string;
  selected: boolean;
  disabled?: boolean;
  mode: "single" | "multi";
  onSelect: () => void;
};

export function OptionCard({
  title,
  description,
  selected,
  disabled = false,
  mode,
  onSelect,
}: OptionCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onSelect}
      className={cn(
        "group flex w-full items-start gap-4 rounded-lg border bg-white p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        selected
          ? "border-brand-700 bg-brand-50 shadow-sm"
          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border",
          mode === "single" ? "rounded-full" : "rounded",
          selected ? "border-brand-700 bg-brand-700" : "border-slate-300 bg-white",
        )}
        aria-hidden="true"
      >
        {selected ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
      </span>
      <span>
        <span className="block font-semibold text-slate-950">{title}</span>
        <span className="mt-1 block text-sm leading-6 text-slate-600">{description}</span>
      </span>
    </button>
  );
}
