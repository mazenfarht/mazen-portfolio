"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "./analytics.module.css";

type AnalyticsData = {
  summary: [number, number, number, number];
  pages: [string, number][];
  daily: [string, number, number][];
  recent: [
    string,
    string,
    string,
    string | null,
    string | null,
    string | null,
    string | null,
    string | null
  ][];
  updatedAt: string;
};

function number(value: unknown) {
  return Number(value || 0).toLocaleString();
}

function eventLabel(event: string) {
  const labels: Record<string, string> = {
    "$pageview": "Page view",
    "$autocapture": "Click / interaction",
    section_viewed: "Section viewed",
    whatsapp_clicked: "WhatsApp click",
    project_opened: "Project opened",
    contact_form_submitted: "Contact form submitted",
  };
  return labels[event] || event;
}

export default function AnalyticsPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<AnalyticsData | null>(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/analytics", {
        cache: "no-store",
      });
      const result = await response.json();

      if (response.status === 401) {
        setAuthenticated(false);
        setData(null);
        return;
      }
      if (!response.ok) throw new Error(result.error || "Unable to load analytics.");

      setAuthenticated(true);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAnalytics();
  }, [loadAnalytics]);

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/admin/analytics/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Login failed.");
      setPassword("");
      setAuthenticated(true);
      await loadAnalytics();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/analytics/logout", { method: "POST" });
    setAuthenticated(false);
    setData(null);
  }

  if (!authenticated) {
    return (
      <main className={styles.loginPage}>
        <form className={styles.loginCard} onSubmit={login}>
          <div className={styles.eyebrow}>MMS / PRIVATE AREA</div>
          <h1>Analytics <span>Dashboard</span></h1>
          <p>Enter your admin password to view website activity.</p>
          <label htmlFor="analytics-password">Admin password</label>
          <input
            id="analytics-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          {error && <div className={styles.error}>{error}</div>}
          <button disabled={loading}>
            {loading ? "Please wait..." : "Open dashboard"}
          </button>
          <a href="/">← Back to portfolio</a>
        </form>
      </main>
    );
  }

  const [pageviews, visitors, sessions, clicks] = data?.summary || [0, 0, 0, 0];
  const maxViews = Math.max(1, ...(data?.daily || []).map((row) => Number(row[1])));

  return (
    <main className={styles.dashboard}>
      <header className={styles.header}>
        <div>
          <div className={styles.eyebrow}>MMS / WEBSITE INTELLIGENCE</div>
          <h1>Analytics <span>Overview</span></h1>
          <p>Real visitor activity · Last 30 days</p>
        </div>
        <div className={styles.headerActions}>
          <button onClick={() => void loadAnalytics()} disabled={loading}>
            {loading ? "Refreshing..." : "↻ Refresh"}
          </button>
          <button className={styles.secondaryButton} onClick={logout}>Log out</button>
        </div>
      </header>

      {error && <div className={styles.error}>{error}</div>}

      <section className={styles.stats}>
        {[
          ["Visitors", visitors, "Unique visitors"],
          ["Page views", pageviews, "Pages opened"],
          ["Sessions", sessions, "Browsing sessions"],
          ["Tracked clicks", clicks, "Autocaptured interactions"],
        ].map(([label, value, hint]) => (
          <article className={styles.statCard} key={String(label)}>
            <span>{label}</span>
            <strong>{number(value)}</strong>
            <small>{hint}</small>
          </article>
        ))}
      </section>

      <section className={styles.contentGrid}>
        <article className={styles.panel}>
          <div className={styles.panelHeading}>
            <div><h2>Traffic activity</h2><p>Daily page views</p></div>
            <span>30 DAYS</span>
          </div>
          <div className={styles.chart}>
            {(data?.daily || []).map((row) => (
              <div className={styles.barColumn} key={String(row[0])} title={`${row[0]}: ${row[1]} views`}>
                <div
                  className={styles.bar}
                  style={{ height: `${Math.max(3, (Number(row[1]) / maxViews) * 100)}%` }}
                />
                <small>{String(row[0]).slice(5)}</small>
              </div>
            ))}
            {!data?.daily?.length && <p className={styles.empty}>No traffic data yet.</p>}
          </div>
        </article>

        <article className={styles.panel}>
          <div className={styles.panelHeading}>
            <div><h2>Top pages</h2><p>Most visited pages</p></div>
          </div>
          <div className={styles.pageList}>
            {(data?.pages || []).map((row) => (
              <div className={styles.pageRow} key={String(row[0])}>
                <span title={String(row[0])}>{String(row[0])}</span>
                <strong>{number(row[1])}</strong>
              </div>
            ))}
            {!data?.pages?.length && <p className={styles.empty}>No page views recorded yet.</p>}
          </div>
        </article>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div><h2>Recent visitor activity</h2><p>Latest page views and interactions</p></div>
          <span>LIVE DATA · REFRESH TO UPDATE</span>
        </div>
        <div className={styles.tableWrap}>
          <table>
            <thead><tr><th>Event</th><th>Page / Element</th><th>Visitor ID</th><th>Time</th></tr></thead>
            <tbody>
              {(data?.recent || []).map((row, index) => (
                <tr key={`${row[0]}-${row[1]}-${index}`}>
                  <td><span className={styles.event}>{eventLabel(row[1])}</span></td>
                  <td>
                    <strong>{row[5] || row[3] || row[4] || "—"}</strong>
                    <small>{row[3] || row[4] || ""}</small>
                  </td>
                  <td><code>{String(row[2]).slice(0, 12)}…</code></td>
                  <td>{new Date(row[0]).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!data?.recent?.length && <p className={styles.empty}>No activity recorded yet.</p>}
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Private analytics · Anonymous visitor identifiers</span>
        <span>Updated: {data?.updatedAt ? new Date(data.updatedAt).toLocaleTimeString() : "—"}</span>
      </footer>
    </main>
  );
}
