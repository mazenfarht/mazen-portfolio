"use client";

import { useT } from "../i18n/LanguageProvider";

export default function Footer() {
  const t = useT();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo" dir="ltr">
            <span className="accent">&lt;</span>
            MMS
            <span className="accent">/&gt;</span>
            <div className="footer-tagline">{t.footer.tagline}</div>
          </div>

          <div className="footer-links">
            <a href="mailto:mazenmostafa2022@gmail.com">{t.footer.email}</a>

            <a
              href="https://wa.me/201142330408"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>

            <a
              href="https://linkedin.com/in/mazen-mostafa-353102225"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/mazenfarht"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>

          <div className="footer-copy">{t.footer.copy}</div>
        </div>
      </div>
    </footer>
  );
}
