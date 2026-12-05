# MMS Portfolio — Analytics Upgrade

This patch adds PostHog browser tracking and a password-protected dashboard at `/admin/analytics`.
It preserves the existing Google Analytics 4 integration in `src/app/layout.tsx`.

## 1) Install

```bash
npm install posthog-js
```

## 2) Add the provider to the existing layout

In `src/app/layout.tsx`:

- Add: `import AnalyticsProvider from "@/app/components/analytics/AnalyticsProvider";`
- Keep the existing `<GoogleAnalytics gaId="G-2J61KEK21M" />`.
- Change the body to:

```tsx
<body className="dark">
  <AnalyticsProvider>{children}</AnalyticsProvider>
</body>
```

Do not add a second `<body>` tag or remove the current metadata / Google verification / Google Analytics.

## 3) Configure PostHog

Create a PostHog project at https://posthog.com/ and copy its Project API Key (`phc_...`).
Create a Personal API Key with the `query:read` scope.
Find the numeric Project ID in the PostHog project settings.

Copy `.env.analytics.example` values into `.env.local` and replace every placeholder.
Generate a strong random `ANALYTICS_SESSION_SECRET` (32+ characters).
The personal API key, admin password and session secret are server-only. Never use `NEXT_PUBLIC_` for them.

For EU PostHog, use:
- `NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com`
- `POSTHOG_API_HOST=https://eu.posthog.com`

## 4) Deploy

Add the same environment variables to Vercel → Project → Settings → Environment Variables, then redeploy.

Dashboard:
`https://mazen-studio.vercel.app/admin/analytics`

## 5) Optional: track successful contact submissions

In `src/app/components/Contact.tsx`, add:

```tsx
import { trackEvent } from "@/lib/analytics";
```

Immediately after the successful `await window.emailjs.sendForm(...)`, add:

```tsx
trackEvent("contact_form_submitted", {
  project_type: projectType,
});
```

Do not send the visitor's name, email, phone number, or message to analytics.

## What it tracks

- Page views and page navigation
- Autocaptured clicks / element interactions
- Section visibility on the one-page portfolio
- Session replay (with input masking enabled)
- Optional successful contact form submissions
- Dashboard aggregates: visitors, page views, sessions, clicks, top pages, daily views, recent events

The dashboard uses anonymous PostHog distinct IDs. It does not reveal a visitor's real-world identity.
The dashboard refreshes on demand; it is not a continuously streaming live feed.
Session recordings and autocapture should be configured with the appropriate consent and privacy notice for the site's visitors.

## Important

The API route uses PostHog's Query API and requires a Personal API Key with `query:read`.
The code intentionally keeps that key on the server. Do not expose it to the browser.
