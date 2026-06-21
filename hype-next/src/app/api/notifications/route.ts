import { NextResponse } from "next/server";
import { readStore, updateStore, type NotificationRecord } from "@/lib/runtime-store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ notifications: store.notifications });
}

export async function POST(req: Request) {
  const { event, message } = await req.json();
  if (!event || !message) {
    return NextResponse.json({ error: "event and message required" }, { status: 400 });
  }

  const notification: NotificationRecord = {
    id: `notif-${Date.now()}`,
    event,
    message,
    read: false,
    createdAt: new Date().toISOString(),
  };

  await updateStore("notifications", (prev) => [notification, ...prev]);

  return NextResponse.json({ notification }, { status: 201 });
}

export async function PATCH(req: Request) {
  const { id } = await req.json();
  if (!id) {
    return NextResponse.json({ error: "id required" }, { status: 400 });
  }

  await updateStore("notifications", (prev) =>
    prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
  );

  return NextResponse.json({ ok: true });
}
