import { NextRequest, NextResponse } from "next/server";
import { readStore, updateStore } from "@/lib/runtime-store";
import { AUCTIONS } from "@/lib/mock-data";

/**
 * Task B6 — Mock /api/cart endpoint.
 * GET: list cart items
 * POST: add item { auctionId, qty? }
 * PATCH: bulk update { items: CartItem[] }
 * DELETE: clear cart
 *
 * Items are validated against AUCTIONS — invalid IDs return 400.
 * Persistence: .runtime-store/store.json (gitignored).
 */

export async function GET() {
  const store = await readStore();
  // Enrich with current auction data so clients don't need a second fetch
  const enriched = store.cart.map((item) => {
    const auction = AUCTIONS.find((a) => a.id === item.auctionId);
    return auction
      ? { ...item, auction: { id: auction.id, name: auction.name, brand: auction.brand, imageUrl: auction.imageUrl, currentBid: auction.currentBid } }
      : item;
  });
  return NextResponse.json({ items: enriched, count: enriched.length });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.auctionId !== "string") {
    return NextResponse.json({ error: "auctionId required" }, { status: 400 });
  }
  const auction = AUCTIONS.find((a) => a.id === body.auctionId);
  if (!auction) {
    return NextResponse.json({ error: "auction not found" }, { status: 404 });
  }

  const qty = typeof body.qty === "number" && body.qty > 0 ? Math.min(body.qty, 99) : 1;

  const items = await updateStore("cart", (current) => {
    const existing = current.find((c) => c.auctionId === body.auctionId);
    if (existing) {
      return current.map((c) =>
        c.auctionId === body.auctionId ? { ...c, qty: Math.min(c.qty + qty, 99) } : c,
      );
    }
    return [...current, { auctionId: body.auctionId, qty, addedAt: new Date().toISOString() }];
  });

  return NextResponse.json({ items, added: { auctionId: body.auctionId, qty } }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || !Array.isArray(body.items)) {
    return NextResponse.json({ error: "items array required" }, { status: 400 });
  }
  const items = await updateStore("cart", () => body.items);
  return NextResponse.json({ items });
}

export async function DELETE() {
  const items = await updateStore("cart", () => []);
  return NextResponse.json({ items, cleared: true });
}