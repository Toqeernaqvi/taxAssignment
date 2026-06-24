# Architecture

TaxWise AI uses a simple data-driven architecture for the assignment.

## Shared Product Data

Product configuration lives in `src/data/products.ts`. Product pages, comparison tables, the admin/config page, the recommendation engine, and API routes all consume this shared configuration.

## Recommendation Flow

The wizard gathers typed answers, validates them with `src/lib/recommendationValidation.ts`, and submits them to `/api/recommend`. The API calls `src/lib/recommendationEngine.ts`, which applies the priority rules from `src/lib/recommendationRules.ts`.

## Assistant Flow

The simulated assistant receives a question through `/api/assistant`, checks safety boundaries, parses product-selection signals, and either answers from product data or calls the recommendation engine.

## Admin Flow

`/admin/products` is read-only. It displays the same product data, validation status, feature matrix, and JSON preview used by the public app.
