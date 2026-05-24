"use client";

import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <BrandLogo tone="light" />
          <p className="footer__tagline">{siteConfig.brand.tagline}</p>
        </div>

        <nav className="footer__nav" aria-label="Footernavigatie">
          {siteConfig.navigation.links.map(({ href, label }) => (
            <a key={href} href={href} className="footer__link">
              {label}
            </a>
          ))}
        </nav>

        <div className="footer__row">
          <span className="footer__copy">
            Copyright {year} {siteConfig.brand.legalName}. Alle rechten voorbehouden.
          </span>
          <div className="footer__legal">
            <a href="/privacy" className="footer__legal-link">
              {siteConfig.legal.privacyLabel}
            </a>
            <a href="/terms" className="footer__legal-link">
              {siteConfig.legal.termsLabel}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
