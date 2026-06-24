import { comparisonFeatureKeys, productFeatureLabels } from "@/lib/productFeatures";
import type { ProductFilterState, ProductSortOption } from "@/lib/productFilters";
import type { ProductFeatureKey } from "@/types/product";

type ProductFiltersProps = {
  filters: ProductFilterState;
  onFeatureChange: (featureKey: ProductFeatureKey | "all") => void;
  onSortChange: (sort: ProductSortOption) => void;
};

const sortOptions: Array<{ value: ProductSortOption; label: string }> = [
  { value: "recommended", label: "Recommended" },
  { value: "priceAsc", label: "Price: low to high" },
  { value: "priceDesc", label: "Price: high to low" },
  { value: "nameAsc", label: "Name: A to Z" },
];

export function ProductFilters({
  filters,
  onFeatureChange,
  onSortChange,
}: ProductFiltersProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-semibold text-slate-800">
        Supported feature
        <select
          value={filters.featureKey}
          onChange={(event) => onFeatureChange(event.target.value as ProductFeatureKey | "all")}
          className="mt-2 h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-950 shadow-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >
          <option value="all">All features</option>
          {comparisonFeatureKeys.map((featureKey) => (
            <option key={featureKey} value={featureKey}>
              {productFeatureLabels[featureKey]}
            </option>
          ))}
        </select>
      </label>

      <label className="text-sm font-semibold text-slate-800">
        Sort by
        <select
          value={filters.sort}
          onChange={(event) => onSortChange(event.target.value as ProductSortOption)}
          className="mt-2 h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-950 shadow-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >
          {sortOptions.map((sortOption) => (
            <option key={sortOption.value} value={sortOption.value}>
              {sortOption.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
