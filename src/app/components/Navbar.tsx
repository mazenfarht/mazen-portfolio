"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LanguageProvider";
import { trackEvent } from "../../lib/analytics";

const LINKS = [
  { key: "services", href: "#services" },
  { key: "caseStudy", href: "#case-study" },
  { key: "projects", href: "#projects" },
  { key: "about", href: "#about" },
  { key: "contact", href: "#contact" },
] as const;

export default function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinksRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const navAnchors = document.querySelectorAll(".nav-links a");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navAnchors.forEach((a) => a.classList.remove("active"));
            const match = document.querySelector(
              `.nav-links a[href="#${entry.target.id}"]`
            );
            if (match) {
              match.classList.add("active");
            }
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((section) => obs.observe(section));
    return () => {
      obs.disconnect();
    };
  }, []);
  const closeMenu = () => {
    setMenuOpen(false);
  };
  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navbar = document.getElementById("navbar");
      const offset = navbar ? navbar.offsetHeight : 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
      closeMenu();
    }
  };
  const handleToggleLang = () => {
    trackEvent("language_changed", { language: lang === "ar" ? "en" : "ar" });
    toggleLang();
  };

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
      <div className="nav-inner">
        <a
          href="#hero"
          className="nav-logo"
          dir="ltr"
          onClick={(e) => handleAnchorClick(e, "#hero")}
        >
          <span className="accent">&lt;</span> MMS{" "}
          <span className="accent">/&gt;</span>
        </a>
        <ul
          className={`nav-links${menuOpen ? " open" : ""}`}
          id="navLinks"
          ref={navLinksRef}
        >
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
              >
                {t.nav[link.key]}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button
            type="button"
            className="lang-toggle"
            onClick={handleToggleLang}
            aria-label={t.nav.switchAria}
            lang={lang === "ar" ? "en" : "ar"}
          >
            {t.nav.switchLabel}
          </button>
          <a
            href="#contact"
            className="btn btn-primary btn-sm nav-cta-desktop"
            onClick={(e) => handleAnchorClick(e, "#contact")}
          >
            {t.nav.cta}
          </a>
          <button
            className={`hamburger${menuOpen ? " active" : ""}`}
            id="hamburger"
            aria-label={t.nav.menu}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span> <span></span> <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
