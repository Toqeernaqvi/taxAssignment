import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { productFeatureLabels } from "@/lib/productFeatures";
import {
  formatCategoryLabel,
  formatPrice,
  getCategoryBadgeTone,
  productSupportsFeature,
} from "@/lib/productUtils";
import type { Product, ProductFeatureKey } from "@/types/product";

type ComparisonMobileCardsProps = {
  products: Product[];
  featureKeys: ProductFeatureKey[];
};

export function ComparisonMobileCards({ products, featureKeys }: ComparisonMobileCardsProps) {
  return (
    <div className="mt-6 grid gap-5 md:hidden">
      {products.map((product) => {
        const supportedFeatures = featureKeys.filter((featureKey) =>
          productSupportsFeature(product, featureKey),
        );
        const unsupportedFeatures = featureKeys.filter(
          (featureKey) => !productSupportsFeature(product, featureKey),
        );

        return (
          <Card key={product.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-950">{product.name}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
              </div>
              <Badge tone={getCategoryBadgeTone(product.category)}>
                {formatCategoryLabel(product.category)}
              </Badge>
            </div>

            <div className="mt-5 rounded-md bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Starting at</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">{formatPrice(product)}</p>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Best for</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{product.bestFor.join(", ")}</p>
            </div>

            {featureKeys.length > 0 ? (
              <>
                <FeaturePills
                  title="Key supported features"
                  featureKeys={supportedFeatures.slice(0, 8)}
                  variant="supported"
                />
                <FeaturePills
                  title="Key unsupported features"
                  featureKeys={unsupportedFeatures.slice(0, 6)}
                  variant="unsupported"
                />
              </>
            ) : (
              <p className="mt-5 rounded-md bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                The selected comparison group contains product basics rather than feature rows.
              </p>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button href="/recommend">Check fit</Button>
              <Button href="/assistant" variant="secondary">
                Ask assistant
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function FeaturePills({
  title,
  featureKeys,
  variant,
}: {
  title: string;
  featureKeys: ProductFeatureKey[];
  variant: "supported" | "unsupported";
}) {
  return (
    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</p>
      {featureKeys.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {featureKeys.map((featureKey) => (
            <Badge key={featureKey} tone={variant === "supported" ? "green" : "slate"}>
              <span aria-hidden="true" className="mr-1">
                {variant === "supported" ? "+" : "-"}
              </span>
              {productFeatureLabels[featureKey]}
            </Badge>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-sm leading-6 text-slate-600">No key items in this group.</p>
      )}
    </div>
  );
}
