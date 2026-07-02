# Code Walkthrough For Presentation

This guide explains how the code works file by file. It is written for presenting even if you are not very confident with React, Next.js, or Tailwind CSS yet.

Use this when someone asks: "Can you explain the code?" Open the files in the same order and explain each part slowly.

## 1. Simple Mental Model

Before opening code, explain the project with this simple model:

```txt
Next.js routes decide which page opens.
React components build the page UI.
Tailwind classes style the UI.
TypeScript types describe the data shape.
src/data stores product data.
src/lib stores business logic.
API routes connect the browser to server-side logic.
Tests verify important behavior.
```

The most important separation is:

```txt
src/app        = pages and API endpoints
src/components = reusable UI pieces
src/data       = product records
src/lib        = rules, helpers, and business logic
src/types      = TypeScript contracts
src/__tests__  = tests
```

What to say:

> This project separates UI from business rules. React components display things, while `src/lib` decides recommendation logic, assistant behavior, validation, and filtering.

## 2. React Basics Used In This Project

React is used to build UI from components.

A component is usually a function that returns JSX:

```tsx
export function Card({ children }: CardProps) {
  return <div>{children}</div>;
}
```

JSX looks like HTML, but it is JavaScript/TypeScript:

```tsx
<Card title="Example">
  <p>Hello</p>
</Card>
```

Important React ideas in this project:

- Components are reusable UI blocks.
- Props are values passed into components.
- State is data that changes on the client, such as search text or wizard answers.
- Event handlers run when the user clicks, types, or submits.
- Client components use `"use client"` at the top.

Example:

```tsx
"use client";

const [inputValue, setInputValue] = useState("");
```

What to say:

> Whenever a component needs user interaction, like search, chat input, or wizard steps, it becomes a client component and uses React state.

## 3. Next.js Basics Used In This Project

Next.js App Router uses files and folders to create routes.

Examples:

```txt
src/app/page.tsx             => /
src/app/products/page.tsx    => /products
src/app/compare/page.tsx     => /compare
src/app/recommend/page.tsx   => /recommend
src/app/assistant/page.tsx   => /assistant
src/app/admin/page.tsx       => /admin
```

API routes are also files:

```txt
src/app/api/products/route.ts    => /api/products
src/app/api/recommend/route.ts   => /api/recommend
src/app/api/assistant/route.ts   => /api/assistant
```

What to say:

> In Next.js, the file location controls the URL. A `page.tsx` file creates a page route. A `route.ts` file creates an API endpoint.

## 4. Tailwind CSS Basics Used In This Project

Tailwind is used for styling with class names.

Example:

```tsx
<div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
```

This means:

- `rounded-lg`: rounded corners.
- `border`: show border.
- `border-slate-200`: border color.
- `bg-white`: white background.
- `p-4`: padding.
- `shadow-sm`: small shadow.

Responsive classes:

```tsx
className="grid gap-6 lg:grid-cols-3"
```

This means:

- Use a grid layout.
- Add spacing between grid items.
- On large screens, use 3 columns.

What to say:

> Tailwind lets us style directly inside components using utility classes. It avoids writing separate CSS for every component.

## 5. Application Entry Point

Open:

```txt
src/app/layout.tsx
src/components/layout/AppShell.tsx
src/components/layout/Header.tsx
src/components/layout/Footer.tsx
src/app/globals.css
```

### `src/app/layout.tsx`

This is the root layout for the whole app.

It does three important things:

1. Imports global CSS.
2. Defines metadata like title and description.
3. Wraps every page inside `AppShell`.

Important code idea:

```tsx
<AppShell>{children}</AppShell>
```

`children` means "whatever page is currently open."

What to say:

> The root layout is like the outer frame of the app. Every route is rendered inside this layout.

### `AppShell.tsx`

This creates the common page structure:

```txt
Header
Main page content
Footer
```

What to say:

> AppShell prevents duplication. Instead of adding header and footer to every page manually, all pages get them from one shared layout.

### `Header.tsx`

The header shows navigation links. It uses route config from:

```txt
src/lib/routes.ts
```

What to say:

> The navigation is centralized so route labels and paths are not duplicated everywhere.

### `globals.css`

This file loads Tailwind and global styles.

What to say:

> Most styling is done with Tailwind classes inside components, but global CSS is used for app-wide base styles.

## 6. Shared UI Components

Open:

```txt
src/components/ui/Button.tsx
src/components/ui/Card.tsx
src/components/ui/Container.tsx
src/components/ui/Badge.tsx
src/components/ui/SectionHeader.tsx
```

These are small reusable building blocks.

### `Button.tsx`

Used for links and buttons across the app.

It handles:

- Button variants.
- Button sizes.
- Link vs real button behavior.
- Shared styling.

What to say:

> Instead of styling every button separately, the project has one Button component with reusable variants.

### `Card.tsx`

Used for boxed content areas.

It handles:

- Card title.
- Description.
- Footer.
- Shared border, padding, and background styles.

### `Container.tsx`

Controls page width and horizontal padding.

What to say:

> Container keeps content aligned across pages.

### `SectionHeader.tsx`

Used for page and section titles.

What to say:

> This keeps headings visually consistent across landing, products, compare, recommendation, and assistant pages.

## 7. Product Data Code

Open:

```txt
src/types/product.ts
src/data/products.ts
src/lib/productFeatures.ts
src/lib/productUtils.ts
```

### `src/types/product.ts`

This file defines the shape of product data.

TypeScript type example:

```ts
export type Product = {
  id: ProductId;
  name: string;
  price: number;
  supports: ProductSupportMap;
};
```

What to say:

> Types are like contracts. They describe what fields a product must have.

### `src/data/products.ts`

This is the main product database for the assignment.

Each product includes:

- ID
- name
- category
- price
- descriptions
- best-fit cases
- highlights
- limitations
- supported features

What to say:

> There is no real database in this project. Product records are stored in a TypeScript file, which makes the assignment simple and easy to inspect.

### `src/lib/productFeatures.ts`

This maps feature keys to human-readable labels.

Example idea:

```txt
donations => Donations
rentalIncome => Rental income
```

What to say:

> Code uses stable feature keys, but the UI shows readable labels.

### `src/lib/productUtils.ts`

Helper functions for product display:

- Format price.
- Get product by ID.
- Get supported feature labels.
- Format category labels.

What to say:

> Utility files keep repeated formatting logic out of UI components.

## 8. Landing Page Code

Open:

```txt
src/app/page.tsx
src/components/landing/HeroSection.tsx
src/components/landing/ValuePropsSection.tsx
src/components/landing/ProductPreviewSection.tsx
src/components/landing/HowItWorksSection.tsx
src/components/landing/RulesPreviewSection.tsx
src/components/landing/AssistantPreviewSection.tsx
src/components/landing/FaqSection.tsx
src/components/landing/FinalCtaSection.tsx
```

How it works:

```txt
page.tsx imports sections
        |
each section returns one part of the landing page
        |
shared UI components keep design consistent
```

What to say:

> The landing page is component composition. It does not contain complex logic; it arranges section components.

## 9. Product Catalog Code

Open:

```txt
src/app/products/page.tsx
src/components/products/ProductCatalog.tsx
src/components/products/ProductSearch.tsx
src/components/products/ProductFilters.tsx
src/components/products/ProductCategoryTabs.tsx
src/components/products/ProductCard.tsx
src/components/products/ProductFeatureList.tsx
src/components/products/ProductCatalogEmptyState.tsx
src/lib/productFilters.ts
```

Flow:

```txt
/products page
        |
ProductCatalog receives products
        |
React state stores filters
        |
filterProducts calculates matching products
        |
ProductCard displays each product
```

### `ProductCatalog.tsx`

This is the main interactive component for the catalog.

It uses React state for:

- Search text.
- Category filter.
- Feature filter.
- Sort option.

What to say:

> ProductCatalog is a client component because the user can search, filter, and sort without reloading the page.

### `productFilters.ts`

This file contains the actual filtering logic.

What it does:

- Checks search text.
- Checks selected category.
- Checks selected feature.
- Sorts products.

What to say:

> The filtering logic is not hidden inside JSX. It is a pure function, so it can be tested easily.

### `ProductCard.tsx`

Displays one product.

It shows:

- Product name.
- Price.
- Category.
- Description.
- Highlights.
- Supported features.
- Action buttons.

## 10. Comparison Page Code

Open:

```txt
src/app/compare/page.tsx
src/lib/comparisonConfig.ts
src/components/compare/ComparisonTable.tsx
src/components/compare/ComparisonControls.tsx
src/components/compare/ComparisonFeatureGroup.tsx
src/components/compare/ProductColumnHeader.tsx
src/components/compare/ComparisonMobileCards.tsx
src/components/compare/ComparisonLegend.tsx
```

Flow:

```txt
comparisonConfig defines feature groups
        |
ComparisonTable loops over groups
        |
each feature row checks product.supports[featureKey]
        |
UI shows supported / not supported
```

### `comparisonConfig.ts`

Defines the groups and feature rows shown on the compare page.

What to say:

> The comparison page is configurable. If we add a new feature group, this file controls where it appears.

### `ComparisonTable.tsx`

Displays the desktop comparison table.

It loops through products and features.

### `ComparisonMobileCards.tsx`

Displays comparison content in a mobile-friendly card layout.

What to say:

> Desktop and mobile layouts are separated because comparison tables can be difficult to read on small screens.

## 11. Recommendation Wizard Code

Open:

```txt
src/app/recommend/page.tsx
src/components/recommendation/RecommendationWizard.tsx
src/components/recommendation/WizardStepCard.tsx
src/components/recommendation/WizardProgress.tsx
src/components/recommendation/OptionCard.tsx
src/components/recommendation/AnswerSummary.tsx
src/components/recommendation/RecommendationResultCard.tsx
src/lib/wizardOptions.ts
src/app/api/recommend/route.ts
src/types/recommendation.ts
src/lib/recommendationValidation.ts
src/lib/recommendationEngine.ts
src/lib/recommendationRules.ts
```

Flow:

```txt
User selects wizard options
        |
RecommendationWizard stores answers in React state
        |
Current step validation runs
        |
User clicks Get recommendation
        |
fetch("/api/recommend") sends answers to server
        |
API validates full answers
        |
getRecommendation() selects product
        |
RecommendationResultCard displays result
```

### `RecommendationWizard.tsx`

This is the main wizard component.

It stores:

- Current step.
- User answers.
- Validation error.
- API errors.
- Recommendation result.
- Loading state.

What to say:

> This component controls the wizard experience, but it does not contain the final recommendation rules. It sends answers to the API.

### `wizardOptions.ts`

Contains the options shown in the wizard:

- Filing types.
- Income sources.
- Deductions and expenses.
- Help preferences.
- Company revenue options.

What to say:

> The UI options are centralized so labels and descriptions are not scattered inside the component.

### `route.ts` for `/api/recommend`

This receives the wizard answers.

It:

- Parses JSON.
- Validates request shape.
- Calls recommendation validation.
- Calls recommendation engine.
- Returns JSON.

### `recommendationValidation.ts`

Checks if the answers are complete and valid.

Example:

- Filing type is required.
- Income source must not be empty.
- Help preference is required.
- Company revenue is required for incorporated company.

### `recommendationEngine.ts`

This chooses the recommended product.

Priority:

1. Incorporated company
2. Expert Full Service
3. Expert Assist
4. Self-Employed
5. Premier
6. Deluxe
7. Free

What to say:

> The engine uses priority rules because some signals are more important than others. For example, corporate filing overrides personal deductions.

## 12. AI Assistant Code

Open:

```txt
src/app/assistant/page.tsx
src/components/assistant/AssistantChat.tsx
src/components/assistant/AssistantInput.tsx
src/components/assistant/AssistantMessage.tsx
src/components/assistant/AssistantResultCard.tsx
src/components/assistant/AssistantExampleQuestions.tsx
src/components/assistant/AssistantSafetyNotice.tsx
src/app/api/assistant/route.ts
src/types/assistant.ts
src/lib/assistantEngine.ts
src/lib/assistantKeywordParser.ts
src/lib/assistantSafety.ts
src/lib/assistantResponses.ts
```

Flow:

```txt
User types question
        |
AssistantChat stores message
        |
fetch("/api/assistant") sends question
        |
API validates question
        |
answerAssistantQuestion() runs
        |
safety check runs first
        |
keyword parser extracts signals
        |
assistant engine chooses intent
        |
response is rendered in chat
```

### `AssistantChat.tsx`

This is the main chat UI.

It stores:

- Chat messages.
- Input value.
- Loading state.
- Error message.

What to say:

> AssistantChat handles the conversation UI. It does not decide the answer itself; it calls the assistant API.

### `assistantKeywordParser.ts`

This converts user text into known signals.

Example:

```txt
"I have salary income and donations"
```

becomes signals like:

```txt
incomeSources:salaryIncome
deductionsOrExpenses:donations
```

What to say:

> The parser is simple keyword matching. It does not understand all language like ChatGPT, but it is predictable and testable.

### `assistantSafety.ts`

Checks if the question asks for unsafe advice.

Blocked categories:

- Refund guarantees.
- Exact tax calculations.
- Legal advice.
- Professional tax advice.
- Tax eligibility decisions.
- Tax authority acceptance guarantees.
- Tax evasion.

What to say:

> Safety runs before business logic so unsafe questions are refused before the assistant tries to recommend a product.

### `assistantEngine.ts`

This is the assistant brain.

It decides the intent:

- `recommendation`
- `productComparison`
- `featureSupport`
- `productExplanation`
- `safety`
- `unknown`

It may call:

- `getRecommendation()` for recommendation questions.
- `compareProducts()` for product comparisons.
- `describeFeatureSupport()` for support questions.
- `summarizeProduct()` for product explanation.

What to say:

> The assistant reuses existing product data and recommendation logic. That keeps the assistant consistent with the wizard and comparison page.

### `assistantResponses.ts`

Builds readable answer text.

What to say:

> This file separates wording from decision logic.

## 13. Admin Code

Open:

```txt
src/app/admin/page.tsx
src/app/admin/products/page.tsx
src/components/admin/AdminLoginForm.tsx
src/components/admin/AdminProductsDashboard.tsx
src/components/admin/AdminConfigHealthPanel.tsx
src/components/admin/AdminStatsCards.tsx
src/components/admin/AdminFeatureMatrix.tsx
src/components/admin/AdminProductJsonPreview.tsx
src/components/admin/AdminLogoutButton.tsx
src/lib/adminAuth.ts
src/lib/adminProductValidation.ts
src/proxy.ts
```

Flow:

```txt
User opens /admin
        |
Login form checks credentials through API
        |
Cookie is set
        |
proxy.ts protects /admin/products
        |
AdminProductsDashboard displays product config
```

### `adminAuth.ts`

Stores simple assignment-level admin credentials and cookie helpers.

What to say:

> This is intentionally simple for the project. In production, this would be replaced by real authentication.

### `proxy.ts`

Protects admin product route.

What to say:

> Proxy runs before the route and redirects unauthenticated users.

### `adminProductValidation.ts`

Checks product configuration health.

It validates:

- Required fields.
- Unique IDs.
- Unique slugs.
- Valid prices.
- Complete feature maps.
- Business rule consistency.

What to say:

> Since product data drives the whole app, admin validation helps catch configuration mistakes early.

## 14. API Code

Open:

```txt
src/app/api/products/route.ts
src/app/api/recommend/route.ts
src/app/api/assistant/route.ts
src/app/api/admin/login/route.ts
src/app/api/admin/logout/route.ts
```

Simple rule:

```txt
API route handles HTTP.
src/lib handles business logic.
```

What each API does:

- `/api/products`: returns product data.
- `/api/recommend`: receives wizard answers and returns recommendation.
- `/api/assistant`: receives question and returns assistant answer.
- `/api/admin/login`: validates login and sets cookie.
- `/api/admin/logout`: clears cookie.

What to say:

> The API routes are small on purpose. They parse input, call library code, and return JSON.

## 15. TypeScript Types

Open:

```txt
src/types/product.ts
src/types/recommendation.ts
src/types/assistant.ts
src/types/index.ts
```

Explain:

- Types describe data shape.
- They help catch mistakes while coding.
- They make API and component contracts clear.

Examples:

```txt
Product
RecommendationAnswers
RecommendationResult
AssistantRequest
AssistantResponse
```

What to say:

> TypeScript gives the project guardrails. If I pass the wrong shape of data, TypeScript can warn me before runtime.

## 16. Tests

Open:

```txt
src/__tests__/productData.test.ts
src/__tests__/productFilters.test.ts
src/__tests__/recommendationValidation.test.ts
src/__tests__/recommendationEngine.test.ts
src/__tests__/assistantKeywordParser.test.ts
src/__tests__/assistantSafety.test.ts
src/__tests__/assistantEngine.test.ts
src/__tests__/apiRoutes.test.ts
```

Run:

```bash
npm run test
```

Explain:

- Product tests check data correctness.
- Filter tests check search/filter behavior.
- Recommendation tests check product selection rules.
- Assistant parser tests check keyword extraction.
- Assistant safety tests check refusal behavior.
- API tests check request/response behavior.

What to say:

> The business logic is written in pure functions, so we can test it without opening the browser.

## 17. How A User Action Moves Through The Code

Use this section if someone asks for an end-to-end example.

### Example A: User searches products

```txt
/products
        |
ProductCatalog
        |
ProductSearch updates search state
        |
filterProducts(products, filters)
        |
ProductCard renders filtered products
```

### Example B: User gets recommendation

```txt
/recommend
        |
RecommendationWizard
        |
User selects answers
        |
POST /api/recommend
        |
recommendationValidation
        |
recommendationEngine
        |
RecommendationResultCard
```

### Example C: User asks assistant

```txt
/assistant
        |
AssistantChat
        |
POST /api/assistant
        |
assistantSafety
        |
assistantKeywordParser
        |
assistantEngine
        |
assistantResponses
        |
AssistantMessage / AssistantResultCard
```

### Example D: Admin checks product config

```txt
/admin/products
        |
proxy auth check
        |
AdminProductsDashboard
        |
adminProductValidation
        |
feature matrix / product cards / JSON preview
```

## 18. Important Lines To Explain

### Import

```tsx
import { AppShell } from "@/components/layout/AppShell";
```

This brings code from another file.

### Export

```tsx
export default function RecommendPage() {}
```

This makes the page/component available to Next.js or other files.

### Props

```tsx
export function ProductCard({ product }: ProductCardProps) {}
```

Props are values passed into a component.

### State

```tsx
const [isLoading, setIsLoading] = useState(false);
```

State is data that changes while the user interacts with the page.

### Map

```tsx
products.map((product) => <ProductCard key={product.id} product={product} />);
```

`map` loops over an array and renders one component per item.

### Conditional rendering

```tsx
{isLoading ? "Loading..." : "Submit"}
```

This shows different UI based on a condition.

### Fetch

```tsx
fetch("/api/recommend", {
  method: "POST",
  body: JSON.stringify(answers),
});
```

This sends data from the browser to an API route.

## 19. Best Explanation Of The Whole Codebase

Use this as your short final summary:

> The app is built with Next.js routes, React components, Tailwind styling, TypeScript types, local product data, reusable business logic, and API routes. The pages display the interface, the components keep the UI organized, `src/data` stores the product configuration, and `src/lib` contains the important rules such as filtering, recommendation logic, validation, assistant parsing, and safety. The assistant and wizard reuse the same product data and recommendation engine, so the behavior stays consistent across the app.

## 20. If You Forget Something During Presentation

Say this:

> The main idea is separation of concerns. UI components display information and collect input. API routes receive requests. Library functions decide business behavior. Product data is centralized. Types keep the contracts clear. Tests verify the important rules.

That answer is strong and accurate for almost every code question about this project.

