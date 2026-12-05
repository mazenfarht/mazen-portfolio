import { NextResponse } from "next/server";
import { isAnalyticsAdmin } from "@/lib/analytics-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const queries = {
  summary: `
    SELECT
      countIf(event = '$pageview') AS pageviews,
      uniqExactIf(distinct_id, event = '$pageview') AS visitors,
      uniqExactIf(properties.$session_id, properties.$session_id != '') AS sessions,
      countIf(event = '$autocapture') AS clicks
    FROM events
    WHERE timestamp >= now() - INTERVAL 30 DAY
  `,
  pages: `
    SELECT
      ifNull(properties.$pathname, '/') AS path,
      count() AS views
    FROM events
    WHERE event = '$pageview'
      AND timestamp >= now() - INTERVAL 30 DAY
    GROUP BY path
    ORDER BY views DESC
    LIMIT 10
  `,
  daily: `
    SELECT
      toDate(timestamp) AS day,
      countIf(event = '$pageview') AS pageviews,
      uniqExactIf(distinct_id, event = '$pageview') AS visitors
    FROM events
    WHERE timestamp >= now() - INTERVAL 30 DAY
    GROUP BY day
    ORDER BY day ASC
    LIMIT 31
  `,
  recent: `
    SELECT
      timestamp,
      event,
      distinct_id,
      properties.$pathname AS pathname,
      properties.$current_url AS current_url,
      properties.$el_text AS element_text,
      properties.$el_tag_name AS element_tag,
      properties.$session_id AS session_id
    FROM events
    WHERE timestamp >= now() - INTERVAL 30 DAY
      AND event IN (
        '$pageview',
        '$autocapture',
        'section_viewed',
        'whatsapp_clicked',
        'project_opened',
        'contact_form_submitted'
      )
    ORDER BY timestamp DESC
    LIMIT 35
  `,
};

async function runQuery(
  host: string,
  projectId: string,
  apiKey: string,
  query: string,
  name: string
) {
  const response = await fetch(
    `${host}/api/projects/${encodeURIComponent(projectId)}/query/`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: { kind: "HogQLQuery", query },
        name,
      }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`PostHog query failed (${response.status}): ${details}`);
  }

  const data = await response.json();
  return Array.isArray(data.results) ? data.results : [];
}

export async function GET() {
  if (!(await isAnalyticsAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const projectId = process.env.POSTHOG_PROJECT_ID;
  const apiKey = process.env.POSTHOG_PERSONAL_API_KEY;
  const host = (
    process.env.POSTHOG_API_HOST || "https://us.posthog.com"
  ).replace(/\/$/, "");

  if (!projectId || !apiKey) {
    return NextResponse.json(
      { error: "PostHog server credentials are not configured." },
      { status: 503 }
    );
  }

  try {
    const [summary, pages, daily, recent] = await Promise.all([
      runQuery(host, projectId, apiKey, queries.summary, "MMS analytics summary"),
      runQuery(host, projectId, apiKey, queries.pages, "MMS top pages"),
      runQuery(host, projectId, apiKey, queries.daily, "MMS daily traffic"),
      runQuery(host, projectId, apiKey, queries.recent, "MMS recent activity"),
    ]);

    return NextResponse.json(
      {
        summary: summary[0] || [0, 0, 0, 0],
        pages,
        daily,
        recent,
        updatedAt: new Date().toISOString(),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Analytics dashboard error:", error);
    return NextResponse.json(
      { error: "Could not load analytics from PostHog. Check server logs and API permissions." },
      { status: 502 }
    );
  }
}
