"use client";

import { FaWhatsapp } from "react-icons/fa";
import { useT } from "../i18n/LanguageProvider";

export default function FinalCTA() {
  const t = useT();
  return (
    <section className="section final-cta-section">
      <div className="container">
        <div className="final-cta-inner reveal">
          <div className="final-cta-label">{t.finalCta.label}</div>
          <h2 className="final-cta-heading">
            {t.finalCta.title1}
            <br />
            <span className="accent">{t.finalCta.title2}</span>
          </h2>
          <p className="final-cta-desc">{t.finalCta.desc}</p>
          <div className="final-cta-actions">
            <a href="#contact" className="btn btn-primary btn-lg">
              {t.finalCta.start}{" "}
              <span className="btn-arrow">{t.common.arrow}</span>
            </a>
            <a
              href="https://wa.me/201142330408"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-lg"
            >
              <FaWhatsapp size={20} />
              {t.finalCta.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
