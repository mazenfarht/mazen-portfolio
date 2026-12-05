import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import {
  ANALYTICS_COOKIE,
  analyticsSessionMaxAge,
  createAnalyticsSession,
} from "@/lib/analytics-admin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const configuredPassword = process.env.ANALYTICS_ADMIN_PASSWORD;

  if (!configuredPassword) {
    return NextResponse.json(
      { error: "Analytics admin password is not configured." },
      { status: 503 }
    );
  }

  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const submitted = Buffer.from(body.password || "");
  const expected = Buffer.from(configuredPassword);

  const valid =
    submitted.length === expected.length &&
    timingSafeEqual(submitted, expected);

  if (!valid) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(ANALYTICS_COOKIE, createAnalyticsSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: analyticsSessionMaxAge,
  });

  return response;
}
