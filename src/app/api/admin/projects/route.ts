import { NextResponse } from "next/server";
import { isAnalyticsAdmin } from "@/lib/analytics-admin";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAnalyticsAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { data, error } = await supabaseAdmin
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("SUPABASE PROJECTS ERROR:", error);

    return NextResponse.json(
      {
        error: "Could not load projects.",
        details: error.message,
        code: error.code,
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ projects: data });
}

export async function POST(request: Request) {
  if (!(await isAnalyticsAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const requiredFields = ["title", "slug", "short_description"];

  for (const field of requiredFields) {
    if (typeof body[field] !== "string" || !body[field].trim()) {
      return NextResponse.json(
        { error: `${field} is required.` },
        { status: 400 }
      );
    }
  }

  if (
    body.status !== undefined &&
    !["draft", "published"].includes(String(body.status))
  ) {
    return NextResponse.json(
      { error: "Invalid project status." },
      { status: 400 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from("projects")
    .insert({
      ...body,
      title: String(body.title).trim(),
      slug: String(body.slug).trim(),
      short_description: String(body.short_description).trim(),
    })
    .select()
    .single();

  if (error) {
    console.error("Projects POST error:", error);

    return NextResponse.json(
      {
        error:
          error.code === "23505"
            ? "This project slug already exists."
            : "Could not create project.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ project: data }, { status: 201 });
}
