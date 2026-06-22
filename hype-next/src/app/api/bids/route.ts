import { NextRequest, NextResponse } from "next/server";
import { readStore, updateStore, type BidRecord } from "@/lib/runtime-store";
import { AUCTIONS } from "@/lib/mock-data";

/**
 * Task B6 — Mock /api/bids endpoint.
 * GET ?auctionId=xxx → bid history for that auction
 * POST { auctionId, amount, bidder? } → place a bid
 *
 * Validation: amount must be >= currentBid + minIncrement.
 * Returns 400 if invalid, 200 with bid record on success.
 * Includes 750ms artificial latency to mimic real network.
 */

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const auctionId = searchParams.get("auctionId");
  if (!auctionId) {
    return NextResponse.json({ error: "auctionId query param required" }, { status: 400 });
  }
  const store = await readStore();
  const bids = store.bids[auctionId] ?? [];
  return NextResponse.json({ auctionId, bids });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.auctionId !== "string" || typeof body.amount !== "number") {
    return NextResponse.json({ error: "auctionId and amount required" }, { status: 400 });
  }
  const auction = AUCTIONS.find((a) => a.id === body.auctionId);
  if (!auction) {
    return NextResponse.json({ error: "auction not found" }, { status: 404 });
  }
  const minNext = auction.currentBid + auction.minIncrement;
  if (body.amount < minNext) {
    return NextResponse.json(
      { error: `Bid must be at least ₹${minNext.toLocaleString("en-IN")}`, minNext },
      { status: 400 },
    );
  }

  // Validate wallet balance
  const store = await readStore();
  if (body.amount > store.wallet.balance) {
    return NextResponse.json(
      {
        error: `Insufficient wallet balance. Available: ₹${store.wallet.balance.toLocaleString("en-IN")}`,
        balance: store.wallet.balance,
      },
      { status: 400 },
    );
  }

  // Simulate network latency
  await new Promise((r) => setTimeout(r, 750));

  const bidder =
    typeof body.bidder === "string" && body.bidder.length > 0
      ? body.bidder
      : `You · ${new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`;

  const record: BidRecord = {
    bidder,
    amount: body.amount,
    time: "Just now",
  };

  const bids = await updateStore("bids", (current) => {
    const existing = current[body.auctionId] ?? [];
    return {
      ...current,
      [body.auctionId]: [record, ...existing].slice(0, 50),
    };
  });

  return NextResponse.json(
    { auctionId: body.auctionId, bid: record, currentBid: body.amount, bids: bids[body.auctionId] ?? [] },
    { status: 201 },
  );
}