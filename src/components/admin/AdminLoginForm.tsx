"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextPath = searchParams.get("next") ?? "/admin/products";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        setError(payload.error ?? "Unable to sign in.");
        return;
      }

      router.replace(nextPath.startsWith("/admin") ? nextPath : "/admin/products");
      router.refresh();
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="mx-auto max-w-md border-2 border-brand-900 shadow-crisp">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Admin</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-brand-900">Sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Enter the admin credentials to view the product configuration dashboard.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="admin-email" className="text-sm font-semibold text-slate-800">
            Email
          </label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            className="mt-2 h-11 w-full rounded-md border border-brand-900 bg-paper-50 px-3 text-sm text-slate-950 outline-none transition focus:border-brand-700 focus:ring-2 focus:ring-brand-100"
            required
          />
        </div>

        <div>
          <label htmlFor="admin-password" className="text-sm font-semibold text-slate-800">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            className="mt-2 h-11 w-full rounded-md border border-brand-900 bg-paper-50 px-3 text-sm text-slate-950 outline-none transition focus:border-brand-700 focus:ring-2 focus:ring-brand-100"
            required
          />
        </div>

        {error && (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </Card>
  );
}
