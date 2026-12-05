"use client";

import { useT } from "../i18n/LanguageProvider";

const sites = [
  {
    name: "AAFCE",
    key: "aafce",
    img: "/AAFCE.png",
    href: "https://aafce.alfarajgroupsa.com/",
  },
  {
    name: "Eastern Petra",
    key: "petra",
    img: "/Est.png",
    href: "https://easternpetra.host/",
  },
  {
    name: "Al Faraj Group",
    key: "group",
    img: "/ALFARAJ.png",
    href: "https://alfarajgroupsa.com/",
  },
] as const;

export default function CaseStudy() {
  const t = useT();
  const cs = t.caseStudy;
  const waLink = `https://wa.me/201142330408?text=${encodeURIComponent(
    cs.waStructure
  )}`;

  return (
    <section className="section case-study" id="case-study">
      <div className="container">
        <div className="section-label reveal">{cs.label}</div>
        <h2 className="section-title reveal">
          {cs.title1}
          <br />
          <span className="accent">{cs.title2}</span>
        </h2>
        <p className="section-sub reveal">{cs.sub}</p>

        <div className="cs-grid">
          <div className="cs-block reveal">
            <div className="cs-label">{cs.challengeLabel}</div>
            {/* TODO: replace with the real starting problem in your own words */}
            <p>{cs.challenge}</p>
          </div>

          <div className="cs-block reveal">
            <div className="cs-label">{cs.didLabel}</div>
            <p>{cs.did}</p>
          </div>

          <div className="cs-block reveal">
            <div className="cs-label">{cs.improvementsLabel}</div>
            <ul className="cs-list">
              {cs.improvements.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="cs-block reveal">
            <div className="cs-label">{cs.resultLabel}</div>
            <p>{cs.result}</p>
          </div>
        </div>

        <div className="cs-sites">
          {sites.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cs-site reveal"
            >
              <img src={s.img} alt={s.name} loading="lazy" />
              <div className="cs-site-info">
                <strong>{s.name}</strong>
                <span>{cs.sites[s.key]}</span>
                <span className="cs-link">{cs.liveSite}</span>
              </div>
            </a>
          ))}
        </div>

        <div className="cs-cta reveal">
          <p>{cs.ctaText}</p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
          >
            {cs.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
}
