import { NextRequest, NextResponse } from "next/server";
import { readStore, updateStore, type OrderRecord } from "@/lib/runtime-store";
import { AUCTIONS } from "@/lib/mock-data";

/**
 * Task B6 — Mock /api/checkout endpoint.
 * POST { items: CartItem[], shipping: {name, address, city, pincode} }
 * → { orderId, trackingToken, eta: '5-7 business days' }
 *
 * Simulates 1500ms payment processing latency.
 * Creates an OrderRecord in the store. Does NOT call Stripe.
 */

interface CheckoutBody {
  items: { auctionId: string; qty: number }[];
  shipping: { name: string; address: string; city: string; pincode: string };
  paymentMethod: "upi" | "card" | "netbanking" | "cod";
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as CheckoutBody | null;
  if (!body || !Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json({ error: "items array required" }, { status: 400 });
  }
  if (!body.shipping?.name || !body.shipping?.address || !body.shipping?.pincode) {
    return NextResponse.json({ error: "shipping details incomplete" }, { status: 400 });
  }

  // Validate every item still exists
  for (const item of body.items) {
    if (!AUCTIONS.find((a) => a.id === item.auctionId)) {
      return NextResponse.json({ error: `auction ${item.auctionId} not found` }, { status: 404 });
    }
  }

  // Calculate total
  const total = body.items.reduce((sum, item) => {
    const auction = AUCTIONS.find((a) => a.id === item.auctionId);
    return sum + (auction?.currentBid ?? 0) * item.qty;
  }, 0);

  // Simulate payment latency
  await new Promise((r) => setTimeout(r, 1500));

  const orderId = `HYP-${Date.now().toString(36).toUpperCase()}`;
  const trackingToken = `TRK${Math.random().toString(36).slice(2, 10).toUpperCase()}`;

  const order: OrderRecord = {
    id: orderId,
    items: body.items.map((item) => ({ ...item, addedAt: new Date().toISOString() })),
    total,
    shipping: body.shipping,
    status: body.paymentMethod === "cod" ? "processing" : "paid",
    trackingToken,
    createdAt: new Date().toISOString(),
  };

  await updateStore("orders", (current) => [order, ...current]);
  // Clear cart on successful checkout
  await updateStore("cart", () => []);

  return NextResponse.json(
    {
      orderId,
      trackingToken,
      eta: "5-7 business days",
      total,
      status: order.status,
    },
    { status: 201 },
  );
}

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ orders: store.orders });
}