import { NextRequest, NextResponse } from "next/server";
import { readStore, updateStore } from "@/lib/runtime-store";
import { AUCTIONS } from "@/lib/mock-data";

/**
 * Task B6 — Mock /api/wishlist endpoint.
 * GET: list
 * POST: add { auctionId }
 * DELETE: remove { auctionId }
 */

export async function GET() {
  const store = await readStore();
  const enriched = store.wishlist.map((item) => {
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
  if (!AUCTIONS.find((a) => a.id === body.auctionId)) {
    return NextResponse.json({ error: "auction not found" }, { status: 404 });
  }

  const items = await updateStore("wishlist", (current) => {
    if (current.some((c) => c.auctionId === body.auctionId)) return current;
    return [...current, { auctionId: body.auctionId, addedAt: new Date().toISOString() }];
  });
  return NextResponse.json({ items, added: body.auctionId }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.auctionId !== "string") {
    return NextResponse.json({ error: "auctionId required" }, { status: 400 });
  }
  const items = await updateStore("wishlist", (current) =>
    current.filter((c) => c.auctionId !== body.auctionId),
  );
  return NextResponse.json({ items, removed: body.auctionId });
}