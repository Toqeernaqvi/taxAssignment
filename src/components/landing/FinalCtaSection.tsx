import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCtaSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="rounded-lg border border-brand-800 bg-brand-900 p-8 text-white shadow-soft sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight">Ready to find the best-fit product?</h2>
              <p className="mt-4 text-base leading-7 text-brand-100">
                Use the guided wizard to get a recommendation with reasons, matched answers, and a clear
                product-guidance disclaimer.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button href="/recommend" variant="secondary" size="lg">
                Start Recommendation
              </Button>
              <Button
                href="/compare"
                size="lg"
                className="border border-white/20 bg-white/10 text-white hover:bg-white/15 focus-visible:ring-white"
              >
                Compare Products
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
