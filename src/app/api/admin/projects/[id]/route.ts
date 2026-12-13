import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAnalyticsAdmin } from "@/lib/analytics-admin";
import { parseProject } from "@/lib/project-input";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  if (!(await isAnalyticsAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;

  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const input = parseProject(body, true);
  if ("error" in input) {
    return NextResponse.json({ error: input.error }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from("projects")
    .update({ ...input.data, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Projects PATCH error:", error);

    return NextResponse.json(
      {
        error:
          error.code === "23505"
            ? "This project slug already exists."
            : "Could not update project.",
      },
      { status: 500 }
    );
  }

  revalidatePath("/");
  return NextResponse.json({ project: data });
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await isAnalyticsAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;

  const { error } = await supabaseAdmin.from("projects").delete().eq("id", id);

  if (error) {
    console.error("Projects DELETE error:", error);

    return NextResponse.json(
      { error: "Could not delete project." },
      { status: 500 }
    );
  }

  revalidatePath("/");
  return NextResponse.json({ success: true });
}
