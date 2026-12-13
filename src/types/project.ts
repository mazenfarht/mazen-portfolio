export type ProjectStatus = "draft" | "published";

type TextColumn =
  | "description" | "description_ar" | "cover_image" | "category" | "market"
  | "live_url" | "github_url" | "title_ar" | "short_description_ar"
  | "country_badge" | "country_badge_ar" | "type_badge" | "type_badge_ar"
  | "role_badge" | "role_badge_ar" | "image_alt" | "image_label";

export type ProjectInput = Record<TextColumn, string | null> & {
  title: string;
  slug: string;
  short_description: string;
  gallery: string[];
  technologies: string[];
  features: string[];
  features_ar: string[];
  featured: boolean;
  reverse_layout: boolean;
  status: ProjectStatus;
  sort_order: number;
  live_label: string;
};

export type Project = ProjectInput & {
  id: string;
  created_at: string;
  updated_at: string;
};
