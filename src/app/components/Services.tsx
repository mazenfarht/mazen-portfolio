"use client";

import { useT } from "../i18n/LanguageProvider";

export default function Services() {
  const t = useT();
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-label reveal">{t.services.label}</div>
        <h2 className="section-title reveal">
          {t.services.title1}
          <br />
          <span className="accent">{t.services.title2}</span>
        </h2>
        <p className="section-sub reveal">{t.services.sub}</p>
        <div className="services-grid">
          {t.services.items.map((item, i) => (
            <div className="service-card reveal" key={i}>
              <div className="service-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <div
                className={`service-highlight ${
                  item.core ? "primary" : "secondary"
                }`}
              >
                {item.core ? t.services.core : t.services.also}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
