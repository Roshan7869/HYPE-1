import { NextResponse } from "next/server";
import { readStore } from "@/lib/runtime-store";
import { AUCTIONS } from "@/lib/mock-data";

/**
 * Task B6 — Mock /api/orders endpoint.
 * GET: list orders for current session
 */

export async function GET() {
  const store = await readStore();
  // Enrich orders with current auction data
  const enriched = store.orders.map((order) => ({
    ...order,
    items: order.items.map((item) => {
      const auction = AUCTIONS.find((a) => a.id === item.auctionId);
      return auction
        ? { ...item, auction: { id: auction.id, name: auction.name, brand: auction.brand, imageUrl: auction.imageUrl } }
        : item;
    }),
  }));
  return NextResponse.json({ orders: enriched });
}