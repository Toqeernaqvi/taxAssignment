import { products } from "@/data/products";
import { productFeatureLabels } from "@/lib/productFeatures";
import type { Product, ProductCategory, ProductFeatureKey } from "@/types/product";

export const productCategoryLabels: Record<ProductCategory, string> = {
  personal: "Personal",
  expert: "Expert",
  corporate: "Corporate",
};

export const productCategoryBadgeTones: Record<ProductCategory, "blue" | "green" | "amber"> = {
  personal: "blue",
  expert: "green",
  corporate: "amber",
};

export function formatPrice(product: Product): string {
  return `${product.currency} $${product.price}`;
}

export function formatCategoryLabel(category: ProductCategory): string {
  return productCategoryLabels[category];
}

export function getCategoryBadgeTone(category: ProductCategory): "blue" | "green" | "amber" {
  return productCategoryBadgeTones[category];
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

export function productSupportsFeature(product: Product, featureKey: ProductFeatureKey): boolean {
  return product.supports[featureKey];
}

export function getSupportedFeatureCount(product: Product): number {
  return Object.values(product.supports).filter(Boolean).length;
}

export function getUnsupportedFeatureCount(product: Product): number {
  return Object.values(product.supports).filter((isSupported) => !isSupported).length;
}

export function getSupportedFeatureLabels(product: Product): string[] {
  return Object.entries(product.supports)
    .filter(([, isSupported]) => isSupported)
    .map(([featureKey]) => productFeatureLabels[featureKey as ProductFeatureKey]);
}

export function getUnsupportedFeatureLabels(product: Product): string[] {
  return Object.entries(product.supports)
    .filter(([, isSupported]) => !isSupported)
    .map(([featureKey]) => productFeatureLabels[featureKey as ProductFeatureKey]);
}
