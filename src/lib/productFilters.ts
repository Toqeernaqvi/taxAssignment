import { productFeatureLabels } from "@/lib/productFeatures";
import { formatCategoryLabel } from "@/lib/productUtils";
import type { Product, ProductCategory, ProductFeatureKey } from "@/types/product";

export type ProductSortOption = "recommended" | "priceAsc" | "priceDesc" | "nameAsc";

export type ProductFilterState = {
  searchQuery: string;
  category: ProductCategory | "all";
  featureKey: ProductFeatureKey | "all";
  sort: ProductSortOption;
};

export function filterProducts(products: Product[], filters: ProductFilterState): Product[] {
  const filteredProducts = products.filter((product) => {
    return (
      productMatchesSearch(product, filters.searchQuery) &&
      productMatchesCategory(product, filters.category) &&
      productMatchesFeature(product, filters.featureKey)
    );
  });

  return sortProducts(filteredProducts, filters.sort);
}

export function productMatchesSearch(product: Product, query: string): boolean {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return true;
  }

  const supportedFeatureLabels = Object.entries(product.supports)
    .filter(([, isSupported]) => isSupported)
    .map(([featureKey]) => productFeatureLabels[featureKey as ProductFeatureKey]);

  const searchableText = [
    product.name,
    formatCategoryLabel(product.category),
    product.shortDescription,
    product.description,
    ...product.bestFor,
    ...product.highlights,
    ...product.limitations,
    ...supportedFeatureLabels,
  ]
    .join(" ")
    .toLowerCase();

  return searchableText.includes(normalizedQuery);
}

export function productMatchesCategory(
  product: Product,
  category: ProductCategory | "all",
): boolean {
  return category === "all" || product.category === category;
}

export function productMatchesFeature(
  product: Product,
  featureKey: ProductFeatureKey | "all",
): boolean {
  return featureKey === "all" || product.supports[featureKey] === true;
}

export function sortProducts(products: Product[], sort: ProductSortOption): Product[] {
  const productsToSort = [...products];

  if (sort === "priceAsc") {
    return productsToSort.sort((firstProduct, secondProduct) => firstProduct.price - secondProduct.price);
  }

  if (sort === "priceDesc") {
    return productsToSort.sort((firstProduct, secondProduct) => secondProduct.price - firstProduct.price);
  }

  if (sort === "nameAsc") {
    return productsToSort.sort((firstProduct, secondProduct) =>
      firstProduct.name.localeCompare(secondProduct.name),
    );
  }

  return productsToSort;
}
