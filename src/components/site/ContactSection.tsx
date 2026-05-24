"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send } from "lucide-react";
import { CONTACT_INFO, CONTACT_SECTION } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { SectionHeading } from "./SectionHeading";

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sent, setSent] = useState(false);

  function toggleOption(option: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(option)) {
        next.delete(option);
      } else {
        next.add(option);
      }
      return next;
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  const metaItems = [
    { label: "Studio", value: CONTACT_INFO.studio },
    { label: "Reactie", value: CONTACT_INFO.response },
    { label: "Werkgebied", value: CONTACT_INFO.werkgebied },
    { label: "Talen", value: CONTACT_INFO.languages },
  ];

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="section-inner">
        <SectionHeading
          eyebrow={CONTACT_SECTION.eyebrow}
          title={CONTACT_SECTION.title}
          sub={CONTACT_SECTION.sub}
        />

        <div className="contact__layout">
          <motion.aside
            className="contact__meta"
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            {metaItems.map(({ label, value }) => (
              <div key={label} className="contact__meta-item">
                <span className="contact__meta-label">{label}</span>
                <span className="contact__meta-value">
                  {value.split("\n").map((line, i) => (
                    <span key={i} style={{ display: "block" }}>
                      {line}
                    </span>
                  ))}
                </span>
              </div>
            ))}

            <a href={`mailto:${siteConfig.brand.email}`} className="contact__email">
              {siteConfig.brand.email}
            </a>
          </motion.aside>

          <motion.div
            className="contact__form-wrap"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            {sent ? (
              <div className="contact__success">
                <p className="contact__success-title">{CONTACT_SECTION.successTitle}</p>
                <p className="contact__success-sub">{CONTACT_SECTION.successSub}</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <fieldset className="contact__fieldset">
                  <legend className="contact__legend">{CONTACT_SECTION.optionsLegend}</legend>
                  <div className="contact__options">
                    {CONTACT_SECTION.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`contact__option${selected.has(option) ? " contact__option--active" : ""}`}
                        onClick={() => toggleOption(option)}
                        aria-pressed={selected.has(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="contact__row">
                  <label className="contact__field">
                    <span className="contact__field-label">{CONTACT_SECTION.fields.name}</span>
                    <input
                      type="text"
                      name="name"
                      placeholder={CONTACT_SECTION.placeholders.name}
                      required
                      className="contact__input"
                    />
                  </label>
                  <label className="contact__field">
                    <span className="contact__field-label">{CONTACT_SECTION.fields.company}</span>
                    <input
                      type="text"
                      name="company"
                      placeholder={CONTACT_SECTION.placeholders.company}
                      className="contact__input"
                    />
                  </label>
                </div>

                <label className="contact__field">
                  <span className="contact__field-label">{CONTACT_SECTION.fields.email}</span>
                  <input
                    type="email"
                    name="email"
                    placeholder={CONTACT_SECTION.placeholders.email}
                    required
                    className="contact__input"
                  />
                </label>

                <label className="contact__field">
                  <span className="contact__field-label">{CONTACT_SECTION.fields.message}</span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder={CONTACT_SECTION.placeholders.message}
                    className="contact__input contact__textarea"
                  />
                </label>

                <button type="submit" className="btn btn--primary contact__submit">
                  {CONTACT_SECTION.submitLabel}
                  <Send size={16} aria-hidden />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
