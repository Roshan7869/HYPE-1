import { NextRequest, NextResponse } from "next/server";
import { updateStore, type ShipmentRecord } from "@/lib/runtime-store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (
    !body ||
    typeof body.orderId !== "string" ||
    typeof body.auctionId !== "string" ||
    typeof body.buyerAddress !== "string"
  ) {
    return NextResponse.json({ error: "orderId, auctionId, and buyerAddress required" }, { status: 400 });
  }

  const awb = `HYPE-OUT-${String(Math.floor(100000 + Math.random() * 900000))}`;

  await updateStore("warehouse", (current) => {
    const record: ShipmentRecord = {
      awb,
      type: "outbound",
      orderId: body.orderId,
      status: "label_created",
      carrier: "Shiprocket",
      trackingUrl: "#",
      createdAt: new Date().toISOString(),
    };
    return {
      ...current,
      shipments: [...current.shipments, record],
    };
  });

  return NextResponse.json(
    { awb, trackingUrl: "#", carrier: "Shiprocket", status: "label_created" },
    { status: 201 },
  );
}
