import { NextRequest, NextResponse } from "next/server";
import { readStore, updateStore } from "@/lib/runtime-store";

/**
 * POST /api/auth/login
 * Mock-backed login: accepts email + password, updates the session, returns user.
 * Any non-empty credentials succeed (demo mode). Real auth would verify a hash.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.email !== "string" || typeof body.password !== "string") {
    return NextResponse.json({ error: "email and password required" }, { status: 400 });
  }
  if (!body.email.trim() || !body.password.trim()) {
    return NextResponse.json({ error: "Please enter both email and password" }, { status: 400 });
  }

  // Simulate network latency
  await new Promise((r) => setTimeout(r, 600));

  const store = await readStore();
  // Match an existing user by email, or fall back to the demo user
  const existing = store.users.find(
    (u) => u.email.toLowerCase() === body.email.toLowerCase().trim(),
  );
  const name = existing?.name ?? body.email.split("@")[0]?.replace(/[._-]/g, " ") ?? "Collector";
  const tier = existing?.tier ?? "Insider";
  const isSeller = existing?.isSeller ?? false;
  const userId = existing?.userId ?? `user-${Date.now()}`;

  const session = { userId, name, tier, isSeller };

  await updateStore("session", () => session);

  return NextResponse.json({ user: session, isAuthenticated: true });
}
