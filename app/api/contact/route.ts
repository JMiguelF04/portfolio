import { NextResponse, type NextRequest } from "next/server";

import {
  MIN_FILL_TIME_MS,
  normalizeContactInput,
  validateContactInput,
} from "@/lib/contact-validation";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_BODY_BYTES = 20_000;

// Best-effort, per-instance rate limit. On serverless hosts each instance keeps
// its own map, so this slows down abuse rather than guaranteeing a hard cap.
const recentSubmissions = new Map<string, number[]>();

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string, now: number) {
  const timestamps = (recentSubmissions.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  );

  if (timestamps.length >= RATE_LIMIT_MAX) {
    recentSubmissions.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  recentSubmissions.set(ip, timestamps);

  if (recentSubmissions.size > 5000) {
    for (const [key, times] of recentSubmissions) {
      if (times.every((time) => now - time >= RATE_LIMIT_WINDOW_MS)) {
        recentSubmissions.delete(key);
      }
    }
  }

  return false;
}

export async function POST(request: NextRequest) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Message is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid body");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const now = Date.now();

  // Honeypot: real visitors never see or fill the "website" field. Pretend
  // success so bots don't learn they were filtered.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || now - startedAt < MIN_FILL_TIME_MS) {
    return NextResponse.json({ ok: true });
  }

  if (isRateLimited(getClientIp(request), now)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const input = normalizeContactInput(body);
  const errors = validateContactInput(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please fix the highlighted fields.", errors }, { status: 422 });
  }

  try {
    await prisma.contactSubmission.create({
      data: {
        name: input.name,
        email: input.email,
        company: input.company || null,
        message: input.message,
      },
    });
  } catch (error) {
    console.error("Failed to save contact submission", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or email me directly." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
