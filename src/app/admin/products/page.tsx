import type { Metadata } from "next";
import { AdminProductsDashboard } from "@/components/admin/AdminProductsDashboard";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Product Configuration",
  description: "Review the read-only product configuration and validation status.",
};

export default function AdminProductsPage() {
  return (
    <Container className="py-12 sm:py-16">
      <AdminProductsDashboard />
    </Container>
  );
}
