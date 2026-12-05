"use client";

import { useLang } from "../i18n/LanguageProvider";
import { showingSamples, visibleTestimonials, type Testimonial } from "../data/testimonials";

const SHOW_SAMPLES = showingSamples;
const items: Testimonial[] = visibleTestimonials;

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => Array.from(w)[0] ?? "")
    .join("");
}

export default function Testimonials() {
  const { t, lang } = useLang();

  // No real reviews yet → hide the whole section in production.
  if (items.length === 0) return null;

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-label reveal">{t.testimonials.label}</div>
        <h2 className="section-title reveal">
          {t.testimonials.title1}
          <br />
          <span className="accent">{t.testimonials.title2}</span>
        </h2>
        <p className="section-sub reveal">{t.testimonials.sub}</p>

        <div className="testimonials-grid">
          {items.map((item, i) => {
            // Prefer the visitor's language, fall back to whichever the client gave.
            const quoteLang: "en" | "ar" = item.quote[lang]
              ? lang
              : item.quote.en
              ? "en"
              : "ar";
            const quote = item.quote[quoteLang] ?? "";
            const role = item.role[lang] ?? item.role.en ?? item.role.ar ?? "";

            return (
              <figure className="testimonial-card reveal" key={i}>
                {SHOW_SAMPLES && (
                  <span className="testimonial-sample">{t.testimonials.sample}</span>
                )}
                <div className="testimonial-mark" aria-hidden="true">
                  &ldquo;
                </div>
                <blockquote
                  className="testimonial-quote"
                  lang={quoteLang}
                  dir={quoteLang === "ar" ? "rtl" : "ltr"}
                >
                  {quote}
                </blockquote>
                <figcaption className="testimonial-author">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {initials(item.name)}
                  </div>
                  <div className="testimonial-meta">
                    <strong>{item.name}</strong>
                    <span>{[role, item.company].filter(Boolean).join(" · ")}</span>
                  </div>
                </figcaption>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="testimonial-link"
                  >
                    {t.testimonials.visit}
                  </a>
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
