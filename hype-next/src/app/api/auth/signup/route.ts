import { NextRequest, NextResponse } from "next/server";
import { updateStore, type UserRecord } from "@/lib/runtime-store";

/**
 * POST /api/auth/signup
 * Mock-backed signup: persists a new user to the runtime store and sets the session.
 * Returns the new session user.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.email !== "string") {
    return NextResponse.json({ error: "name and email required" }, { status: 400 });
  }
  if (!body.name.trim() || !body.email.trim()) {
    return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
  }

  await new Promise((r) => setTimeout(r, 700));

  const userId = `user-${Date.now()}`;
  const newUser: UserRecord = {
    userId,
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    phone: typeof body.phone === "string" ? body.phone.trim() : undefined,
    tier: "Insider",
    isSeller: false,
    createdAt: new Date().toISOString(),
  };

  await updateStore("users", (users) => [...users, newUser]);

  const session = {
    userId,
    name: newUser.name,
    tier: newUser.tier,
    isSeller: newUser.isSeller,
  };
  await updateStore("session", () => session);

  return NextResponse.json({ user: session, isAuthenticated: true }, { status: 201 });
}
