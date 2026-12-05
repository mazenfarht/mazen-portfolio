"use client";

import { useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useT } from "../i18n/LanguageProvider";

export default function Hero() {
  const t = useT();
  const phrases = t.hero.phrases;
  const typedRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Typing Effect
  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    if (typedRef.current) typedRef.current.textContent = "";

    function type() {
      const el = typedRef.current;

      if (!el) return;

      const current = phrases[phraseIndex];

      if (isDeleting) {
        el.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        el.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === current.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 300;
      }

      timer = setTimeout(type, speed);
    }

    type();

    return () => {
      clearTimeout(timer);
    };
  }, [phrases]);

  // Matrix Background Effect
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();

    window.addEventListener("resize", resize);

    const cols = Math.floor(canvas.width / 18);
    const drops = Array(cols).fill(1);

    const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノ";

    const interval = setInterval(() => {
      ctx.fillStyle = "rgba(10, 10, 12, 0.04)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00e5a0";
      ctx.font = "12px Space Mono, monospace";

      drops.forEach((y, i) => {
        const c = chars[Math.floor(Math.random() * chars.length)];

        ctx.fillText(c, i * 18, y * 18);

        if (y * 18 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      });
    }, 60);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <canvas id="matrixCanvas" ref={canvasRef}></canvas>

        <div className="hero-grid"></div>
      </div>

      <div className="hero-content">
        <div className="hero-tag reveal">
          <span className="dot"></span>
          {t.hero.tag}
        </div>

        <h1 className="hero-name reveal">
          <span className="line1">{t.hero.name1}</span>

          <span className="line2">
            {t.hero.name2}
            <span className="accent">.</span>
          </span>
        </h1>

        <div className="hero-title reveal">
          <span className="typed-prefix">// </span>

          <span className="typed" id="typedText" ref={typedRef}></span>

          <span className="blink-cursor">_</span>
        </div>

        <p className="hero-desc reveal">
          {t.hero.descBefore}
          <strong>{t.hero.descStrong}</strong>
          {t.hero.descAfter}
        </p>

        <div className="hero-ctas reveal">
          <a href="#case-study" className="btn btn-primary btn-lg">
            {t.hero.ctaCaseStudy} <span className="btn-arrow">{t.common.arrow}</span>
          </a>

          <a
            href={`https://wa.me/201142330408?text=${encodeURIComponent(
              t.hero.waReview
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
          >
            {t.hero.ctaReview}
          </a>

          <a
            href="https://wa.me/201142330408"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost flex items-center gap-2"
          >
            <FaWhatsapp size={20} />
            {t.hero.whatsapp}
          </a>
        </div>

        <div className="hero-badges reveal">
          {t.hero.badges.map((badge, i) => (
            <span className="hero-badge" key={i}>
              {badge}
            </span>
          ))}
        </div>
      </div>

      <div className="hero-scroll">
        <span>{t.hero.scroll}</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
