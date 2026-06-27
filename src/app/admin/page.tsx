import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { Container } from "@/components/ui/Container";
import { adminAuthCookieName, adminAuthCookieValue } from "@/lib/adminAuth";

export const metadata: Metadata = {
  title: "Admin Sign In",
  description: "Sign in to view the admin product configuration dashboard.",
};

export default async function AdminLoginPage() {
  const cookieStore = await cookies();
  const isAuthenticated =
    cookieStore.get(adminAuthCookieName)?.value === adminAuthCookieValue;

  if (isAuthenticated) {
    redirect("/admin/products");
  }

  return (
    <Container className="py-12 sm:py-16">
      <AdminLoginForm />
    </Container>
  );
}
