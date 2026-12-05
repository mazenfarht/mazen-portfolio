"use client";

import { useT } from "../i18n/LanguageProvider";

export default function TrustBar() {
  const t = useT();
  return (
    <section className="trust-bar">
      <div className="container">
        <div className="trust-bar-grid">
          <div className="trust-stat reveal">
            <div className="trust-num">
              15<span className="accent">+</span>
            </div>
            <div className="trust-label">{t.trust.projects}</div>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-stat reveal">
            <div className="trust-num">
              2<span className="accent">+</span>
            </div>
            <div className="trust-label">{t.trust.years}</div>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-stat reveal">
            <div className="trust-num">🇪🇬 🇸🇦</div>
            <div className="trust-label">{t.trust.markets}</div>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-stat reveal">
            <div className="trust-num trust-num-sm">{t.trust.focus}</div>
            <div className="trust-label">{t.trust.focusLabel}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
