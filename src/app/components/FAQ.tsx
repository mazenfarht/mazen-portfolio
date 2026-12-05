"use client";

import { useState } from "react";
import { sectionNo } from "../data/testimonials";
import { useT } from "../i18n/LanguageProvider";

export default function FAQ() {
  const t = useT();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <div className="section-label reveal">{sectionNo(7)} — {t.faq.label}</div>
        <h2 className="section-title reveal">
          {t.faq.title1}
          <span className="accent">{t.faq.title2}</span>
        </h2>
        <p className="section-sub reveal">{t.faq.sub}</p>
        <div className="faq-list">
          {t.faq.items.map((item, index) => (
            <div
              key={index}
              className={`faq-item${openIndex === index ? " open" : ""}`}
            >
              <button
                className="faq-question"
                aria-expanded={openIndex === index}
                onClick={() => handleClick(index)}
              >
                {item.question}
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
