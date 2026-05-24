import type { CSSProperties, HTMLAttributes } from "react";
import { siteConfig } from "@/lib/site-config";

interface BrandLogoProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "light" | "dark";
  compact?: boolean;
  style?: CSSProperties;
}

export function BrandLogo({
  tone = "light",
  compact = false,
  className = "",
  style,
  ...props
}: BrandLogoProps) {
  const initials = siteConfig.brand.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`brand-logo brand-logo--${tone}${compact ? " brand-logo--compact" : ""} ${className}`.trim()}
      style={style}
      aria-label={siteConfig.brand.name}
      {...props}
    >
      <span className="brand-logo__mark" aria-hidden>
        {initials}
      </span>
      <span className="brand-logo__text">
        <span className="brand-logo__name">{siteConfig.brand.name}</span>
        {!compact && <span className="brand-logo__label">{siteConfig.brand.label}</span>}
      </span>
    </div>
  );
}
