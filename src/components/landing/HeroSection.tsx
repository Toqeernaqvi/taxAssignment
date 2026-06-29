import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const selectedInputs = ["Freelance income", "Home-office expenses", "File myself"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b-2 border-brand-900 bg-paper-50">
      <div aria-hidden="true" className="absolute right-0 top-0 hidden h-28 w-28 border-b-2 border-l-2 border-brand-900 bg-accent-500 lg:block" />
      <div aria-hidden="true" className="absolute bottom-10 left-6 hidden h-16 w-16 border-2 border-brand-900 bg-brand-100 lg:block" />
      <Container className="relative grid gap-12 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-24">
        <div>
          <Badge tone="amber">AI-assisted product guidance</Badge>
          <h1 className="mt-5 max-w-4xl text-4xl font-black tracking-tight text-brand-900 sm:text-6xl">
            Find the right tax software product without guessing.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Answer a guided questionnaire, compare product features, and get a recommendation based on clear product
            rules - not tax advice.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/recommend" size="lg">
              Find My Product
            </Button>
            <Button href="/compare" variant="secondary" size="lg">
              Compare Products
            </Button>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-6 text-slate-500">
            General product guidance only. Not tax, legal, financial, accounting, or professional advice.
          </p>
        </div>

        <div className="rounded-lg border-2 border-brand-900 bg-white p-3 shadow-crisp">
          <div className="rounded-md border border-slate-200 bg-white p-6">
            <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">Recommendation Preview</p>
                <p className="mt-2 text-xl font-bold text-slate-950">Matched to your answers</p>
              </div>
              <Badge tone="slate">Rule-based</Badge>
            </div>

            <div className="mt-6 grid gap-3">
              {selectedInputs.map((input) => (
                <div key={input} className="flex items-center gap-3 rounded-md border border-brand-100 bg-brand-50 p-3">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-accent-500" />
                  <span className="text-sm font-medium text-slate-700">{input}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border-2 border-brand-900 bg-brand-50 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-brand-800">Example result</p>
                  <p className="mt-1 text-2xl font-bold text-slate-950">Self-Employed</p>
                </div>
                <p className="rounded-md border border-brand-900 bg-white px-3 py-1 text-sm font-semibold text-brand-900">
                  CAD $70
                </p>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-700">
                Supports freelance income and business-related expenses.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
