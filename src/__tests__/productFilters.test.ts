import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { filterProducts, type ProductFilterState } from "@/lib/productFilters";

const defaultFilters: ProductFilterState = {
  searchQuery: "",
  category: "all",
  featureKey: "all",
  sort: "recommended",
};

describe("product filters", () => {
  it("returns all products by default", () => {
    expect(filterProducts(products, defaultFilters)).toHaveLength(8);
  });

  it("searches donations across supported features and product text", () => {
    const results = filterProducts(products, { ...defaultFilters, searchQuery: "donations" });

    expect(results.map((product) => product.id)).toEqual(
      expect.arrayContaining(["free", "deluxe", "premier", "self-employed", "expert-assist", "expert-full-service"]),
    );
  });

  it("searches corporate products", () => {
    const results = filterProducts(products, { ...defaultFilters, searchQuery: "corporate" });

    expect(results.map((product) => product.id)).toEqual(
      expect.arrayContaining(["business-corporate", "nil-corporate-return"]),
    );
  });

  it.each([
    ["personal", 4],
    ["expert", 2],
    ["corporate", 2],
  ] as const)("filters %s category products", (category, expectedCount) => {
    expect(filterProducts(products, { ...defaultFilters, category })).toHaveLength(expectedCount);
  });

  it("filters by rental income support", () => {
    const results = filterProducts(products, { ...defaultFilters, featureKey: "rentalIncome" });

    expect(results.map((product) => product.id)).toEqual(
      expect.arrayContaining(["premier", "self-employed", "expert-assist", "expert-full-service"]),
    );
  });

  it("filters by nil corporate return support", () => {
    const results = filterProducts(products, { ...defaultFilters, featureKey: "nilCorporateReturn" });

    expect(results.map((product) => product.id)).toEqual(["nil-corporate-return"]);
  });

  it("sorts by ascending price", () => {
    const results = filterProducts(products, { ...defaultFilters, sort: "priceAsc" });

    expect(results[0].id).toBe("free");
  });

  it("sorts by descending price", () => {
    const results = filterProducts(products, { ...defaultFilters, sort: "priceDesc" });

    expect(results[0].id).toBe("business-corporate");
  });

  it("sorts alphabetically by name", () => {
    const results = filterProducts(products, { ...defaultFilters, sort: "nameAsc" });
    const names = results.map((product) => product.name);

    expect(names).toEqual([...names].sort((first, second) => first.localeCompare(second)));
  });

  it("does not mutate the original product array", () => {
    const originalOrder = products.map((product) => product.id);

    filterProducts(products, { ...defaultFilters, sort: "priceDesc" });

    expect(products.map((product) => product.id)).toEqual(originalOrder);
  });
});
