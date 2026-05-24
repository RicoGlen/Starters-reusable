"use client";

import { PROCESS_SECTION, PROCESS_STEPS } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";
import { ProcessStep } from "./ProcessStep";

export function Process() {
  return (
    <section className="process" id="process">
      <div className="section-inner">
        <SectionHeading
          eyebrow={PROCESS_SECTION.eyebrow}
          title={PROCESS_SECTION.title}
          sub={PROCESS_SECTION.sub}
        />

        <div className="process__steps">
          {PROCESS_STEPS.map((step, i) => (
            <ProcessStep
              key={step.n}
              step={step}
              index={i}
              isLast={i === PROCESS_STEPS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
