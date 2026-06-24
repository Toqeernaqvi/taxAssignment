"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { appName } from "@/lib/constants";
import { navRoutes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container className="flex min-h-16 flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between md:gap-6">
        <Link href="/" className="flex items-center gap-3 font-semibold text-slate-950">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-700 text-sm font-bold text-white shadow-sm">
            TW
          </span>
          <span>{appName}</span>
        </Link>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:flex-1">
          <nav className="flex flex-wrap items-center gap-1 md:justify-center" aria-label="Main navigation">
            {navRoutes.map((route) => {
              const isActive =
                route.href === "/" ? pathname === route.href : pathname.startsWith(route.href);

              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950",
                    isActive && "bg-slate-100 text-slate-950",
                  )}
                >
                  {route.label}
                </Link>
              );
            })}
          </nav>
          <Button href="/recommend" size="sm" className="w-full sm:w-auto">
            Find My Product
          </Button>
        </div>
      </Container>
    </header>
  );
}
