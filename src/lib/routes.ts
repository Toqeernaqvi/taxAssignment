export type AppRoute = {
  label: string;
  href: string;
};

export const navRoutes: AppRoute[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Compare", href: "/compare" },
  { label: "Recommend", href: "/recommend" },
  { label: "Assistant", href: "/assistant" },
  { label: "Admin", href: "/admin/products" },
];
