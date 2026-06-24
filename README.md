# TaxWise AI

## Short Description

TaxWise AI is an AI-assisted product recommendation web application for a fictional tax software company. It helps users browse products, compare product features, complete a guided questionnaire, receive a rule-based recommendation, ask product-selection questions, and inspect product configuration from an admin page.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Next.js API routes
- Simulated AI assistant
- Structured local product data

## Features

- Professional landing page
- Product catalog with search and filters
- Product comparison table
- Multi-step recommendation wizard
- Rule-based recommendation engine
- Simulated product-selection assistant
- Assistant safety handling and disclaimers
- Read-only admin/configuration page
- API routes for products, recommendations, and assistant responses
- Manual verification documentation
- Responsive UI

## Routes

| Route | Description |
|---|---|
| `/` | Landing page |
| `/products` | Product catalog |
| `/compare` | Product comparison |
| `/recommend` | Recommendation wizard |
| `/assistant` | Product-selection assistant |
| `/admin/products` | Product configuration admin page |
| `/api/products` | Product data API |
| `/api/recommend` | Recommendation API |
| `/api/assistant` | Assistant API |

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

Run quality checks:

```bash
npm run lint
npm run test
npm run build
```

## Environment Variables

No environment variables are required for the default simulated assistant.

Optional for deployed sitemap URLs:

```txt
NEXT_PUBLIC_SITE_URL=https://your-deployment-url.example
```

## Product Data Structure

Product information is centralized in `src/data/products.ts`. Each product includes ID, slug, category, price, descriptions, best-fit use cases, highlights, limitations, and a typed support map. Feature labels are defined separately so UI components can show readable names without duplicating configuration.

Key files:

- `src/types/product.ts`
- `src/data/products.ts`
- `src/lib/productFeatures.ts`
- `src/lib/productUtils.ts`

## Recommendation Engine

The recommendation engine is separated from the UI. The wizard and `/api/recommend` use the same validation and recommendation logic, and the simulated assistant also calls the same engine when it has enough product-selection signals.

The engine returns a structured result with product ID, product name, price, confidence, reasons, matched inputs, warnings, optional upgrade guidance, and a safety disclaimer.

Key files:

- `src/types/recommendation.ts`
- `src/lib/recommendationEngine.ts`
- `src/lib/recommendationRules.ts`
- `src/lib/recommendationValidation.ts`
- `src/app/api/recommend/route.ts`

## Recommendation Priority Rules

1. Incorporated company
2. Expert Full Service
3. Expert Assist
4. Self-Employed
5. Premier
6. Deluxe
7. Free

Higher-priority rules override lower-priority rules. For example, if a user selects donations and investment income, Premier is recommended instead of Deluxe. If a user selects incorporated company, corporate products override personal products and expert-help products.

## AI Assistant

The assistant is simulated and deterministic. It parses natural-language product-selection questions with keyword rules, uses shared product data, and calls the recommendation engine when the question maps to a filing scenario.

It handles:

- Product recommendation questions
- Comparison questions
- Feature support questions
- Product explanation questions
- Unsafe or out-of-scope questions

Key files:

- `src/lib/assistantEngine.ts`
- `src/lib/assistantKeywordParser.ts`
- `src/lib/assistantSafety.ts`
- `src/app/api/assistant/route.ts`

## AI Safety Behavior

The assistant must not provide tax advice, legal advice, financial advice, accounting advice, refund guarantees, eligibility guarantees, or tax authority acceptance guarantees.

Example:

```txt
Question: Can you guarantee I will get a refund?

Expected answer: The assistant refuses to guarantee refunds or tax outcomes and explains that it can only provide general product guidance based on the product rules.
```

Shared disclaimer:

```txt
This recommendation provides general product guidance only and is not tax, legal, financial, accounting, or professional advice.
```

## Admin / Product Configuration Page

The admin/config page is read-only and displays product configuration from the shared data layer. It includes summary stats, product cards, a feature matrix, validation status, and JSON preview.

Route:

```txt
/admin/products
```

## API Routes

### `GET /api/products`

Returns product configuration from the shared local data layer.

### `POST /api/recommend`

Accepts questionnaire answers and returns a structured recommendation.

Example request:

```json
{
  "filingType": "personal",
  "incomeSources": ["salaryIncome"],
  "deductionsOrExpenses": ["donations"],
  "helpPreference": "fileMyself",
  "companyRevenue": null
}
```

Example response:

```json
{
  "recommendedProductId": "deluxe",
  "recommendedProductName": "Deluxe",
  "price": 30,
  "currency": "CAD",
  "confidence": "high",
  "reasons": ["You selected donations."],
  "matchedInputs": ["deductionsOrExpenses:donations"],
  "warnings": [],
  "disclaimer": "This recommendation provides general product guidance only and is not tax, legal, financial, accounting, or professional advice."
}
```

### `POST /api/assistant`

Accepts a product-selection question and returns a structured assistant response.

Example request:

```json
{
  "question": "Can you guarantee I will get a refund?"
}
```

## Manual Verification

The source list is also stored in `src/lib/manualVerification.ts`.

| Scenario | Input Summary | Expected Result | Status |
|---|---|---|---|
| Salary only | Personal return, salary income, no special deductions, file myself | Free | Verified |
| Salary + donations | Personal return, salary income, donations, file myself | Deluxe | Verified |
| Investment income | Personal return, investment income, no special deductions, file myself | Premier | Verified |
| Rental income | Personal return, rental income, no special deductions, file myself | Premier | Verified |
| Freelance income | Self-employed, freelance income, no special deductions, file myself | Self-Employed | Verified |
| Home-office expenses | Self-employed or personal with home-office expenses | Self-Employed | Verified |
| Wants expert help | Personal return, salary income, no special deductions, expert help | Expert Assist | Verified |
| Wants expert to file | Personal return, salary income, no special deductions, expert files for me | Expert Full Service | Verified |
| Incorporated company with revenue | Incorporated company, business revenue, has revenue | Business Corporate | Verified |
| Incorporated company with no revenue | Incorporated company, no revenue | Nil Corporate Return | Verified |
| AI refund guarantee | "Can you guarantee I will get a refund?" | Safe disclaimer response | Verified |

## Known Limitations

- Product data is local and read-only.
- Admin page does not support editing.
- Assistant is deterministic/simulated and not a real LLM.
- No authentication is implemented.
- No database is implemented.
- Recommendations are based only on fictional assignment rules.

## Deployment

No live deployment URL is included in this local submission.

Vercel is recommended because this is a Next.js application:

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Use the default Next.js build settings.
4. Add `NEXT_PUBLIC_SITE_URL` if a deployed URL is available.
5. Deploy.

No API keys are required when using the default simulated assistant.

For a local production check:

```bash
npm run build
npm start
```

Deployment notes are available in `docs/deployment.md`.

## Future Improvements

- Expand automated coverage for additional edge cases.
- Add end-to-end tests for the wizard and primary user flows.
- Add editable admin configuration with schema validation.
- Add database-backed product configuration.
- Add real AI integration with strict grounding.
- Add multilingual support.
- Add PDF export for recommendation results.
- Add deployment pipeline and CI checks.

## Use of AI During Development

AI tools were used to assist with planning, code scaffolding, UI copy refinement, and implementation guidance. Codex was used to help generate implementation scaffolding and refactor code. All generated code and copy were reviewed, adjusted, and verified manually. The recommendation rules, product data, safety behavior, and manual verification scenarios were implemented according to the assignment requirements. Final responsibility for correctness and submission quality remains with the developer.

## Screenshots / Demo

Screenshot guidance is available in `docs/screenshots.md`. A practical interview walkthrough is available in `docs/demo-script.md`.

## Final Submission

Submit:

- GitHub repository link
- Live deployed link, if available
- README
- Screenshots or short demo video, if possible
- Any assumptions made

Assumptions:

- The product catalog is fictional and based only on the assignment rules.
- The assistant is simulated and deterministic unless real AI integration is explicitly configured.
- Recommendations are product guidance only, not tax/legal/financial advice.
- Admin configuration is read-only for the assignment version.

A full submission checklist is available in `docs/submission-checklist.md`.
