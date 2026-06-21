import { NextResponse } from "next/server";
import { readStore } from "@/lib/runtime-store";

/**
 * Task B6 — Mock /api/auth/session endpoint.
 * GET: returns the current session. Always returns the demo user.
 * Real implementation would integrate NextAuth / Clerk / Auth0.
 */

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ user: store.session, isAuthenticated: true });
}