import { NextRequest, NextResponse } from "next/server";
import { readStore, updateStore, type WalletTransaction } from "@/lib/runtime-store";

/**
 * GET /api/wallet
 * Returns the current wallet balance and recent transactions.
 */
export async function GET() {
  const store = await readStore();
  return NextResponse.json({
    balance: store.wallet.balance,
    currency: store.wallet.currency,
    transactions: store.wallet.transactions.slice(0, 20),
  });
}

/**
 * POST /api/wallet
 * Add funds (mock). Body: { amount: number }
 * Creates a credit transaction and updates the balance.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.amount !== "number" || body.amount <= 0) {
    return NextResponse.json({ error: "positive amount required" }, { status: 400 });
  }

  const tx: WalletTransaction = {
    id: `wtx-${Date.now()}`,
    type: "credit",
    amount: body.amount,
    description: "Added funds",
    createdAt: new Date().toISOString(),
  };

  const wallet = await updateStore("wallet", (w) => ({
    ...w,
    balance: w.balance + body.amount,
    transactions: [tx, ...w.transactions].slice(0, 50),
  }));

  return NextResponse.json({ balance: wallet.balance, transaction: tx }, { status: 201 });
}
