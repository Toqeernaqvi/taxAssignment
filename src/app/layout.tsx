import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TaxWise AI | Product Recommendation Platform",
    template: "%s | TaxWise AI",
  },
  description:
    "AI-assisted product recommendation platform for a fictional tax software company.",
  keywords: [
    "tax software",
    "product recommendation",
    "AI assistant",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "TaxWise AI" }],
  creator: "TaxWise AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
