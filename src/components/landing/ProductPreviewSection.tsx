import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatCategoryLabel, formatPrice, getProductById } from "@/lib/productUtils";
import type { Product, ProductCategory } from "@/types/product";

const featuredProductIds = [
  "free",
  "deluxe",
  "premier",
  "self-employed",
  "expert-assist",
  "business-corporate",
];

const categoryTone: Record<ProductCategory, "blue" | "green" | "amber" | "slate"> = {
  personal: "blue",
  expert: "green",
  corporate: "amber",
};

const isProduct = (product: Product | undefined): product is Product => Boolean(product);

export function ProductPreviewSection() {
  const featuredProducts = featuredProductIds.map(getProductById).filter(isProduct);

  return (
    <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Product catalog"
            title="Products for simple, complex, expert-assisted, and corporate filing needs."
            description="Browse the available product configurations and understand what each product is designed to support."
            headingLevel="h2"
          />
          <Button href="/products" variant="secondary" className="w-full sm:w-auto">
            View all products
          </Button>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <Card key={product.id} hover className="flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">{product.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
                </div>
                <Badge tone={categoryTone[product.category]}>{formatCategoryLabel(product.category)}</Badge>
              </div>

              <p className="mt-5 text-2xl font-bold text-slate-950">{formatPrice(product)}</p>

              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {product.highlights.slice(0, 3).map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Button href="/products" variant="secondary" className="w-full" aria-label={`View ${product.name} in products`}>
                  View product
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
