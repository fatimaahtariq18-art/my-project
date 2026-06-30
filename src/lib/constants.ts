export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  service: (slug: string) => `/services/${slug}`,
  products: "/products",
  product: (slug: string) => `/products/${slug}`,
  contact: "/contact",
  admin: "/admin",
  engagementmodels: "/engagement-models",
  privacypolicy: "/privacy-policy",
  termsconditions:"/terms-conditions",
  sitemap:"/sitemap",
} as const;
