import { Card } from "@/components/ui/Card";
import { allProductFeatureKeys } from "@/lib/productFeatures";
import { getSupportedFeatureCount } from "@/lib/productUtils";
import type { Product } from "@/types/product";

type AdminStatsCardsProps = {
  products: Product[];
  issueProductCount: number;
};

export function AdminStatsCards({ products, issueProductCount }: AdminStatsCardsProps) {
  const personalCount = products.filter((product) => product.category === "personal").length;
  const expertCount = products.filter((product) => product.category === "expert").length;
  const corporateCount = products.filter((product) => product.category === "corporate").length;
  const supportedFeatureCount = products.reduce(
    (total, product) => total + getSupportedFeatureCount(product),
    0,
  );

  const stats = [
    {
      label: "Total products",
      value: products.length,
      helper: "Configured product records",
    },
    {
      label: "Personal products",
      value: personalCount,
      helper: "Self-file personal tiers",
    },
    {
      label: "Expert products",
      value: expertCount,
      helper: "Assisted personal services",
    },
    {
      label: "Corporate products",
      value: corporateCount,
      helper: "Incorporated filing options",
    },
    {
      label: "Supported features",
      value: supportedFeatureCount,
      helper: `Across ${allProductFeatureKeys.length} configured feature keys`,
    },
    {
      label: "Products with issues",
      value: issueProductCount,
      helper: "Validation warnings or errors",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="p-5">
          <p className="text-sm font-medium text-slate-500">{stat.label}</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{stat.value}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{stat.helper}</p>
        </Card>
      ))}
    </div>
  );
}
