import { NextRequest, NextResponse } from "next/server";
import { updateStore, type ShipmentRecord } from "@/lib/runtime-store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (
    !body ||
    typeof body.orderId !== "string" ||
    typeof body.sellerAddress !== "string" ||
    typeof body.failureReason !== "string"
  ) {
    return NextResponse.json({ error: "orderId, sellerAddress, and failureReason required" }, { status: 400 });
  }

  const awb = `HYPE-RTO-${String(Math.floor(100000 + Math.random() * 900000))}`;

  await updateStore("warehouse", (current) => {
    const record: ShipmentRecord = {
      awb,
      type: "rto",
      orderId: body.orderId,
      status: "label_created",
      carrier: "Delhivery",
      trackingUrl: "#",
      createdAt: new Date().toISOString(),
    };
    return {
      ...current,
      shipments: [...current.shipments, record],
    };
  });

  return NextResponse.json(
    { awb, carrier: "Delhivery", status: "label_created", reason: body.failureReason },
    { status: 201 },
  );
}
