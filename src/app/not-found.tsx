import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
          We could not find the page you were looking for.
        </h1>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Use one of the links below to return to a working TaxWise AI page.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">Home</Button>
          <Button href="/products" variant="secondary">
            Products
          </Button>
          <Button href="/recommend" variant="secondary">
            Recommendation Wizard
          </Button>
        </div>
      </div>
    </Container>
  );
}
