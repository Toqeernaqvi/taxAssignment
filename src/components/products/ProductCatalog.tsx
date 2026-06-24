"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductCatalogEmptyState } from "@/components/products/ProductCatalogEmptyState";
import { ProductCategoryTabs } from "@/components/products/ProductCategoryTabs";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductSearch } from "@/components/products/ProductSearch";
import { Button } from "@/components/ui/Button";
import { products } from "@/data/products";
import { productFeatureLabels } from "@/lib/productFeatures";
import { filterProducts, type ProductFilterState, type ProductSortOption } from "@/lib/productFilters";
import { formatCategoryLabel } from "@/lib/productUtils";
import type { ProductCategory, ProductFeatureKey } from "@/types/product";

const defaultFilters: ProductFilterState = {
  searchQuery: "",
  category: "all",
  featureKey: "all",
  sort: "recommended",
};

export function ProductCatalog() {
  const [filters, setFilters] = useState<ProductFilterState>(defaultFilters);
  const filteredProducts = useMemo(() => filterProducts(products, filters), [filters]);
  const hasActiveFilters =
    filters.searchQuery.trim() !== "" ||
    filters.category !== "all" ||
    filters.featureKey !== "all" ||
    filters.sort !== "recommended";

  const resetFilters = () => setFilters(defaultFilters);

  return (
    <section className="mt-10">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end">
          <ProductSearch
            value={filters.searchQuery}
            onChange={(searchQuery) => setFilters((currentFilters) => ({ ...currentFilters, searchQuery }))}
          />
          <div className="lg:w-[440px]">
            <ProductFilters
              filters={filters}
              onFeatureChange={(featureKey) =>
                setFilters((currentFilters) => ({ ...currentFilters, featureKey }))
              }
              onSortChange={(sort: ProductSortOption) =>
                setFilters((currentFilters) => ({ ...currentFilters, sort }))
              }
            />
          </div>
        </div>

        <div className="mt-5 border-t border-slate-200 pt-5">
          <ProductCategoryTabs
            products={products}
            selectedCategory={filters.category}
            onChange={(category: ProductCategory | "all") =>
              setFilters((currentFilters) => ({ ...currentFilters, category }))
            }
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-slate-700">{getFilterSummary(filteredProducts.length, filters)}</p>
        {hasActiveFilters ? (
          <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
            Reset filters
          </Button>
        ) : null}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <ProductCatalogEmptyState onReset={resetFilters} />
        </div>
      )}
    </section>
  );
}

function getFilterSummary(productCount: number, filters: ProductFilterState): string {
  const productNoun = productCount === 1 ? "product" : "products";
  const parts: string[] = [`Showing ${productCount}`];

  if (filters.category !== "all") {
    parts.push(formatCategoryLabel(filters.category).toLowerCase());
  }

  parts.push(productNoun);

  if (filters.searchQuery.trim()) {
    parts.push(`matching "${filters.searchQuery.trim()}"`);
  }

  if (filters.featureKey !== "all") {
    parts.push(`supporting ${productFeatureLabels[filters.featureKey]}`);
  }

  return parts.join(" ");
}
