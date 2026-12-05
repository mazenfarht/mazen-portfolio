"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

export default function AnalyticsProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

    if (!key || posthog.__loaded) return;

    posthog.init(key, {
      api_host:
        process.env.NEXT_PUBLIC_POSTHOG_HOST ||
        "https://us.i.posthog.com",
      autocapture: true,
      capture_pageview: "history_change",
      capture_pageleave: true,
      disable_session_recording: false,
      session_recording: {
        maskAllInputs: true,
        maskTextSelector: "[data-private]",
      },
    });

    // Track meaningful section views on the one-page portfolio.
    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || observed.has(entry.target)) continue;

          observed.add(entry.target);
          posthog.capture("section_viewed", {
            section_id: entry.target.id || "unnamed-section",
          });
        }
      },
      { threshold: 0.35 }
    );

    document.querySelectorAll("main section[id], body > section[id], section[id]").forEach(
      (section) => observer.observe(section)
    );

    return () => observer.disconnect();
  }, []);

  return <>{children}</>;
}
