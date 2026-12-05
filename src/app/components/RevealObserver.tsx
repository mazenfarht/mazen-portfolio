"use client";

import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const siblings = [
              ...entry.target.parentElement!.querySelectorAll(".reveal"),
            ];
            const idx = siblings.indexOf(entry.target as HTMLElement);
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, idx * 80);
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const watch = (el: Element) => {
      if (el.matches(".reveal:not(.visible)")) revealObs.observe(el);
      el.querySelectorAll(".reveal:not(.visible)").forEach((n) =>
        revealObs.observe(n)
      );
    };

    watch(document.body);

    // Elements React creates later (language switch, project filters, "load more")
    // would otherwise stay invisible, because they were never observed.
    const mutationObs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof Element) watch(node);
        });
      }
    });
    mutationObs.observe(document.body, { childList: true, subtree: true });

    return () => {
      revealObs.disconnect();
      mutationObs.disconnect();
    };
  }, []);

  return null;
}
