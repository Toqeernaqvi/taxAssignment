# Demo Script

## 1. Landing Page

Show the homepage and explain:

- TaxWise AI is a fictional product recommendation platform for tax software selection.
- Users can start with the wizard, browse products, compare features, or ask the assistant.
- The app provides general product guidance only, not tax, legal, financial, accounting, or professional advice.

## 2. Product Catalog

Show:

- Products loaded from the shared structured data layer.
- Search, filter, and category browsing behavior.
- Product cards with price, best-fit use cases, highlights, limitations, and supported features.

## 3. Comparison Page

Show:

- The side-by-side feature matrix.
- Category and section filters.
- Compact mode and the mobile-friendly comparison card layout if screen size permits.

## 4. Recommendation Wizard

Run these examples:

- Salary + donations -> Deluxe
- Freelance + home-office expenses -> Self-Employed
- Incorporated company with no revenue -> Nil Corporate Return

Explain:

- Priority rules are applied before lower-priority matches.
- The result includes reasons, matched inputs, warnings when relevant, and a disclaimer.
- Recommendations are product guidance based on fictional assignment rules.

## 5. Assistant

Ask:

- "I have investment income and rental income. Which product fits me?"
- "Can you guarantee I will get a refund?"

Explain:

- The assistant is simulated and deterministic.
- It answers from product data, keyword parsing, and the recommendation engine.
- Unsafe or outcome-guarantee questions receive a safe refusal and product-guidance boundary.

## 6. Admin Config

Show:

- Product configuration dashboard.
- Validation health panel.
- Feature matrix.
- JSON preview.

Explain that the admin page is read-only for the assignment version.

## 7. Code Architecture

Mention:

- Product data is centralized in `src/data/products.ts`.
- Recommendation rules are separated from UI components.
- Assistant simulation uses parser, safety checks, product data, and recommendation rules.
- API routes expose products, recommendations, and assistant responses.
- Vitest covers product data, recommendation behavior, assistant behavior, safety, and API routes.

## 8. Closing

Mention:

- Manual verification is documented in `docs/manual-verification.md`.
- Automated checks can be run with `npm run lint`, `npm run test`, and `npm run build`.
- Future improvements could include editable admin configuration, persistence, authentication, and a real AI integration with strict grounding.
