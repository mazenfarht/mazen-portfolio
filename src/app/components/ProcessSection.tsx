"use client";

import { sectionNo } from "../data/testimonials";
import { useT } from "../i18n/LanguageProvider";

export default function ProcessSection() {
  const t = useT();
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <div className="section-label reveal">{sectionNo(5)} — {t.process.label}</div>
        <h2 className="section-title reveal">
          {t.process.title1}
          <br />
          <span className="accent">{t.process.title2}</span>
        </h2>
        <p className="section-sub reveal">{t.process.sub}</p>
        <div className="process-steps">
          {t.process.steps.map((step, i) => (
            <div className="process-step reveal" key={i}>
              <div className="process-step-num">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="process-step-body">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
