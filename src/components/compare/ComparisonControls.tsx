"use client";

import type { ComparisonSectionId } from "@/lib/comparisonConfig";
import type { ProductCategory } from "@/types/product";

type CategoryFilter = ProductCategory | "all";
type SectionFilter = ComparisonSectionId | "all";

type ComparisonControlsProps = {
  category: CategoryFilter;
  section: SectionFilter;
  compact: boolean;
  sectionOptions: Array<{ id: ComparisonSectionId; title: string }>;
  onCategoryChange: (category: CategoryFilter) => void;
  onSectionChange: (section: SectionFilter) => void;
  onCompactChange: (compact: boolean) => void;
};

const categoryOptions: Array<{ value: CategoryFilter; label: string }> = [
  { value: "all", label: "All products" },
  { value: "personal", label: "Personal" },
  { value: "expert", label: "Expert" },
  { value: "corporate", label: "Corporate" },
];

export function ComparisonControls({
  category,
  section,
  compact,
  sectionOptions,
  onCategoryChange,
  onSectionChange,
  onCompactChange,
}: ComparisonControlsProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
        <label className="block">
          <span className="text-sm font-semibold text-slate-800">Product category</span>
          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value as CategoryFilter)}
            className="mt-2 h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
          >
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-slate-800">Feature group</span>
          <select
            value={section}
            onChange={(event) => onSectionChange(event.target.value as SectionFilter)}
            className="mt-2 h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
          >
            <option value="all">All sections</option>
            {sectionOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.title}
              </option>
            ))}
          </select>
        </label>

        <label className="flex h-11 items-center gap-3 rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-sm">
          <input
            type="checkbox"
            checked={compact}
            onChange={(event) => onCompactChange(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand-700 focus:ring-brand-700"
          />
          Show key rows only
        </label>
      </div>
    </div>
  );
}
