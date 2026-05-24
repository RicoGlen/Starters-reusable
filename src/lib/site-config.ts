export const siteConfig = {
  brand: {
    name: "Studio Starter",
    legalName: "Studio Starter",
    label: "Web Studio",
    language: "nl",
    locale: "nl_NL",
    region: "Nederland",
    tagline: "A reusable starter for premium client websites.",
    email: "hello@example.com",
  },
  seo: {
    title: "Studio Starter | Premium websites for modern businesses",
    description:
      "A reusable marketing site starter for fast, modern, conversion-focused client websites.",
    openGraphTitle: "Studio Starter",
    openGraphDescription:
      "Premium marketing website starter for agencies, studios, and service businesses.",
  },
  navigation: {
    links: [
      { href: "#diensten", label: "Diensten" },
      { href: "#process", label: "Werkwijze" },
      { href: "#showcase", label: "Werk" },
      { href: "#care-plus", label: "Support" },
      { href: "#contact", label: "Contact" },
    ],
    ctaLabel: "Start een project",
  },
  legal: {
    privacyLabel: "Privacybeleid",
    termsLabel: "Algemene voorwaarden",
  },
} as const;

export type SiteConfig = typeof siteConfig;
