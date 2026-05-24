"use client";

import { SectionHeading } from "./SectionHeading";
import { ServiceCard } from "./ServiceCard";
import { SERVICES, SERVICES_SECTION } from "@/lib/content";

export function Services() {
  return (
    <section className="services" id="diensten">
      <div className="section-inner">
        <SectionHeading
          eyebrow={SERVICES_SECTION.eyebrow}
          title={SERVICES_SECTION.title}
          sub={SERVICES_SECTION.sub}
        />

        <div className="services__grid">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.name} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
