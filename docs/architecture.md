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

The assistant is deliberately implemented as a deterministic engine rather than a generative model. That is an important product and engineering decision. The app is about product guidance, not free-form tax advice, so answers must be explainable, repeatable, testable, and grounded in the same product configuration used by the catalog, comparison table, recommendation wizard, and admin dashboard.

At runtime, the chat UI only manages conversation state. `AssistantChat` stores local messages, sends the user's trimmed question to `POST /api/assistant`, shows a loading state, and renders the structured response through `AssistantMessage` and `AssistantResultCard`. It does not decide which product is right. That keeps the browser component thin and prevents business rules from drifting into UI code.

The API route is also thin. `src/app/api/assistant/route.ts` safely parses JSON, verifies that the payload has a string `question`, rejects empty questions, and delegates to `answerAssistantQuestion`. This route owns HTTP concerns only: request parsing, response serialization, and error status codes.

The main decision pipeline lives in `src/lib/assistantEngine.ts`:

```txt
answerAssistantQuestion(question)
        |
checkAssistantSafety(question)
        |
parseAssistantQuestion(question)
        |
getIntent(parsedQuestion)
        |
answerRecommendation / answerProductComparison / answerFeatureSupport / answerProductExplanation
        |
return AssistantResponse
```

The returned `AssistantResponse` contract is intentionally richer than plain text:

- `answer`: the user-facing message.
- `intent`: the category of question the engine handled.
- `recommendedProductId` and `recommendedProductName`: optional product pointers for recommendation or suggestion answers.
- `confidence`: low, medium, or high.
- `reasons`: explainable decision reasons.
- `matchedSignals`: normalized signals detected in the question.
- `warnings`: assumptions, safety notes, unsupported features, or missing context.
- `disclaimer`: the product-guidance disclaimer shown with assistant output.

That structure makes the assistant easier to debug and safer to evolve. The UI can show the final answer, but tests and future observability can inspect exactly why the engine answered the way it did.

Assistant intents:

| Intent | Meaning |
|---|---|
| `recommendation` | The question contains enough filing signals to recommend a product |
| `productComparison` | The question compares two mentioned products |
| `featureSupport` | The question asks whether a product supports a feature |
| `productExplanation` | The question asks what one product is or who it is best for |
| `safety` | The question asks for disallowed tax/legal/financial/professional guidance |
| `unknown` | The question does not contain enough recognizable product-selection signals |

### Assistant Signal Extraction

`src/lib/assistantKeywordParser.ts` converts a natural-language question into normalized business signals. It lowercases the question and applies keyword rules for:

- Filing type: personal, self-employed, incorporated company.
- Income sources: salary, student, investment, capital gains, rental, freelance, gig work, business revenue, foreign income.
- Deductions or expenses: donations, medical expenses, employment expenses, home office, vehicle, business expenses, no special deductions.
- Help preference: file myself, expert help, expert files for me.
- Company revenue: has revenue or no revenue.
- Mentioned products: Free, Deluxe, Premier, Self-Employed, Expert Assist, Expert Full Service, Business Corporate, Nil Corporate Return.
- Mentioned features: derived from `productFeatureLabels` plus extra aliases such as donation, freelance, home office, and revenue.
- Intent clues: comparison words like `compare`, `vs`, `better`, and support words like `does`, `support`, `handle`, `include`.

The parser does not try to understand arbitrary language. It performs controlled extraction into known domain terms. That is why the assistant is predictable: every downstream branch works with typed values instead of raw prose.

### Intent Resolution

`getIntent` chooses the highest-value behavior from the parsed signals:

- If the question asks for comparison and mentions at least two products, the engine returns `productComparison`.
- If the question asks whether a product supports a feature and includes both a product and feature, the engine returns `featureSupport`.
- If one product is mentioned with explanation language such as "what is", "explain", "who is", or "best for", the engine returns `productExplanation`.
- If the question contains filing, income, deduction, help-preference, or company-revenue signals, the engine returns `recommendation`.
- Otherwise, the engine returns `unknown` and asks the user for more product-selection context.

This order matters. For example, "Can Free handle donations?" should be treated as a feature-support question, not as a broad recommendation, because the user asked about a specific product capability.

### Recommendation Answers

For recommendation-style questions, the assistant reuses the same recommendation engine as the wizard. It does not maintain separate product-selection logic.

The assistant builds a `RecommendationAnswers` object from parsed signals:

- If filing type is explicit, it uses it.
- If company revenue is mentioned, it infers incorporated company filing.
- If freelance, gig, business revenue, home office, vehicle, or business expenses are mentioned, it infers self-employed filing.
- Otherwise, it defaults to personal filing.
- If income sources are missing, it fills a reasonable default based on filing type.
- If deductions are missing, it assumes `noSpecialDeductions`.
- If help preference is missing, it assumes `fileMyself`.

Those inferred values are returned as warnings. This is an important transparency feature: the assistant can still help from partial language, but it tells the user when it made assumptions.

Corporate filing gets one special guard. If the question indicates an incorporated company but does not say whether the company had revenue, the assistant does not guess. It asks for that missing context because the product branch depends directly on revenue status:

- Company with revenue: Business Corporate.
- Company with no revenue: Nil Corporate Return.

### Product Comparison Answers

For comparison questions, the assistant resolves both product IDs from the question and reads product records from `src/data/products.ts`. `compareProducts` then summarizes:

- Price for each product.
- Best-fit text for each product.
- Features supported only by the first product.
- Features supported only by the second product.
- Shared supported features.
- A reminder that neither product is universally better.

Because this path reads the same product support maps used by comparison UI, assistant comparisons stay aligned with the product table.

### Feature Support Answers

For feature-support questions, the assistant checks `product.supports[featureKey]`.

If the product supports the feature, the answer is direct and high confidence. If it does not, the assistant may suggest a better product using the feature-to-product mapping in `featureSuggestedProductIds`. For example, donation support points toward Deluxe, investment features point toward Premier, freelance and business expense features point toward Self-Employed, and corporate features point toward corporate products.

This path is intentionally narrow. It answers "does this configured product support this configured feature?" It does not answer "am I legally allowed to claim this deduction?"

### Product Explanation Answers

For product explanation questions, `summarizeProduct` reads a single product and returns a concise summary of:

- Product category.
- Price.
- Best-fit use cases.
- Key supported areas.
- Top limitations.

This is used for questions like "What is Premier?" or "Who is Self-Employed best for?"

### Safety Model

Safety is checked before parsing business intent. `src/lib/assistantSafety.ts` blocks questions that ask for:

- Refund guarantees.
- Tax eligibility determinations.
- Legal conclusions.
- Tax authority outcomes.
- Exact tax, refund, or balance owing calculations.
- Illegal tax avoidance or tax evasion.
- Financial, accounting, professional tax, or filing strategy advice.

When a safety rule matches, the assistant returns a `safety` intent with a refusal or redirection message and the standard disclaimer. Some responses are contextual. For example, if a user asks whether they qualify for donations, the assistant refuses the eligibility determination but can still say which configured products support donation features.

This keeps the boundary clear: the assistant can explain product capabilities and product-selection rules, but it cannot provide tax, legal, financial, accounting, or professional advice.

### Unknown and Failure Behavior

If the parser cannot detect enough product-selection signals, the assistant returns an `unknown` response with low confidence. The answer tells the user what kind of context to provide: filing type, income source, deduction, help preference, product, or feature.

If the API receives invalid JSON, missing `question`, or an empty question, it returns a `400`. If the engine throws unexpectedly, the API returns a `500` with a generic error. The client displays a friendly failure message and keeps the chat usable.

### Why This Design Is Useful

This assistant design has several engineering advantages:

- Deterministic output: the same question produces the same answer unless configuration changes.
- Shared source of truth: product data, feature labels, and recommendation rules are reused.
- Testability: parser behavior, safety rules, recommendation behavior, and API responses can be covered with unit tests.
- Explainability: responses include reasons, matched signals, warnings, and confidence.
- Safety by construction: unsafe categories are filtered before recommendation logic runs.
- Future LLM readiness: the API and response shape look like an assistant service, so a future LLM layer could be added while keeping the deterministic engine as grounding, retrieval, or validation.

### How To Extend The Assistant

When adding a new assistant capability, update the narrowest layer possible:

- New product name or alias: update `productRules` in `assistantKeywordParser.ts`.
- New feature wording: update `productFeatureLabels` or `featureKeywordRules`.
- New safety boundary: add a rule in `assistantSafety.ts` and tests.
- New product recommendation behavior: update the recommendation engine first, then reuse it from the assistant.
- New answer style for an existing intent: update `assistantResponses.ts`.
- New intent: extend `AssistantIntent`, add parser signals if needed, add intent selection in `assistantEngine.ts`, add an answer function, and cover it with tests.

The main rule is to avoid putting assistant business logic in React components. UI should display structured assistant responses; `src/lib` should make product and safety decisions.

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
