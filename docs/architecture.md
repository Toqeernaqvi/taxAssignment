# TaxWise AI Architecture Presentation

This document is a guided walkthrough of the whole project for a developer who is new to the codebase. Read it like a technical presentation: first the product idea, then the system shape, then the major flows and the files you should open when changing behavior.

## 1. What This App Is

TaxWise AI is a fictional tax software recommendation app. It helps a user:

- Browse tax software products.
- Search and filter the product catalog.
- Compare products feature-by-feature.
- Answer a guided wizard and receive a rule-based recommendation.
- Ask a simulated AI assistant product-selection questions.
- View product configuration and validation status in a protected admin area.

The key architectural idea is simple: **all product behavior is driven by one local product configuration**, and every feature reads from that same source.

```txt
src/data/products.ts
        |
        |--> Product catalog
        |--> Compare table
        |--> Recommendation wizard
        |--> Assistant answers
        |--> Admin dashboard
        |--> API routes
        |--> Tests
```

There is no database and no real LLM integration. The assistant is deterministic and rule-based, but its API shape is designed like an assistant service so it could later be replaced or expanded.

## 2. Technology Stack

- **Next.js App Router** for pages, layouts, metadata, API routes, sitemap, robots, loading, and error UI.
- **React 19** for interactive client components.
- **TypeScript** for product, recommendation, assistant, and validation contracts.
- **Tailwind CSS** for styling.
- **Vitest** for unit/API behavior tests.
- **ESLint** for code quality.

Important project scripts:

```bash
npm run dev
npm run lint
npm run test
npm run build
```

## 3. Top-Level Folder Tour

```txt
src/app
```

Next.js route entry points. Pages live here, along with API handlers.

```txt
src/components
```

React UI components grouped by feature area: landing, products, compare, recommendation, assistant, admin, layout, and shared UI.

```txt
src/data
```

Static product configuration. This is the closest thing the app has to a database.

```txt
src/lib
```

Business logic and shared helpers: recommendation rules, assistant parsing, product filtering, admin validation, constants, route config, and utility functions.

```txt
src/types
```

Shared TypeScript contracts for products, recommendations, assistant responses, and general exports.

```txt
src/__tests__
```

Vitest tests for product data, filters, recommendation logic, assistant behavior, safety handling, and API routes.

```txt
docs
```

Project documentation, manual verification notes, deployment notes, demo script, screenshots guidance, and this architecture guide.

## 4. Routing Map

Public pages:

| Route | Entry File | Purpose |
|---|---|---|
| `/` | `src/app/page.tsx` | Landing page with product and workflow previews |
| `/products` | `src/app/products/page.tsx` | Searchable/filterable product catalog |
| `/compare` | `src/app/compare/page.tsx` | Product comparison table |
| `/recommend` | `src/app/recommend/page.tsx` | Guided recommendation wizard |
| `/assistant` | `src/app/assistant/page.tsx` | Product guidance chat |

Admin pages:

| Route | Entry File | Purpose |
|---|---|---|
| `/admin` | `src/app/admin/page.tsx` | Admin login page |
| `/admin/products` | `src/app/admin/products/page.tsx` | Protected read-only product config dashboard |

API routes:

| Route | Entry File | Purpose |
|---|---|---|
| `GET /api/products` | `src/app/api/products/route.ts` | Returns local product config |
| `POST /api/recommend` | `src/app/api/recommend/route.ts` | Validates wizard answers and returns recommendation |
| `POST /api/assistant` | `src/app/api/assistant/route.ts` | Answers assistant questions |
| `POST /api/admin/login` | `src/app/api/admin/login/route.ts` | Sets admin auth cookie |
| `POST /api/admin/logout` | `src/app/api/admin/logout/route.ts` | Clears admin auth cookie |

## 5. The Data Model

The central product type is in `src/types/product.ts`.

Each product has:

- `id`: stable identifier like `free`, `deluxe`, or `business-corporate`.
- `slug`: URL-friendly product slug.
- `category`: `personal`, `expert`, or `corporate`.
- `price` and `currency`.
- Descriptions, best-fit text, highlights, and limitations.
- `supports`: a complete map of product feature keys to booleans.

The important design choice is the `supports` map. Every product gets every known feature key, with `true` or `false` values. This makes comparison tables, filtering, assistant feature checks, and admin validation predictable.

Feature keys and labels are managed through:

```txt
src/types/product.ts
src/lib/productFeatures.ts
```

Product records are defined in:

```txt
src/data/products.ts
```

That file builds support maps from arrays of enabled features. For example, the Free product enables simple personal filing features, Deluxe adds common deductions, Premier adds investment/rental/foreign income, Self-Employed adds freelance and business expense support, expert products add expert help/full-service capabilities, and corporate products handle incorporated company filing.

## 6. Product Catalog Flow

The product page renders a catalog UI from the local `products` array.

Main files:

```txt
src/app/products/page.tsx
src/components/products/ProductCatalog.tsx
src/components/products/ProductFilters.tsx
src/components/products/ProductSearch.tsx
src/components/products/ProductCard.tsx
src/lib/productFilters.ts
```

How it works:

1. The page loads configured products.
2. `ProductCatalog` owns the filter state.
3. `filterProducts` applies search, category filter, feature filter, and sort order.
4. `ProductCard` displays each matching product.

Search checks product name, category, descriptions, best-fit text, highlights, limitations, and readable supported feature labels. This means product content and feature labels both affect discoverability.

## 7. Comparison Flow

The compare page is a structured view over the same product data.

Main files:

```txt
src/app/compare/page.tsx
src/components/compare/ComparisonTable.tsx
src/components/compare/ComparisonFeatureGroup.tsx
src/components/compare/ComparisonControls.tsx
src/components/compare/ComparisonMobileCards.tsx
src/lib/comparisonConfig.ts
```

How it works:

1. Products are grouped into comparison columns.
2. Feature rows come from configured comparison groups.
3. Each cell reads `product.supports[featureKey]`.
4. Desktop uses a table-like layout, while mobile uses cards.

Because the table reads directly from product support maps, adding a feature usually means updating the feature list, product support data, and comparison config.

## 8. Recommendation Wizard Flow

The wizard is a client-side React experience that submits answers to a server API.

Main UI files:

```txt
src/app/recommend/page.tsx
src/components/recommendation/RecommendationWizard.tsx
src/components/recommendation/WizardStepCard.tsx
src/components/recommendation/WizardProgress.tsx
src/components/recommendation/OptionCard.tsx
src/components/recommendation/AnswerSummary.tsx
src/components/recommendation/RecommendationResultCard.tsx
src/lib/wizardOptions.ts
```

Main business logic files:

```txt
src/types/recommendation.ts
src/lib/recommendationValidation.ts
src/lib/recommendationRules.ts
src/lib/recommendationEngine.ts
src/app/api/recommend/route.ts
```

Request flow:

```txt
User chooses wizard options
        |
RecommendationWizard validates the current step
        |
POST /api/recommend
        |
route.ts parses JSON and validates the full payload
        |
getRecommendation()
        |
recommendationRules priority logic selects product
        |
API returns structured RecommendationResult
        |
RecommendationResultCard renders the result
```

The wizard answer type is `RecommendationAnswers`:

- `filingType`: personal, self-employed, or incorporated company.
- `incomeSources`: salary, student, investment, capital gains, rental, freelance, gig work, business revenue, foreign income.
- `deductionsOrExpenses`: medical, donations, employment expenses, home office, vehicle, business expenses, or no special deductions.
- `helpPreference`: file myself, expert help, or expert files for me.
- `companyRevenue`: used only for incorporated company filing.

The recommendation result includes:

- Recommended product ID/name.
- Price/currency.
- Confidence.
- Reasons.
- Matched inputs.
- Optional upgrade guidance.
- Warnings.
- Disclaimer.

## 9. Recommendation Rule Priority

Recommendation priority is intentionally explicit. Higher-priority cases return before lower-priority cases.

```txt
1. Incorporated company
2. Expert Full Service
3. Expert Assist
4. Self-Employed
5. Premier
6. Deluxe
7. Free
```

This means:

- Corporate filing beats personal filing signals.
- Full-service expert filing beats self-serve complexity.
- Expert help beats personal product tiers.
- Self-employment beats investment/deduction tiers.
- Premier beats Deluxe when investment, rental, capital gains, or foreign income is present.
- Deluxe beats Free when common deductions are present.
- Free is the fallback for simple personal filing.

The engine also produces warnings when answers contain mixed signals, such as corporate and personal indicators together. Confidence is lowered when warnings exist.

## 10. Assistant Flow

The assistant is not a live AI model. It is a deterministic product guidance engine with an assistant-like interface.

Main UI files:

```txt
src/app/assistant/page.tsx
src/components/assistant/AssistantChat.tsx
src/components/assistant/AssistantInput.tsx
src/components/assistant/AssistantMessage.tsx
src/components/assistant/AssistantResultCard.tsx
src/components/assistant/AssistantExampleQuestions.tsx
src/components/assistant/AssistantSafetyNotice.tsx
```

Main logic files:

```txt
src/types/assistant.ts
src/lib/assistantEngine.ts
src/lib/assistantKeywordParser.ts
src/lib/assistantSafety.ts
src/lib/assistantResponses.ts
src/app/api/assistant/route.ts
```

Request flow:

```txt
User asks a question
        |
AssistantChat sends POST /api/assistant
        |
route.ts validates { question }
        |
answerAssistantQuestion()
        |
Safety check runs first
        |
Keyword parser extracts products, features, filing signals, and intent clues
        |
Assistant engine chooses an intent
        |
Engine answers from product data or calls getRecommendation()
        |
AssistantChat renders answer, confidence, reasons, warnings, and disclaimer
```

Assistant intents:

| Intent | Meaning |
|---|---|
| `recommendation` | The question contains enough filing signals to recommend a product |
| `productComparison` | The question compares two mentioned products |
| `featureSupport` | The question asks whether a product supports a feature |
| `productExplanation` | The question asks what one product is or who it is best for |
| `safety` | The question asks for disallowed tax/legal/financial/professional guidance |
| `unknown` | The question does not contain enough recognizable product-selection signals |

Safety is checked before parsing business intent. The assistant refuses or redirects questions about refund guarantees, eligibility determinations, legal conclusions, tax authority outcomes, exact tax calculations, tax evasion, or professional advice.

## 11. Admin Flow

The admin area is read-only. It lets someone inspect the configured products and validation status.

Main files:

```txt
src/app/admin/page.tsx
src/app/admin/products/page.tsx
src/components/admin/AdminLoginForm.tsx
src/components/admin/AdminProductsDashboard.tsx
src/components/admin/AdminConfigHealthPanel.tsx
src/components/admin/AdminConfigNotice.tsx
src/components/admin/AdminStatsCards.tsx
src/components/admin/AdminProductConfigCard.tsx
src/components/admin/AdminProductConfigTable.tsx
src/components/admin/AdminFeatureMatrix.tsx
src/components/admin/AdminProductJsonPreview.tsx
src/components/admin/AdminLogoutButton.tsx
src/lib/adminAuth.ts
src/lib/adminProductValidation.ts
src/proxy.ts
```

Authentication is intentionally simple for the assignment:

- Credentials live in `src/lib/adminAuth.ts`.
- Login sets a cookie named `taxwise_admin_auth`.
- `src/proxy.ts` protects `/admin/products`.
- Logout clears the cookie.

Admin dashboard responsibilities:

- Show high-level stats.
- Validate product config.
- Show warnings/errors from `validateProductConfig`.
- Show product cards and table views.
- Show a feature matrix.
- Show JSON preview of product configuration.

The admin area does not edit data. It is a diagnostic/configuration review surface.

## 12. Product Config Validation

`src/lib/adminProductValidation.ts` checks the product array for structural and rule issues.

It validates:

- Required fields.
- Unique product IDs.
- Unique slugs.
- CAD currency.
- Non-negative numeric price.
- Complete feature support maps.
- Unknown feature keys.
- Business rules such as personal products not supporting corporate filing.

This validation is useful because so much of the app trusts the product configuration. If the data is wrong, every page can show wrong information.

## 13. Layout and Shared UI

Shared layout files:

```txt
src/app/layout.tsx
src/components/layout/AppShell.tsx
src/components/layout/Header.tsx
src/components/layout/Footer.tsx
src/app/globals.css
```

Shared UI components:

```txt
src/components/ui/Button.tsx
src/components/ui/Card.tsx
src/components/ui/Container.tsx
src/components/ui/Badge.tsx
src/components/ui/SectionHeader.tsx
```

Most feature components compose these small shared UI pieces. When adding new UI, prefer reusing these components before creating new visual primitives.

## 14. API Design

The API routes are thin wrappers around shared logic.

`GET /api/products`:

- Returns `{ products }`.
- Reads directly from `src/data/products.ts`.

`POST /api/recommend`:

- Parses JSON safely.
- Validates payload shape and business requirements.
- Calls `getRecommendation`.
- Returns a typed recommendation result or errors.

`POST /api/assistant`:

- Parses JSON safely.
- Requires a non-empty string question.
- Calls `answerAssistantQuestion`.
- Returns a typed assistant response or an error.

This is a good separation: pages and API routes do I/O, while `src/lib` owns business decisions.

## 15. Testing Strategy

Tests live in `src/__tests__`.

Current coverage areas:

- API route behavior.
- Product data expectations.
- Product filtering.
- Recommendation validation.
- Recommendation engine rules.
- Assistant engine behavior.
- Assistant safety behavior.
- Assistant keyword parsing.

Useful test files:

```txt
src/__tests__/apiRoutes.test.ts
src/__tests__/productData.test.ts
src/__tests__/productFilters.test.ts
src/__tests__/recommendationValidation.test.ts
src/__tests__/recommendationEngine.test.ts
src/__tests__/assistantEngine.test.ts
src/__tests__/assistantSafety.test.ts
src/__tests__/assistantKeywordParser.test.ts
```

When changing business rules, update or add tests around the exact scenario. When changing UI only, tests may not be necessary unless the change affects shared logic or API contracts.

## 16. How To Change Common Things

### Add a New Product

Update:

```txt
src/types/product.ts
src/data/products.ts
src/lib/recommendationRules.ts
src/lib/recommendationEngine.ts
src/lib/comparisonConfig.ts
src/lib/assistantKeywordParser.ts
src/__tests__
```

Think through whether the product appears in recommendations, comparisons, assistant product detection, and admin validation.

### Add a New Feature

Update:

```txt
src/types/product.ts
src/lib/productFeatures.ts
src/data/products.ts
src/lib/comparisonConfig.ts
src/lib/assistantKeywordParser.ts
src/lib/productFilters.ts if search/filter behavior needs to change
src/__tests__
```

Every product support map should include the new feature key.

### Change Recommendation Rules

Update:

```txt
src/lib/recommendationRules.ts
src/lib/recommendationEngine.ts
src/lib/recommendationValidation.ts if input requirements change
src/lib/wizardOptions.ts if the wizard choices change
src/__tests__/recommendationEngine.test.ts
src/__tests__/recommendationValidation.test.ts
```

Be careful with priority. A rule moved higher can override many downstream cases.

### Change Assistant Behavior

Update:

```txt
src/lib/assistantSafety.ts
src/lib/assistantKeywordParser.ts
src/lib/assistantEngine.ts
src/lib/assistantResponses.ts
src/types/assistant.ts if the response shape changes
src/__tests__/assistant*.test.ts
```

Safety should stay first in the assistant flow.

### Change Admin Protection

Update:

```txt
src/lib/adminAuth.ts
src/proxy.ts
src/app/api/admin/login/route.ts
src/app/api/admin/logout/route.ts
src/app/admin/page.tsx
```

Current auth is assignment-grade cookie auth, not production authentication.

## 17. Important Architectural Boundaries

- Product data belongs in `src/data/products.ts`.
- Product and response shapes belong in `src/types`.
- Business decisions belong in `src/lib`.
- Route handlers should stay thin.
- Client components should own UI state, not business rule definitions.
- Admin views should inspect config, not mutate it.
- Assistant answers must stay grounded in product data and shared recommendation rules.

## 18. Known Limitations

- No database.
- No persistent user accounts.
- Admin credentials are hardcoded.
- Admin dashboard is read-only.
- Assistant is simulated and deterministic.
- Product data is fictional and local.
- Recommendation rules are assignment rules, not real tax advice.
- No real tax, legal, accounting, financial, or professional guidance is provided.

## 19. Developer Mental Model

If you are new to this codebase, keep this model in your head:

```txt
Products define capabilities.
Rules interpret user signals.
Pages collect and display data.
API routes validate and call shared logic.
Admin validates the same config everyone else uses.
Assistant is a conversational wrapper around product data, parser rules, safety rules, and the recommendation engine.
```

Most changes should start by asking: **is this data, a rule, a UI state, or an API contract?** Once you know that, the folder structure points you to the right place.

## 20. Suggested First Files To Read

For product data:

```txt
src/types/product.ts
src/lib/productFeatures.ts
src/data/products.ts
```

For recommendations:

```txt
src/types/recommendation.ts
src/lib/recommendationRules.ts
src/lib/recommendationValidation.ts
src/lib/recommendationEngine.ts
src/components/recommendation/RecommendationWizard.tsx
src/app/api/recommend/route.ts
```

For assistant behavior:

```txt
src/types/assistant.ts
src/lib/assistantSafety.ts
src/lib/assistantKeywordParser.ts
src/lib/assistantEngine.ts
src/app/api/assistant/route.ts
src/components/assistant/AssistantChat.tsx
```

For admin:

```txt
src/lib/adminAuth.ts
src/proxy.ts
src/lib/adminProductValidation.ts
src/components/admin/AdminProductsDashboard.tsx
src/app/admin/products/page.tsx
```

For confidence before changing anything:

```bash
npm run lint
npm run test
npm run build
```
