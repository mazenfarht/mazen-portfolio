import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ANALYTICS_COOKIE = "mms_analytics_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 12;

function getSecret() {
  const secret = process.env.ANALYTICS_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ANALYTICS_SESSION_SECRET must be at least 32 characters.");
  }
  return secret;
}

function sign(expiresAt: string) {
  return createHmac("sha256", getSecret())
    .update(`mms-analytics:${expiresAt}`)
    .digest("hex");
}

export function createAnalyticsSession() {
  const expiresAt = String(
    Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS
  );
  return `${expiresAt}.${sign(expiresAt)}`;
}

export async function isAnalyticsAdmin() {
  const store = await cookies();
  const value = store.get(ANALYTICS_COOKIE)?.value;
  if (!value) return false;

  const [expiresAt, signature] = value.split(".");
  if (!expiresAt || !signature || !/^\d+$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;

  const expected = Buffer.from(sign(expiresAt), "hex");
  const received = Buffer.from(signature, "hex");

  return (
    expected.length === received.length &&
    timingSafeEqual(expected, received)
  );
}

export const analyticsSessionMaxAge = SESSION_DURATION_SECONDS;
