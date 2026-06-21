import { NextRequest, NextResponse } from "next/server";
import { updateStore } from "@/lib/runtime-store";
import { AUCTIONS } from "@/lib/mock-data";

/**
 * Task B6 — /api/cart/[itemId]
 * PATCH: update qty for single item { qty: number }
 * DELETE: remove item
 */

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ itemId: string }> },
) {
  const { itemId } = await params;
  const body = await req.json().catch(() => null);
  if (!body || typeof body.qty !== "number" || body.qty < 1) {
    return NextResponse.json({ error: "qty (>=1) required" }, { status: 400 });
  }
  if (!AUCTIONS.find((a) => a.id === itemId)) {
    return NextResponse.json({ error: "auction not found" }, { status: 404 });
  }

  const items = await updateStore("cart", (current) => {
    const exists = current.some((c) => c.auctionId === itemId);
    if (!exists) return current;
    return current.map((c) =>
      c.auctionId === itemId ? { ...c, qty: Math.min(body.qty, 99) } : c,
    );
  });
  return NextResponse.json({ items });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ itemId: string }> },
) {
  const { itemId } = await params;
  const items = await updateStore("cart", (current) =>
    current.filter((c) => c.auctionId !== itemId),
  );
  return NextResponse.json({ items, removed: itemId });
}