import "server-only";

import { supabaseAdmin } from "@/lib/supabase-admin";
import type { Project } from "@/types/project";

/** Visitors only ever receive published projects. */
export async function getPublishedProjects(): Promise<Project[]> {
  const { data, error } = await supabaseAdmin
    .from("projects")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  // Throwing keeps the last good page online if Supabase is briefly down.
  if (error) throw new Error(`Could not load projects: ${error.message}`);
  return data as Project[];
}
