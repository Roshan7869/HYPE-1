import { NextResponse } from "next/server";
import { readStore } from "@/lib/runtime-store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ shipments: store.warehouse.shipments });
}
