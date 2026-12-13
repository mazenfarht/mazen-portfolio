import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { isAnalyticsAdmin } from "@/lib/analytics-admin";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const allowedTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

export async function POST(request: Request) {
  if (!(await isAnalyticsAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Please select an image." },
      { status: 400 }
    );
  }

  const extension = allowedTypes[file.type];

  if (!extension) {
    return NextResponse.json(
      { error: "Only JPG, PNG, WEBP and AVIF images are allowed." },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "Image size must not exceed 5 MB." },
      { status: 400 }
    );
  }

  const filePath = `projects/${randomUUID()}.${extension}`;

  const { error } = await supabaseAdmin.storage
    .from("project-images")
    .upload(filePath, file, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (error) {
    console.error("Project image upload error:", error);

    return NextResponse.json(
      { error: "Could not upload image." },
      { status: 500 }
    );
  }

  const { data } = supabaseAdmin.storage
    .from("project-images")
    .getPublicUrl(filePath);

  return NextResponse.json({
    url: data.publicUrl,
    path: filePath,
  });
}
