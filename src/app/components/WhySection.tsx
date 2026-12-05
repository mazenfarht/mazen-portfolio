"use client";

import { sectionNo } from "../data/testimonials";
import { useT } from "../i18n/LanguageProvider";

export default function WhySection() {
  const t = useT();
  return (
    <section className="section why-section" id="why">
      <div className="container">
        <div className="section-label reveal">{sectionNo(4)} — {t.why.label}</div>
        <h2 className="section-title reveal">
          {t.why.title1}
          <br />
          <span className="accent">{t.why.title2}</span>
        </h2>
        <div className="why-grid">
          {t.why.items.map((item, i) => (
            <div className="why-card reveal" key={i}>
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
