import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { allProductFeatureKeys } from "@/lib/productFeatures";
import type { Product } from "@/types/product";

const requiredProductFields: Array<keyof Product> = [
  "id",
  "name",
  "slug",
  "category",
  "price",
  "currency",
  "shortDescription",
  "description",
  "bestFor",
  "supports",
  "highlights",
  "limitations",
];

describe("product data", () => {
  it("contains exactly eight products", () => {
    expect(products).toHaveLength(8);
  });

  it("uses unique ids and slugs", () => {
    expect(new Set(products.map((product) => product.id)).size).toBe(products.length);
    expect(new Set(products.map((product) => product.slug)).size).toBe(products.length);
  });

  it("has required fields for every product", () => {
    for (const product of products) {
      for (const field of requiredProductFields) {
        expect(product[field], `${product.id} is missing ${field}`).toBeDefined();
      }
    }
  });

  it("has a complete support map for every product", () => {
    for (const product of products) {
      expect(Object.keys(product.supports).sort()).toEqual([...allProductFeatureKeys].sort());
    }
  });

  it("uses CAD and non-negative pricing", () => {
    for (const product of products) {
      expect(product.currency).toBe("CAD");
      expect(product.price).toBeGreaterThanOrEqual(0);
    }
  });

  it("has the expected category counts", () => {
    const categoryCounts = products.reduce<Record<string, number>>((counts, product) => {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
      return counts;
    }, {});

    expect(categoryCounts).toEqual({
      personal: 4,
      expert: 2,
      corporate: 2,
    });
  });

  it("captures the required business-specific feature support", () => {
    const byId = Object.fromEntries(products.map((product) => [product.id, product]));

    expect(byId.free.supports.donations).toBe(false);
    expect(byId.deluxe.supports.donations).toBe(true);
    expect(byId.premier.supports.investmentIncome).toBe(true);
    expect(byId["self-employed"].supports.freelanceIncome).toBe(true);
    expect(byId["expert-assist"].supports.expertHelp).toBe(true);
    expect(byId["expert-full-service"].supports.fullService).toBe(true);
    expect(byId["business-corporate"].supports.corporateFiling).toBe(true);
    expect(byId["business-corporate"].supports.businessRevenue).toBe(true);
    expect(byId["nil-corporate-return"].supports.nilCorporateReturn).toBe(true);
    expect(byId["nil-corporate-return"].supports.noRevenueCompany).toBe(true);
    expect(byId["nil-corporate-return"].supports.businessRevenue).toBe(false);
  });
});
