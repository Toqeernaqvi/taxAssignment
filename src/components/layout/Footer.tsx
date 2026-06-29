import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { appDisclaimer, appName } from "@/lib/constants";
import { navRoutes } from "@/lib/routes";

export function Footer() {
  return (
    <footer className="border-t-2 border-brand-900 bg-brand-900 text-white">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <p className="font-semibold">{appName}</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-50">{appDisclaimer}</p>
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Footer navigation">
            {navRoutes.map((route) => (
              <Link key={route.href} href={route.href} className="text-brand-50 hover:text-white">
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-8 text-xs text-brand-100">
          © {new Date().getFullYear()} {appName}. Product guidance platform prototype.
        </p>
      </Container>
    </footer>
  );
}
