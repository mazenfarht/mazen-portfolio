"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Project, ProjectStatus } from "@/types/project";
import ProjectForm from "./ProjectForm";
import base from "../analytics/analytics.module.css";
import styles from "./projects.module.css";

async function api(url: string, init?: RequestInit) {
  const response = await fetch(url, {
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw Object.assign(new Error(result.error || "Something went wrong."), {
      status: response.status,
    });
  }
  return result;
}

export default function AdminProjectsPage() {
  const [auth, setAuth] = useState<"checking" | "in" | "out">("checking");
  const [password, setPassword] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | ProjectStatus>("all");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Project | "new" | null>(null);

  const fail = useCallback((err: unknown) => {
    if ((err as { status?: number }).status === 401) setAuth("out");
    setError(err instanceof Error ? err.message : "Something went wrong.");
  }, []);

  const load = useCallback(async () => {
    const result = await api("/api/admin/projects");
    setProjects(result.projects);
    setAuth("in");
  }, []);

  /** Runs one action at a time, then reloads so the list matches the database. */
  async function run(action: () => Promise<unknown>) {
    setBusy(true);
    setError("");
    try {
      await action();
      await load();
    } catch (err) {
      fail(err);
      await load().catch(() => {});
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    load().catch((err) => {
      setAuth("out");
      if (err.status !== 401) setError(err.message);
    });
  }, [load]);

  function login(event: React.FormEvent) {
    event.preventDefault();
    void run(async () => {
      await api("/api/admin/analytics/login", {
        method: "POST",
        body: JSON.stringify({ password }),
      });
      setPassword("");
    });
  }

  const patch = (id: string, body: Partial<Project>) =>
    api(`/api/admin/projects/${id}`, { method: "PATCH", body: JSON.stringify(body) });

  function move(index: number, step: -1 | 1) {
    const next = [...projects];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    setProjects(next);
    // Renumber from 1, saving only rows whose number changed.
    void run(async () => {
      for (const [i, project] of next.entries()) {
        if (project.sort_order !== i + 1) await patch(project.id, { sort_order: i + 1 });
      }
    });
  }

  function remove(project: Project) {
    if (!window.confirm(`Delete “${project.title}”? This cannot be undone.`)) return;
    void run(() => api(`/api/admin/projects/${project.id}`, { method: "DELETE" }));
  }

  if (auth === "checking") {
    return <main className={base.loginPage}>Loading projects…</main>;
  }

  if (auth === "out") {
    return (
      <main className={base.loginPage}>
        <form className={base.loginCard} onSubmit={login}>
          <div className={base.eyebrow}>MMS / PRIVATE AREA</div>
          <h1>Projects <span>Dashboard</span></h1>
          <p>Enter your admin password to manage projects.</p>
          <label htmlFor="admin-password">Admin password</label>
          <input id="admin-password" type="password" autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <div className={base.error}>{error}</div>}
          <button disabled={busy}>{busy ? "Please wait..." : "Open dashboard"}</button>
          <Link href="/">← Back to portfolio</Link>
        </form>
      </main>
    );
  }

  if (editing) {
    return (
      <ProjectForm
        project={editing === "new" ? null : editing}
        nextOrder={Math.max(0, ...projects.map((p) => p.sort_order ?? 0)) + 1}
        onClose={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          void run(async () => {});
        }}
      />
    );
  }

  const published = projects.filter((p) => p.status === "published").length;
  const query = search.trim().toLowerCase();
  const visible = projects.filter(
    (p) =>
      (filter === "all" || p.status === filter) &&
      `${p.title} ${p.slug}`.toLowerCase().includes(query)
  );
  const canReorder = filter === "all" && !query;

  return (
    <main className={base.dashboard}>
      <header className={base.header}>
        <div>
          <div className={base.eyebrow}>MMS / CONTENT</div>
          <h1>Projects <span>Overview</span></h1>
          <p>Manage what appears on your portfolio</p>
        </div>
        <div className={base.headerActions}>
          <button onClick={() => setEditing("new")} disabled={busy}>+ Add project</button>
          <button onClick={() => void run(async () => {})} disabled={busy}>↻ Refresh</button>
          <button className={base.secondaryButton} onClick={() =>
            void api("/api/admin/analytics/logout", { method: "POST" })
              .then(() => setAuth("out"))
              .catch(fail)
          }>Log out</button>
        </div>
      </header>

      {error && <div className={base.error} role="alert">{error}</div>}

      <section className={`${base.stats} ${styles.stats}`}>
        {[
          ["Total projects", projects.length],
          ["Published", published],
          ["Drafts", projects.length - published],
        ].map(([label, value]) => (
          <article className={base.statCard} key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </section>

      <section className={base.panel}>
        <div className={styles.toolbar}>
          <input type="search" placeholder="Search by title or slug" aria-label="Search projects"
            value={search} onChange={(e) => setSearch(e.target.value)} />
          <select aria-label="Filter by status" value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}>
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        {visible.map((project, index) => (
          <article className={styles.row} key={project.id}>
            <div className={styles.order}>
              <button aria-label={`Move ${project.title} up`} onClick={() => move(index, -1)}
                disabled={busy || !canReorder || index === 0}>↑</button>
              <button aria-label={`Move ${project.title} down`} onClick={() => move(index, 1)}
                disabled={busy || !canReorder || index === visible.length - 1}>↓</button>
            </div>
            <div className={styles.info}>
              <strong>{project.title}</strong>
              <small>/{project.slug}</small>
            </div>
            <select aria-label={`Status of ${project.title}`} value={project.status} disabled={busy}
              onChange={(e) => {
                const status = e.target.value as ProjectStatus;
                void run(() => patch(project.id, { status }));
              }}>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
            <button disabled={busy} onClick={() => setEditing(project)}>Edit</button>
            <button className={styles.delete} disabled={busy} onClick={() => remove(project)}>
              Delete
            </button>
          </article>
        ))}

        {!visible.length && (
          <p className={base.empty}>
            {projects.length ? "No projects match your search." : "No projects yet."}
          </p>
        )}
      </section>
    </main>
  );
}
