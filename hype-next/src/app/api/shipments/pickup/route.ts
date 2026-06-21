import { NextRequest, NextResponse } from "next/server";
import { updateStore, type ShipmentRecord } from "@/lib/runtime-store";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (
    !body ||
    typeof body.sellerId !== "string" ||
    !Array.isArray(body.items) ||
    typeof body.pickupAddress !== "string" ||
    typeof body.destinationWarehouse !== "string"
  ) {
    return NextResponse.json({ error: "sellerId, items[], pickupAddress, and destinationWarehouse required" }, { status: 400 });
  }

  const awb = `HYPE-IN-${String(Math.floor(100000 + Math.random() * 900000))}`;

  await updateStore("warehouse", (current) => {
    const record: ShipmentRecord = {
      awb,
      type: "inbound",
      orderId: body.sellerId,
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
    { awb, labelUrl: "#", carrier: "Delhivery", status: "label_created" },
    { status: 201 },
  );
}
