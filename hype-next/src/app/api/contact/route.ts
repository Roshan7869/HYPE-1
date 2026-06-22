import { NextRequest, NextResponse } from "next/server";
import { updateStore, type ContactMessageRecord } from "@/lib/runtime-store";

/**
 * POST /api/contact
 * Persists a contact message to the runtime store (mock lead capture).
 * A real implementation would forward to Resend/Formspree/CRM.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.message !== "string"
  ) {
    return NextResponse.json({ error: "name, email, and message are required" }, { status: 400 });
  }
  if (!body.name.trim() || !body.email.trim() || !body.message.trim()) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  await new Promise((r) => setTimeout(r, 600));

  const record: ContactMessageRecord = {
    id: `msg-${Date.now()}`,
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    subject: typeof body.subject === "string" ? body.subject.trim() : "General enquiry",
    message: body.message.trim(),
    createdAt: new Date().toISOString(),
  };

  await updateStore("contactMessages", (msgs) => [record, ...msgs].slice(0, 100));

  return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
}
