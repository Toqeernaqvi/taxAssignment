import { Badge } from "@/components/ui/Badge";
import { getSupportedFeatureLabels, getUnsupportedFeatureLabels } from "@/lib/productUtils";
import type { Product } from "@/types/product";

type ProductFeatureListProps = {
  product: Product;
  limit?: number;
  variant?: "supported" | "unsupported";
};

export function ProductFeatureList({
  product,
  limit,
  variant = "supported",
}: ProductFeatureListProps) {
  const featureLabels =
    variant === "supported" ? getSupportedFeatureLabels(product) : getUnsupportedFeatureLabels(product);
  const visibleFeatureLabels = typeof limit === "number" ? featureLabels.slice(0, limit) : featureLabels;
  const remainingCount = featureLabels.length - visibleFeatureLabels.length;

  return (
    <div className="flex flex-wrap gap-2">
      {visibleFeatureLabels.map((featureLabel) => (
        <Badge key={featureLabel} tone={variant === "supported" ? "green" : "slate"} className="gap-1.5">
          <span aria-hidden="true">{variant === "supported" ? "+" : "-"}</span>
          {featureLabel}
        </Badge>
      ))}
      {remainingCount > 0 && (
        <Badge tone="slate" className="bg-white">
          +{remainingCount} more
        </Badge>
      )}
    </div>
  );
}
