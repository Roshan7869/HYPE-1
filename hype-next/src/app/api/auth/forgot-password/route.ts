import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/auth/forgot-password
 * Mock-backed: accepts email, always returns 200 with a masked confirmation.
 * A real implementation would send a reset link via email (MSG91/Twilio/Resend).
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.email !== "string" || !body.email.trim()) {
    return NextResponse.json({ error: "email required" }, { status: 400 });
  }

  await new Promise((r) => setTimeout(r, 700));

  const email = body.email.trim().toLowerCase();
  const [localPart, domain] = email.split("@");
  const masked =
    localPart && domain
      ? `${localPart.slice(0, 2)}${"*".repeat(Math.max(localPart.length - 2, 1))}@${domain}`
      : email;

  return NextResponse.json({
    ok: true,
    message: `If an account exists for ${masked}, a reset link has been sent.`,
  });
}
