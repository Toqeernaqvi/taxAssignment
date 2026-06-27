import { AdminConfigHealthPanel } from "@/components/admin/AdminConfigHealthPanel";
import { AdminConfigNotice } from "@/components/admin/AdminConfigNotice";
import { AdminFeatureMatrix } from "@/components/admin/AdminFeatureMatrix";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";
import { AdminProductConfigCard } from "@/components/admin/AdminProductConfigCard";
import { AdminProductConfigTable } from "@/components/admin/AdminProductConfigTable";
import { AdminProductJsonPreview } from "@/components/admin/AdminProductJsonPreview";
import { AdminStatsCards } from "@/components/admin/AdminStatsCards";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { products } from "@/data/products";
import { validateProductConfig } from "@/lib/adminProductValidation";
import { adminReadOnlyNotice } from "@/lib/constants";

export function AdminProductsDashboard() {
  const validation = validateProductConfig(products);
  const issueProductCount = new Set(validation.issues.map((issue) => issue.productId)).size;

  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          eyebrow="Admin"
          title="Product Configuration"
          description="Review the structured product data used by the catalog, comparison table, recommendation engine, and assistant."
          className="max-w-3xl"
        />
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Button href="/products" variant="secondary">
            View Products
          </Button>
          <Button href="/compare">Compare Products</Button>
          <AdminLogoutButton />
        </div>
      </div>

      <Card className="mt-8 border-amber-200 bg-amber-50">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-semibold text-slate-950">Read-only admin view</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{adminReadOnlyNotice}</p>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
            Editing disabled
          </span>
        </div>
      </Card>

      <section className="mt-8" aria-labelledby="admin-stats-heading">
        <h2 id="admin-stats-heading" className="sr-only">
          Product configuration summary
        </h2>
        <AdminStatsCards products={products} issueProductCount={issueProductCount} />
      </section>

      <section className="mt-8" aria-labelledby="admin-health-heading">
        <h2 id="admin-health-heading" className="sr-only">
          Configuration health
        </h2>
        <AdminConfigHealthPanel validation={validation} />
      </section>

      <section className="mt-8" aria-labelledby="admin-table-heading">
        <h2 id="admin-table-heading" className="sr-only">
          Product configuration table
        </h2>
        <AdminProductConfigTable products={products} />
      </section>

      <section className="mt-8" aria-labelledby="admin-cards-heading">
        <div className="mb-5">
          <h2 id="admin-cards-heading" className="text-2xl font-semibold tracking-tight text-slate-950">
            Product records
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Detailed cards expose the modeled fields and feature mappings for each product.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {products.map((product) => (
            <AdminProductConfigCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="admin-matrix-heading">
        <h2 id="admin-matrix-heading" className="sr-only">
          Feature support matrix
        </h2>
        <AdminFeatureMatrix products={products} />
      </section>

      <section className="mt-8" aria-labelledby="admin-json-heading">
        <h2 id="admin-json-heading" className="sr-only">
          Product JSON preview
        </h2>
        <AdminProductJsonPreview products={products} />
      </section>

      <div className="mt-8">
        <AdminConfigNotice />
      </div>

      <Card className="mt-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">Review public product flows</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Use these links to verify that public pages consume the same centralized configuration.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:shrink-0">
            <Button href="/products" variant="secondary">
              View Products
            </Button>
            <Button href="/compare" variant="secondary">
              Compare Products
            </Button>
            <Button href="/recommend" variant="secondary">
              Test Recommendation Wizard
            </Button>
            <Button href="/assistant">Open Assistant</Button>
          </div>
        </div>
      </Card>
    </>
  );
}
