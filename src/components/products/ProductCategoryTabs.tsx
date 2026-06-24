import { formatCategoryLabel } from "@/lib/productUtils";
import { cn } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types/product";

type ProductCategoryTabsProps = {
  products: Product[];
  selectedCategory: ProductCategory | "all";
  onChange: (category: ProductCategory | "all") => void;
};

const categoryOptions: Array<ProductCategory | "all"> = ["all", "personal", "expert", "corporate"];

export function ProductCategoryTabs({
  products,
  selectedCategory,
  onChange,
}: ProductCategoryTabsProps) {
  return (
    <div aria-label="Product category" className="flex flex-wrap gap-2">
      {categoryOptions.map((category) => {
        const isActive = selectedCategory === category;
        const count =
          category === "all"
            ? products.length
            : products.filter((product) => product.category === category).length;
        const label = category === "all" ? "All" : formatCategoryLabel(category);

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold ring-1 transition",
              isActive
                ? "bg-slate-950 text-white ring-slate-950"
                : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50 hover:text-slate-950",
            )}
          >
            {label} ({count})
          </button>
        );
      })}
    </div>
  );
}
