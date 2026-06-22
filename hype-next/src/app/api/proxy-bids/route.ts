import { NextRequest, NextResponse } from "next/server";
import { readStore, updateStore, type ProxyBidRecord } from "@/lib/runtime-store";
import { AUCTIONS } from "@/lib/mock-data";

/**
 * GET /api/proxy-bids?auctionId=xxx
 * Returns the active proxy bid for the demo user on a given auction.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const auctionId = searchParams.get("auctionId");
  if (!auctionId) {
    return NextResponse.json({ error: "auctionId query param required" }, { status: 400 });
  }
  const store = await readStore();
  const proxy = store.proxyBids.find(
    (p) => p.auctionId === auctionId && p.userId === store.session.userId && p.active,
  );
  return NextResponse.json({ auctionId, proxy: proxy ?? null });
}

/**
 * POST /api/proxy-bids
 * Create or update a proxy bid (Set Max Bid).
 * Body: { auctionId: string, maxBid: number }
 * Validates maxBid against current bid + increment and wallet balance.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.auctionId !== "string" || typeof body.maxBid !== "number") {
    return NextResponse.json({ error: "auctionId and maxBid required" }, { status: 400 });
  }
  const auction = AUCTIONS.find((a) => a.id === body.auctionId);
  if (!auction) {
    return NextResponse.json({ error: "auction not found" }, { status: 404 });
  }
  const minNext = auction.currentBid + auction.minIncrement;
  if (body.maxBid < minNext) {
    return NextResponse.json(
      { error: `Max bid must be at least ${minNext.toLocaleString("en-IN")}`, minNext },
      { status: 400 },
    );
  }

  const store = await readStore();
  if (body.maxBid > store.wallet.balance) {
    return NextResponse.json(
      {
        error: `Insufficient wallet balance. Available: ${store.wallet.balance.toLocaleString("en-IN")}`,
        balance: store.wallet.balance,
      },
      { status: 400 },
    );
  }

  const record: ProxyBidRecord = {
    auctionId: body.auctionId,
    userId: store.session.userId,
    maxBid: body.maxBid,
    active: true,
    createdAt: new Date().toISOString(),
  };

  const proxyBids = await updateStore("proxyBids", (existing) => {
    const filtered = existing.filter(
      (p) => !(p.auctionId === body.auctionId && p.userId === record.userId),
    );
    return [record, ...filtered];
  });

  return NextResponse.json({ proxy: record, proxyBids }, { status: 201 });
}

/**
 * DELETE /api/proxy-bids?auctionId=xxx
 * Cancel an active proxy bid.
 */
export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const auctionId = searchParams.get("auctionId");
  if (!auctionId) {
    return NextResponse.json({ error: "auctionId query param required" }, { status: 400 });
  }

  const store = await readStore();
  const proxyBids = await updateStore("proxyBids", (existing) =>
    existing.map((p) =>
      p.auctionId === auctionId && p.userId === store.session.userId ? { ...p, active: false } : p,
    ),
  );

  return NextResponse.json({ ok: true, proxyBids });
}
