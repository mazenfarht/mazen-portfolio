const TEXT = [
  "title", "title_ar", "slug", "short_description", "short_description_ar",
  "description", "description_ar", "cover_image", "category", "market",
  "live_url", "github_url", "status", "country_badge", "country_badge_ar",
  "type_badge", "type_badge_ar", "role_badge", "role_badge_ar",
  "image_alt", "image_label", "live_label",
];
const LISTS = ["gallery", "technologies", "features", "features_ar"];
const FLAGS = ["featured", "reverse_layout"];
const REQUIRED = ["title", "slug", "short_description"];

/** Keeps only known columns. `partial` is true for PATCH. */
export function parseProject(body: Record<string, unknown>, partial: boolean) {
  const data: Record<string, unknown> = {};

  for (const key of TEXT) {
    const value = body?.[key];
    if (typeof value === "string") data[key] = value.trim();
  }
  for (const key of LISTS) {
    const value = body?.[key];
    if (Array.isArray(value)) data[key] = value.map((v) => String(v).trim()).filter(Boolean);
  }
  for (const key of FLAGS) {
    if (typeof body?.[key] === "boolean") data[key] = body[key];
  }
  if (Number.isInteger(body?.sort_order)) data.sort_order = body.sort_order;

  for (const key of REQUIRED) {
    if ((!partial || key in data) && !data[key]) return { error: `${key} is required.` };
  }
  if ("slug" in data && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(data.slug))) {
    return { error: "Slug: lowercase English letters, numbers and hyphens only." };
  }
  if ("status" in data && !["draft", "published"].includes(String(data.status))) {
    return { error: "Invalid project status." };
  }
  for (const key of ["live_url", "github_url"]) {
    if (data[key] && !/^https?:\/\//i.test(String(data[key]))) {
      return { error: `${key} must start with http:// or https://` };
    }
  }
  return { data };
}
