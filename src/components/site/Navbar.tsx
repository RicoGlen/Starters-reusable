"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/lib/site-config";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`navbar${scrolled ? " navbar--scrolled" : ""}`}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="navbar__inner">
          <Link
            href="/"
            className="navbar__logo"
            aria-label={`${siteConfig.brand.name} home`}
          >
            <BrandLogo tone="light" compact />
          </Link>

          <nav className="navbar__links" aria-label="Hoofdnavigatie">
            {siteConfig.navigation.links.map(({ href, label }) => (
              <a key={href} href={href} className="navbar__link">
                {label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <a href="#contact" className="btn btn--primary btn--sm">
              {siteConfig.navigation.ctaLabel}
            </a>
          </div>

          <button
            className="navbar__hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu openen"
            aria-expanded={menuOpen}
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.header>

      <MobileMenu
        links={siteConfig.navigation.links}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
