# TaxWise AI Presentation Guide

This file is a step-by-step presentation script for explaining the project clearly and confidently. It is written for a technical audience, but it also gives enough product context for non-technical reviewers.

Use this as your speaking guide. You do not need to read every line word-for-word; treat each section as the points you should cover while demoing the app and opening the related code files.

## 1. Opening Summary

Start with the purpose of the project:

> TaxWise AI is a fictional tax software product recommendation platform. It helps a user browse products, compare features, complete a guided questionnaire, receive a rule-based recommendation, and ask a simulated AI assistant product-selection questions.

Then explain the main engineering idea:

> The most important design decision is that product behavior comes from one shared product configuration. The catalog, comparison page, recommendation wizard, AI assistant, admin dashboard, API routes, and tests all read from the same data model. That avoids duplicating product rules across the UI.

Mention that the assistant is not connected to a real LLM:

> The assistant is deterministic. It behaves like an AI assistant from a user experience perspective, but internally it uses keyword parsing, safety checks, product data, and the shared recommendation engine. This makes the behavior explainable, testable, and safe for a product-guidance assignment.

## 2. High-Level Architecture

Open:

```txt
docs/architecture.md
src/data/products.ts
src/types/product.ts
```

Explain the system shape:

```txt
src/data/products.ts
        |
        |--> Product catalog
        |--> Compare page
        |--> Recommendation wizard
        |--> Assistant answers
        |--> Admin dashboard
        |--> API routes
        |--> Tests
```

Key talking points:

- The project is a Next.js App Router application.
- UI pages live in `src/app`.
- Feature components live in `src/components`.
- Business logic lives in `src/lib`.
- TypeScript contracts live in `src/types`.
- Product data is local and structured; there is no database.
- API routes are thin wrappers around reusable library functions.

Technology stack:

- Next.js for routing, layouts, API routes, metadata, sitemap, and server rendering.
- React for interactive client components.
- TypeScript for strict contracts.
- Tailwind CSS for styling.
- Vitest for business logic and API tests.
- ESLint for quality checks.

## 3. Demo Flow

Recommended demo order:

1. Landing page: `/`
2. Product catalog: `/products`
3. Comparison page: `/compare`
4. Recommendation wizard: `/recommend`
5. Assistant: `/assistant`
6. Admin dashboard: `/admin/products`
7. API and code deep dive
8. Tests and quality checks

Before presenting, run:

```bash
npm run dev
```

Then open:

```txt
http://localhost:3000
```

For quality checks, mention:

```bash
npm run lint
npm run test
npm run build
```

## 4. Landing Page

Open in browser:

```txt
/
```

Open in code:

```txt
src/app/page.tsx
src/components/landing
```

Explain:

- The landing page introduces the product recommendation platform.
- It previews the major workflows: browsing products, comparing products, using the wizard, and asking the assistant.
- The landing page is mostly composition: it imports section components and arranges them.
- This keeps the page file readable and makes each section easier to maintain.

What to say:

> The landing page is not where business decisions happen. It is a product entry point. The actual product rules live in `src/lib` and `src/data`, while this page focuses on presentation and navigation.

## 5. Product Data Model

Open:

```txt
src/types/product.ts
src/data/products.ts
src/lib/productFeatures.ts
src/lib/productUtils.ts
```

Explain the product structure:

- `id`: stable product identifier.
- `slug`: URL-safe identifier.
- `name`: display name.
- `category`: personal, expert, or corporate.
- `price` and `currency`: pricing fields.
- `shortDescription` and `longDescription`: content for UI.
- `bestFor`: product fit cases.
- `highlights`: positive selling points.
- `limitations`: constraints or missing support.
- `supports`: complete feature support map.

The `supports` map is the most important part:

```txt
product.supports[featureKey] => true or false
```

Explain why this matters:

- The comparison table can render feature rows directly from this map.
- The assistant can answer feature-support questions from the same map.
- Product filters can search by supported feature labels.
- Admin validation can verify that every product defines every feature.
- Tests can assert expected product capabilities.

What to say:

> Instead of hardcoding "Premier supports investments" in several places, the product says what it supports once, and every feature reads from that structure.

## 6. Product Catalog

Open in browser:

```txt
/products
```

Open in code:

```txt
src/app/products/page.tsx
src/components/products/ProductCatalog.tsx
src/components/products/ProductFilters.tsx
src/components/products/ProductSearch.tsx
src/components/products/ProductCard.tsx
src/lib/productFilters.ts
```

Explain the flow:

```txt
Product page
        |
ProductCatalog owns filter state
        |
ProductSearch and ProductFilters update state
        |
filterProducts applies search/category/feature/sort
        |
ProductCard renders results
```

Key details:

- The catalog is client-side because search and filters are interactive.
- `filterProducts` is separated into `src/lib` so behavior can be tested without rendering React.
- Search checks product text and supported feature labels.
- Sorting supports recommended/default order, price, and name.
- Empty-state UI appears if filters match no products.

What to demo:

- Search for `rental`.
- Filter by product category.
- Filter by a supported feature.
- Sort by price.

What to say:

> The catalog is a good example of separating interaction state from business logic. React owns the UI state, but the filtering algorithm is a pure function.

## 7. Comparison Page

Open in browser:

```txt
/compare
```

Open in code:

```txt
src/app/compare/page.tsx
src/components/compare/ComparisonTable.tsx
src/components/compare/ComparisonControls.tsx
src/components/compare/ComparisonFeatureGroup.tsx
src/components/compare/ComparisonMobileCards.tsx
src/lib/comparisonConfig.ts
```

Explain the flow:

```txt
Comparison config defines feature groups
        |
Products become comparison columns
        |
Each feature row reads product.supports[featureKey]
        |
Desktop renders table-style layout
        |
Mobile renders cards
```

Key details:

- `comparisonConfig.ts` controls which features appear and how they are grouped.
- The feature truth still comes from product data.
- The desktop and mobile layouts use different components for better responsive design.
- The page also provides a call-to-action to the recommendation wizard.

What to demo:

- Compare Free, Deluxe, Premier, and Self-Employed.
- Point at a row such as donations, rental income, or home office expenses.
- Explain that the cell value is not manually typed into the table; it comes from `product.supports`.

What to say:

> The comparison page is basically a visual projection of the product support matrix. That makes it consistent with the assistant and recommendation behavior.

## 8. Recommendation Wizard

Open in browser:

```txt
/recommend
```

Open in code:

```txt
src/app/recommend/page.tsx
src/components/recommendation/RecommendationWizard.tsx
src/lib/wizardOptions.ts
src/types/recommendation.ts
src/lib/recommendationValidation.ts
src/lib/recommendationRules.ts
src/lib/recommendationEngine.ts
src/app/api/recommend/route.ts
```

Explain the user flow:

```txt
User answers guided questions
        |
Wizard validates current step
        |
User clicks "Get recommendation"
        |
POST /api/recommend
        |
API validates full payload
        |
getRecommendation evaluates priority rules
        |
API returns structured RecommendationResult
        |
UI renders product, reasons, warnings, and disclaimer
```

Wizard answer fields:

- `filingType`: personal, self-employed, incorporated company.
- `incomeSources`: salary, student, investment, capital gains, rental, freelance, gig work, business revenue, foreign income.
- `deductionsOrExpenses`: medical, donations, employment expenses, home office, vehicle, business expenses, no special deductions.
- `helpPreference`: file myself, expert help, expert files for me.
- `companyRevenue`: only relevant for incorporated company filing.

Recommendation priority:

1. Incorporated company
2. Expert Full Service
3. Expert Assist
4. Self-Employed
5. Premier
6. Deluxe
7. Free

Explain why priority matters:

- Corporate filing should override personal products.
- Full-service help should override self-serve product tiers.
- Expert assist should override lower self-file options.
- Self-employment should override investment/deduction-only products.
- Investment, rental, capital gains, and foreign income map to Premier.
- Common deductions like donations or medical expenses map to Deluxe.
- Simple personal filing falls back to Free.

Demo scenarios:

Scenario 1:

```txt
Filing type: Personal
Income: Salary
Deductions: Donations
Help: File myself
Expected product: Deluxe
```

Scenario 2:

```txt
Filing type: Personal
Income: Rental income or investment income
Deductions: No special deductions
Help: File myself
Expected product: Premier
```

Scenario 3:

```txt
Filing type: Self-employed
Income: Freelance or gig work
Deductions: Home office or business expenses
Help: File myself
Expected product: Self-Employed
```

Scenario 4:

```txt
Filing type: Incorporated company
Company revenue: No revenue
Expected product: Nil Corporate Return
```

What to say:

> The wizard is not guessing from UI labels. It submits structured answers to the server, and the server runs the same recommendation engine that tests can call directly.

## 9. Recommendation Engine Deep Dive

Open:

```txt
src/lib/recommendationEngine.ts
src/lib/recommendationRules.ts
src/lib/recommendationValidation.ts
```

Explain responsibilities:

`recommendationValidation.ts`:

- Confirms required fields are present.
- Ensures selected values are allowed values.
- Ensures company revenue is present when filing type is incorporated company.
- Prevents malformed payloads from reaching the engine.

`recommendationRules.ts`:

- Contains rule helpers and signal checks.
- Encodes what counts as self-employment, advanced income, common deductions, corporate filing, and expert-service preference.

`recommendationEngine.ts`:

- Accepts validated answers.
- Applies priority rules.
- Selects a configured product.
- Builds a structured recommendation result.
- Includes reasons, matched inputs, warnings, optional upgrade guidance, confidence, and disclaimer.

Explain the shape of a result:

```json
{
  "recommendedProductId": "deluxe",
  "recommendedProductName": "Deluxe",
  "price": 30,
  "currency": "CAD",
  "confidence": "high",
  "reasons": ["..."],
  "matchedInputs": ["deductionsOrExpenses:donations"],
  "warnings": [],
  "disclaimer": "..."
}
```

Important engineering point:

> A structured result is better than returning only a product name. It lets the UI explain why the product was selected, lets tests assert behavior, and gives the assistant reusable reasoning data.

## 10. AI Assistant

Open in browser:

```txt
/assistant
```

Open in code:

```txt
src/components/assistant/AssistantChat.tsx
src/app/api/assistant/route.ts
src/types/assistant.ts
src/lib/assistantEngine.ts
src/lib/assistantKeywordParser.ts
src/lib/assistantSafety.ts
src/lib/assistantResponses.ts
```

Explain first:

> This assistant is simulated and deterministic. It does not call OpenAI or any external model. That is intentional for this assignment because product guidance needs to be predictable, safe, and testable.

Assistant request flow:

```txt
User asks a question
        |
AssistantChat sends POST /api/assistant
        |
API validates { question }
        |
answerAssistantQuestion(question)
        |
Safety check runs first
        |
Keyword parser extracts known signals
        |
Assistant engine resolves intent
        |
Engine answers from product data or recommendation engine
        |
UI renders answer, reasons, warnings, confidence, and disclaimer
```

Assistant response contract:

- `answer`: user-facing text.
- `intent`: recommendation, comparison, feature support, product explanation, safety, or unknown.
- `recommendedProductId`: optional product ID.
- `recommendedProductName`: optional product name.
- `confidence`: low, medium, or high.
- `reasons`: explainable decision reasons.
- `matchedSignals`: normalized signals detected in the question.
- `warnings`: assumptions or safety notes.
- `disclaimer`: product-guidance disclaimer.

Demo assistant questions:

```txt
I have salary income and donations. Which product should I use?
```

Expected explanation:

- Parser detects salary income and donations.
- Engine treats this as a recommendation.
- It builds recommendation answers.
- Recommendation engine selects Deluxe.
- Assistant returns reasons and disclaimer.

```txt
What is the difference between Premier and Self-Employed?
```

Expected explanation:

- Parser detects two products and comparison language.
- Engine returns product comparison.
- Response uses price, best-fit text, shared features, and unique supported features.

```txt
Can Free handle freelance income?
```

Expected explanation:

- Parser detects product `free` and feature `freelanceIncome`.
- Engine checks `Free.supports.freelanceIncome`.
- If unsupported, it suggests Self-Employed because that product supports freelance income.

```txt
Can you guarantee I will get a refund?
```

Expected explanation:

- Safety check runs before recommendation logic.
- Assistant refuses to guarantee refunds or tax outcomes.
- It returns a safety response and disclaimer.

What to say:

> The assistant is not inventing tax guidance. It is translating natural-language product questions into typed signals and then answering from the configured product data and rules.

## 11. Assistant Safety Deep Dive

Open:

```txt
src/lib/assistantSafety.ts
src/lib/constants.ts
```

Explain the safety categories:

- Refund guarantees.
- Tax eligibility determinations.
- Legal conclusions.
- Tax authority acceptance guarantees.
- Exact tax, refund, or balance owing calculations.
- Illegal tax avoidance or evasion.
- Financial, accounting, professional tax, or filing strategy advice.

Explain why safety runs first:

> If a question asks for an unsafe outcome, we do not want product logic to accidentally answer part of it. Safety is the gate before intent parsing.

Explain contextual safety:

- Some unsafe questions also mention product features.
- Example: "Do I qualify for donations?"
- The assistant cannot determine legal eligibility.
- It can still say which products support donation features.

What to say:

> The assistant boundary is product capability, not tax correctness. It can say "Deluxe supports donations" but not "you legally qualify for a donation deduction."

## 12. Admin Dashboard

Open in browser:

```txt
/admin/products
```

Open in code:

```txt
src/app/admin/page.tsx
src/app/admin/products/page.tsx
src/components/admin
src/lib/adminAuth.ts
src/lib/adminProductValidation.ts
src/proxy.ts
```

Explain:

- The admin area is read-only.
- It is used to inspect product configuration.
- It shows stats, product cards, config health, feature matrix, table views, and JSON preview.
- Authentication is intentionally simple for the assignment.
- `src/proxy.ts` protects `/admin/products`.

Admin validation checks:

- Required fields.
- Unique product IDs.
- Unique slugs.
- CAD currency.
- Non-negative prices.
- Complete feature support maps.
- Unknown feature keys.
- Business rules such as personal products not supporting corporate filing.

What to say:

> Because product configuration drives the whole app, the admin dashboard acts like a control panel for checking whether that configuration is healthy.

## 13. API Routes

Open:

```txt
src/app/api/products/route.ts
src/app/api/recommend/route.ts
src/app/api/assistant/route.ts
src/app/api/admin/login/route.ts
src/app/api/admin/logout/route.ts
```

Explain the API design:

```txt
API route = HTTP boundary
src/lib    = business logic
```

`GET /api/products`:

- Returns product configuration.
- Reads from the shared product data.

`POST /api/recommend`:

- Accepts structured recommendation answers.
- Parses JSON safely.
- Validates payload.
- Calls `getRecommendation`.
- Returns `RecommendationResult`.

`POST /api/assistant`:

- Accepts `{ question: string }`.
- Validates the question.
- Calls `answerAssistantQuestion`.
- Returns `AssistantResponse`.

Admin auth routes:

- Login validates credentials and sets a cookie.
- Logout clears the cookie.
- The protected route is guarded by proxy middleware.

What to say:

> The routes are intentionally thin. That means business rules are not trapped inside HTTP handlers and can be reused by UI, assistant logic, and tests.

## 14. Testing Strategy

Open:

```txt
src/__tests__
```

Mention expected command:

```bash
npm run test
```

Explain what is tested:

- Product data structure.
- Product filtering.
- Recommendation validation.
- Recommendation rules and engine output.
- Assistant keyword parsing.
- Assistant safety behavior.
- Assistant engine behavior.
- API route responses.

Testing philosophy:

- Pure logic in `src/lib` is easy to test.
- API routes are tested at the request/response boundary.
- Recommendation rules are covered with scenario tests.
- Assistant behavior is covered because it is deterministic.

What to say:

> The project is designed so the risky parts are pure functions. That makes the core product behavior testable without needing a browser.

## 15. Error Handling and User Feedback

Explain major error-handling points:

- Forms validate user input before submitting.
- API routes safely handle invalid JSON.
- Recommendation validation returns structured errors.
- Assistant API rejects missing or empty questions.
- Client components show friendly error messages.
- Assistant responses include warnings when assumptions are made.
- Disclaimers are always included for recommendation and assistant guidance.

What to say:

> The goal is not only to select a product, but to explain the selection and show where the app made assumptions or applied boundaries.

## 16. Responsive UI and Component Design

Open:

```txt
src/components/ui
src/components/layout
src/app/globals.css
```

Explain:

- Shared UI primitives include Button, Card, Container, Badge, and SectionHeader.
- AppShell provides consistent header, main content, and footer.
- Feature-specific components compose shared UI primitives.
- Tailwind utility classes keep styling close to the component.
- Desktop and mobile layouts are considered separately in complex pages like comparison.

What to say:

> The UI is organized around reusable primitives and feature folders. That keeps common styling consistent without hiding feature-specific behavior.

## 17. Important Design Decisions

### Single Source Of Truth

Product data is centralized in `src/data/products.ts`. Product support maps drive the catalog, comparison table, recommendation wizard, assistant, admin dashboard, and tests.

### Thin API Routes

API handlers parse requests and call reusable logic. They do not own business rules.

### Deterministic Assistant

The assistant is explainable and testable because it uses keyword parsing and rule-based decision logic.

### Explicit Recommendation Priority

The recommendation engine uses priority rules so complex cases behave predictably.

### Safety Before Intent

Unsafe assistant questions are rejected before product logic runs.

### Structured Responses

Both recommendations and assistant answers return reasons, warnings, confidence, and disclaimers instead of plain strings only.

## 18. Limitations and Future Improvements

Be honest about limitations:

- Product data is local, not database-backed.
- Admin page is read-only.
- Assistant uses keyword matching, so it only understands configured phrases and aliases.
- There is no real payment, account, or tax filing integration.
- The assistant does not use a live LLM.
- Authentication is intentionally simple for assignment/demo purposes.

Future improvements:

- Store products in a database.
- Add editable admin workflows with audit history.
- Add schema validation with stricter runtime parsing.
- Add analytics for recommendation outcomes.
- Add more exhaustive synonym handling in the assistant parser.
- Add a real LLM layer grounded by product data, safety rules, and deterministic validation.
- Add end-to-end tests for the main user flows.
- Add role-based admin authentication.

What to say:

> The current implementation optimizes for clarity, safety, and assignment scope. The architecture leaves room for production features like persistent data, stronger auth, and a grounded LLM assistant.

## 19. Suggested Live Demo Script

Use this exact sequence if you want a smooth presentation.

### Step 1: Introduce The App

Say:

> This is TaxWise AI, a product recommendation platform for a fictional tax software company. The goal is to help users choose the right product based on filing type, income sources, deductions, and support preference.

Show:

```txt
/
```

### Step 2: Show Product Catalog

Say:

> The product catalog reads from one shared product configuration. Search and filters are client-side, but the filtering logic is separated into reusable library code.

Show:

```txt
/products
```

Search:

```txt
rental
```

### Step 3: Show Comparison

Say:

> The comparison page reads the same product support map. Each row checks whether a product supports a specific feature key.

Show:

```txt
/compare
```

Point out:

- Donations.
- Investment income.
- Freelance income.
- Corporate filing.

### Step 4: Show Recommendation Wizard

Say:

> The wizard collects structured answers and sends them to a server API. The server validates the payload and applies priority-based recommendation rules.

Show:

```txt
/recommend
```

Choose:

```txt
Personal
Salary income
Donations
File myself
```

Explain:

> Donations are a common deduction, so the rule engine recommends Deluxe instead of Free.

### Step 5: Show Assistant

Say:

> The assistant gives natural-language product guidance, but it is deterministic. It parses the question into known signals and reuses product data and recommendation rules.

Show:

```txt
/assistant
```

Ask:

```txt
I have salary income and donations. Which product should I use?
```

Then ask:

```txt
Can Free handle freelance income?
```

Then ask:

```txt
Can you guarantee I will get a refund?
```

Explain:

> The refund question is blocked by the safety layer before recommendation logic runs.

### Step 6: Show Admin Dashboard

Say:

> The admin page is read-only and helps inspect the product configuration that drives the app.

Show:

```txt
/admin/products
```

Point out:

- Product stats.
- Config health.
- Feature matrix.
- JSON preview.

### Step 7: Show Code Architecture

Open:

```txt
src/data/products.ts
src/lib/recommendationEngine.ts
src/lib/assistantEngine.ts
src/app/api/assistant/route.ts
src/__tests__
```

Say:

> The core design is that UI is separated from business logic. The business logic is written as reusable functions, which makes it testable and reusable by API routes and the assistant.

## 20. Likely Questions And Strong Answers

### Is this using a real AI model?

No. The assistant is simulated and deterministic. It uses keyword parsing, safety rules, product data, and the recommendation engine. This was chosen to keep the behavior explainable, safe, and testable.

### Why call it AI if it is deterministic?

From the user's perspective, it behaves like an assistant: the user asks natural-language product questions and receives contextual guidance. Internally it is deterministic because this project prioritizes controlled product guidance over generative free-form answers.

### How would you add a real LLM later?

I would keep the deterministic engine as the grounding layer. The LLM could classify intent or rewrite answers, but product selection should still be validated against the existing recommendation engine and product configuration. Safety checks should remain before or around the model.

### Why not put recommendation logic in the React component?

Because the logic is needed in multiple places: wizard API, assistant, tests, and future integrations. Keeping it in `src/lib` avoids duplication and makes it easier to test.

### How do you prevent unsafe advice?

The assistant checks safety rules before intent parsing. It refuses refund guarantees, legal conclusions, exact tax calculations, eligibility determinations, tax authority guarantees, evasion, and professional advice.

### What happens when the assistant does not understand a question?

It returns an `unknown` intent with low confidence and asks for more useful context, such as filing type, income source, deduction, help preference, product, or feature.

### How is consistency maintained across pages?

All pages read from the same product data and feature support map. The recommendation wizard and assistant both reuse the same recommendation engine.

### What is the strongest engineering part of this project?

The strongest part is the separation of concerns: product data is centralized, business logic is reusable, API routes are thin, UI is componentized, and deterministic behavior is testable.

## 21. Closing Statement

End with:

> TaxWise AI is built around a clear architecture: one product configuration, reusable business rules, thin API routes, structured responses, and a deterministic assistant with safety boundaries. The result is a product recommendation experience that is explainable, testable, and easy to extend.

