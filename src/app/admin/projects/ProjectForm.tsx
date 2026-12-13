"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import type { Project, ProjectInput } from "@/types/project";
import base from "../analytics/analytics.module.css";
import styles from "./projects.module.css";

const EMPTY: ProjectInput = {
  title: "", title_ar: "", slug: "", short_description: "", short_description_ar: "",
  description: "", description_ar: "", cover_image: "", gallery: [], technologies: [],
  category: "website", market: "egypt", features: [], features_ar: [], live_url: "",
  github_url: "", featured: false, reverse_layout: false, status: "draft", sort_order: 0,
  country_badge: "", country_badge_ar: "", type_badge: "", type_badge_ar: "",
  role_badge: "", role_badge_ar: "", image_alt: "", image_label: "", live_label: "liveSite",
};

type StringKey = {
  [K in keyof ProjectInput]: ProjectInput[K] extends string | null ? K : never;
}[keyof ProjectInput];
type ListKey = "technologies" | "features" | "features_ar";

/** Old images live in /public and are stored as a bare file name. */
const src = (value: string) => (/^(https?:|\/)/.test(value) ? value : `/${value}`);

async function upload(file: File): Promise<string> {
  if (file.size > 4 * 1024 * 1024) throw new Error(`${file.name} is larger than 4 MB.`);
  const body = new FormData();
  body.append("file", file);
  const response = await fetch("/api/admin/projects/upload", { method: "POST", body });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Could not upload image.");
  return result.url;
}

export default function ProjectForm({ project, nextOrder, onClose, onSaved }: {
  project: Project | null;
  nextOrder: number;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<ProjectInput>(project ?? { ...EMPTY, sort_order: nextOrder });
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const set = <K extends keyof ProjectInput>(key: K, value: ProjectInput[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function run(label: string, action: () => Promise<void>) {
    setBusy(label);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy("");
    }
  }

  function save(event: React.FormEvent) {
    event.preventDefault();
    void run("Saving...", async () => {
      const response = await fetch(
        project ? `/api/admin/projects/${project.id}` : "/api/admin/projects",
        {
          method: project ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not save project.");
      onSaved();
    });
  }

  const text = (key: StringKey, label: string, extra: {
    area?: boolean; rtl?: boolean; required?: boolean; type?: string;
  } = {}) => {
    const props = {
      value: form[key] ?? "",
      required: extra.required,
      dir: extra.rtl ? "rtl" : "ltr",
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        set(key, e.target.value),
    };
    return (
      <label>
        {label}
        {extra.area ? <textarea rows={4} {...props} /> : <input type={extra.type} {...props} />}
      </label>
    );
  };

  const list = (key: ListKey, label: string, rtl = false) => (
    <label>
      {label} (one per line)
      <textarea rows={4} dir={rtl ? "rtl" : "ltr"} value={form[key].join("\n")}
        onChange={(e) => set(key, e.target.value.split("\n"))} />
    </label>
  );

  const choice = (key: "category" | "market" | "status" | "live_label", label: string, options: string[]) => (
    <label>
      {label}
      <select value={form[key] ?? ""} onChange={(e) => set(key, e.target.value as never)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );

  const flag = (key: "featured" | "reverse_layout", label: string) => (
    <label className={styles.check}>
      <input type="checkbox" checked={form[key]} onChange={(e) => set(key, e.target.checked)} />
      {label}
    </label>
  );

  return (
    <main className={base.dashboard}>
      <header className={base.header}>
        <h1>{project ? "Edit" : "Add"} <span>Project</span></h1>
        <div className={base.headerActions}>
          <button type="button" className={base.secondaryButton} onClick={onClose}
            disabled={!!busy}>Cancel</button>
        </div>
      </header>

      <form className={`${base.panel} ${styles.form}`} onSubmit={save}>
        {text("title", "Title (English)", { required: true })}
        {text("title_ar", "Title (Arabic)", { rtl: true })}
        {text("slug", "Slug (e.g. my-project)", { required: true })}
        <label>
          Sort order
          <input type="number" value={form.sort_order}
            onChange={(e) => set("sort_order", Math.trunc(Number(e.target.value)))} />
        </label>
        {text("short_description", "Short description (English)", { area: true, required: true })}
        {text("short_description_ar", "Short description (Arabic)", { area: true, rtl: true })}
        {text("description", "Full description (English)", { area: true })}
        {text("description_ar", "Full description (Arabic)", { area: true, rtl: true })}
        {list("features", "Features (English)")}
        {list("features_ar", "Features (Arabic)", true)}
        {list("technologies", "Technologies")}
        {choice("category", "Category", ["website", "ecommerce", "dashboard", "landing"])}
        {choice("market", "Market", ["egypt", "saudi", "switzerland", "other"])}
        {choice("status", "Status", ["draft", "published"])}
        {choice("live_label", "Live button", ["liveSite", "liveDemo", "demoSoon", "deploying"])}
        {text("country_badge", "Country badge (English)")}
        {text("country_badge_ar", "Country badge (Arabic)", { rtl: true })}
        {text("type_badge", "Type badge (English)")}
        {text("type_badge_ar", "Type badge (Arabic)", { rtl: true })}
        {text("role_badge", "Role badge (English)")}
        {text("role_badge_ar", "Role badge (Arabic)", { rtl: true })}
        {text("live_url", "Live website URL", { type: "url" })}
        {text("github_url", "GitHub URL", { type: "url" })}
        {text("image_alt", "Image alt text")}
        {text("image_label", "Image label")}
        {flag("featured", "Featured project")}
        {flag("reverse_layout", "Reverse card layout")}

        <label className={styles.wide}>
          Cover image (max 4 MB)
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={!!busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void run("Uploading...", async () => set("cover_image", await upload(file)));
              e.target.value = "";
            }} />
        </label>
        {form.cover_image && (
          <div className={`${styles.wide} ${styles.previews}`}>
            <figure>
              <img src={src(form.cover_image)} alt="Cover preview" />
              <button type="button" onClick={() => set("cover_image", "")}>Remove</button>
            </figure>
          </div>
        )}

        <label className={styles.wide}>
          Gallery images
          <input type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif"
            disabled={!!busy}
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              e.target.value = "";
              void run("Uploading...", async () => {
                for (const file of files) {
                  const url = await upload(file);
                  setForm((current) => ({ ...current, gallery: [...current.gallery, url] }));
                }
              });
            }} />
        </label>
        <div className={`${styles.wide} ${styles.previews}`}>
          {form.gallery.map((image) => (
            <figure key={image}>
              <img src={src(image)} alt="Gallery preview" />
              <button type="button"
                onClick={() => set("gallery", form.gallery.filter((i) => i !== image))}>
                Remove
              </button>
            </figure>
          ))}
        </div>

        {error && <div className={`${base.error} ${styles.wide}`} role="alert">{error}</div>}
        <button className={`${styles.save} ${styles.wide}`} disabled={!!busy}>
          {busy || "Save project"}
        </button>
      </form>
    </main>
  );
}
