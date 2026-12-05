import posthog from "posthog-js";

export function trackEvent(
  event: string,
  properties?: Record<string, string | number | boolean | null>
) {
  if (typeof window === "undefined" || !posthog.__loaded) return;
  posthog.capture(event, properties);
}

export function trackWhatsAppClick(location: string) {
  trackEvent("whatsapp_clicked", { location });
}

export function trackProjectOpen(projectName: string) {
  trackEvent("project_opened", { project_name: projectName });
}
