import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = {
  children: ReactNode;
  tone?: "blue" | "green" | "amber" | "slate";
  className?: string;
};

const tones = {
  blue: "bg-brand-50 text-brand-900 ring-brand-100",
  green: "bg-emerald-50 text-emerald-800 ring-emerald-100",
  amber: "bg-accent-50 text-accent-700 ring-accent-100",
  slate: "bg-slate-100 text-slate-700 ring-slate-200",
};

export function Badge({ children, tone = "blue", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex rounded-md px-3 py-1 text-xs font-semibold ring-1", tones[tone], className)}>
      {children}
    </span>
  );
}
