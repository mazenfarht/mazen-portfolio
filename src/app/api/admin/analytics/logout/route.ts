import { NextResponse } from "next/server";
import { ANALYTICS_COOKIE } from "@/lib/analytics-admin";

export async function POST() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ANALYTICS_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
