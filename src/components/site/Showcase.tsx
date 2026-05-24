"use client";

import { SHOWCASE, SHOWCASE_SECTION } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";
import { ShowcaseCard } from "./ShowcaseCard";

export function Showcase() {
  return (
    <section className="showcase" id="showcase">
      <div className="section-inner">
        <SectionHeading
          eyebrow={SHOWCASE_SECTION.eyebrow}
          title={SHOWCASE_SECTION.title}
          sub={SHOWCASE_SECTION.sub}
          centered
        />

        <div className="showcase__grid">
          {SHOWCASE.map((item, i) => (
            <ShowcaseCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
