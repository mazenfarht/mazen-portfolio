export type ProjectStatus = "draft" | "published";

/** Columns used by the dashboard. The rest are added with the form (phase 2). */
export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  status: ProjectStatus;
  sort_order: number | null;
  created_at: string;
}
