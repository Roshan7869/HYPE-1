import { NextRequest, NextResponse } from "next/server";
import { updateStore, type OrderRecord } from "@/lib/runtime-store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || body.event !== "payment.captured") {
    return NextResponse.json({ error: "Invalid event — expected payment.captured" }, { status: 400 });
  }
  if (
    typeof body.orderId !== "string" ||
    typeof body.paymentId !== "string" ||
    typeof body.amount !== "number" ||
    typeof body.signature !== "string"
  ) {
    return NextResponse.json({ error: "orderId, paymentId, amount, and signature required" }, { status: 400 });
  }

  // Mock HMAC verification
  if (body.signature.length < 8) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  await updateStore("orders", (current) => {
    return current.map((o) =>
      o.id === body.orderId ? ({ ...o, status: "paid" } as OrderRecord) : o,
    );
  });

  return NextResponse.json({ received: true, status: "paid" });
}
