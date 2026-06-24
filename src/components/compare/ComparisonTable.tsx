"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { ComparisonControls } from "@/components/compare/ComparisonControls";
import { ComparisonFeatureGroup } from "@/components/compare/ComparisonFeatureGroup";
import { ComparisonMobileCards } from "@/components/compare/ComparisonMobileCards";
import { ProductColumnHeader } from "@/components/compare/ProductColumnHeader";
import { products } from "@/data/products";
import {
  comparisonSections,
  keyComparisonRowKeys,
  type ComparisonRow,
  type ComparisonSection,
  type ComparisonSectionId,
} from "@/lib/comparisonConfig";
import { formatCategoryLabel, formatPrice, productSupportsFeature } from "@/lib/productUtils";
import type { Product, ProductCategory } from "@/types/product";

type CategoryFilter = ProductCategory | "all";
type SectionFilter = ComparisonSectionId | "all";

export function ComparisonTable() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [section, setSection] = useState<SectionFilter>("all");
  const [compact, setCompact] = useState(false);

  const visibleProducts = useMemo(() => {
    if (category === "all") {
      return products;
    }

    return products.filter((product) => product.category === category);
  }, [category]);

  const visibleSections = useMemo(() => {
    return comparisonSections
      .filter((comparisonSection) => section === "all" || comparisonSection.id === section)
      .map((comparisonSection) => ({
        ...comparisonSection,
        rows: compact
          ? comparisonSection.rows.filter((row) => keyComparisonRowKeys.includes(row.key))
          : comparisonSection.rows,
      }))
      .filter((comparisonSection) => comparisonSection.rows.length > 0);
  }, [compact, section]);

  const visibleMobileFeatureKeys = useMemo(() => {
    return visibleSections.flatMap((comparisonSection) =>
      comparisonSection.rows
        .filter((row) => row.type === "feature")
        .map((row) => row.key),
    );
  }, [visibleSections]);

  return (
    <section className="mt-10">
      <ComparisonControls
        category={category}
        section={section}
        compact={compact}
        sectionOptions={comparisonSections.map(({ id, title }) => ({ id, title }))}
        onCategoryChange={setCategory}
        onSectionChange={setSection}
        onCompactChange={setCompact}
      />

      <div className="mt-6 hidden md:block">
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1120px] border-collapse text-left text-sm">
              <thead className="sticky top-0 z-20 bg-white text-slate-600 shadow-sm">
                <tr>
                  <th className="sticky left-0 z-30 w-56 border-b border-slate-200 bg-white px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Feature
                  </th>
                  {visibleProducts.map((product) => (
                    <th key={product.id} className="border-b border-slate-200 px-5 py-4 align-top">
                      <ProductColumnHeader product={product} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {visibleSections.map((comparisonSection) => (
                  <ComparisonSectionRows
                    key={comparisonSection.id}
                    section={comparisonSection}
                    products={visibleProducts}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <ComparisonMobileCards products={visibleProducts} featureKeys={visibleMobileFeatureKeys} />
    </section>
  );
}

function ComparisonSectionRows({
  section,
  products: visibleProducts,
}: {
  section: ComparisonSection;
  products: Product[];
}) {
  return (
    <>
      <ComparisonFeatureGroup section={section} columnCount={visibleProducts.length + 1} />
      {section.rows.map((row) => (
        <tr key={`${section.id}-${row.key}`} className="hover:bg-slate-50">
          <th className="sticky left-0 z-10 border-r border-slate-100 bg-white px-5 py-4 font-semibold text-slate-950">
            {row.label}
          </th>
          {visibleProducts.map((product) => (
            <td key={`${product.id}-${row.key}`} className="px-5 py-4 align-top text-slate-700">
              <ComparisonCell product={product} row={row} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

function ComparisonCell({ product, row }: { product: Product; row: ComparisonRow }) {
  if (row.type === "metadata") {
    if (row.key === "price") {
      return <span className="font-semibold text-slate-950">{formatPrice(product)}</span>;
    }

    if (row.key === "category") {
      return <span>{formatCategoryLabel(product.category)}</span>;
    }

    return <span className="leading-6">{product.bestFor.join(", ")}</span>;
  }

  const supported = productSupportsFeature(product, row.key);

  return (
    <span
      aria-label={supported ? `${row.label} included in ${product.name}` : `${row.label} not included in ${product.name}`}
      className={supported ? "inline-flex items-center gap-2 font-medium text-emerald-700" : "inline-flex items-center gap-2 text-slate-500"}
    >
      <span
        aria-hidden="true"
        className={supported ? "flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-500 ring-1 ring-slate-200"}
      >
        {supported ? "+" : "-"}
      </span>
      {supported ? "Included" : "Not included"}
    </span>
  );
}
