import type { Metadata } from "next";
import { Navbar } from "@/components/site/Navbar";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  openGraph: {
    title: siteConfig.seo.openGraphTitle,
    description: siteConfig.seo.openGraphDescription,
    locale: siteConfig.brand.locale,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.brand.language}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
