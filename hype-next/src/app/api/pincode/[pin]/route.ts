import { NextRequest, NextResponse } from "next/server";

/**
 * GET /api/pincode/[pin]
 *
 * Server-side proxy for the Indian Department of Posts PIN code lookup API
 * (https://api.postalpincode.in). Browser calls to that endpoint are blocked
 * by CORS, so we proxy through this route and add a short in-memory cache to
 * avoid hammering the upstream on repeated lookups.
 *
 * Response shape (success):
 *   {
 *     "status": "success",
 *     "pincode": "560001",
 *     "district": "Bangalore",
 *     "state": "Karnataka",
 *     "region": "Bangalore HQ",
 *     "block": "Bangalore North",
 *     "postOffices": [{ "name": "...", "branchType": "...", "deliveryStatus": "..." }]
 *   }
 *
 * Response shape (not found / invalid):
 *   { "status": "not_found", "message": "..." }
 */

// In-memory LRU-ish cache (survives for the lifetime of the serverless invocation
// or the dev process). Keyed by PIN. Entries expire after 24h.
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const cache = new Map<
  string,
  { fetchedAt: number; payload: PincodePayload | { status: "not_found"; message: string } }
>();

interface PostOffice {
  Name: string;
  BranchType: string;
  DeliveryStatus: string;
  Circle: string;
  District: string;
  Division: string;
  Region: string;
  Block: string;
  State: string;
  Country: string;
  Pincode: string;
}

interface PincodePayload {
  status: "success";
  pincode: string;
  district: string;
  state: string;
  region: string;
  block: string;
  postOffices: { name: string; branchType: string; deliveryStatus: string }[];
}

const VALID_PIN = /^[1-9][0-9]{5}$/;

export async function GET(
  _req: NextRequest,
  { params }: { params: { pin: string } },
) {
  const pin = (params.pin ?? "").trim();

  if (!VALID_PIN.test(pin)) {
    return NextResponse.json(
      { status: "error", message: "PIN code must be 6 digits and cannot start with 0." },
      { status: 400 },
    );
  }

  // Cache hit?
  const cached = cache.get(pin);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return NextResponse.json(cached.payload, { status: 200 });
  }

  try {
    const upstream = await fetch(`https://api.postalpincode.in/pincode/${pin}`, {
      headers: { Accept: "application/json" },
      // Don't keep the connection alive — the upstream is slow to close.
      signal: AbortSignal.timeout(6000),
    });

    if (!upstream.ok) {
      const body: { status: "error"; message: string } = {
        status: "error",
        message: `Upstream returned ${upstream.status}`,
      };
      return NextResponse.json(body, { status: 502 });
    }

    const data = (await upstream.json()) as Array<{
      Message: string;
      Status: string;
      PostOffice: PostOffice[] | null;
    }>;

    const first = data[0];
    if (!first || first.Status !== "Success" || !first.PostOffice || first.PostOffice.length === 0) {
      const notFound: { status: "not_found"; message: string } = {
        status: "not_found",
        message: first?.Message ?? "No post offices found for this PIN code.",
      };
      cache.set(pin, { fetchedAt: Date.now(), payload: notFound });
      return NextResponse.json(notFound, { status: 404 });
    }

    // Prefer a Delivery-status Head Post Office for the canonical district/state,
    // falling back to the first entry. The API returns multiple Post Offices
    // per PIN — they share District/State but differ in Block/Region.
    const primary =
      first.PostOffice.find((p) => p.DeliveryStatus === "Delivery") ?? first.PostOffice[0];

    const payload: PincodePayload = {
      status: "success",
      pincode: pin,
      district: primary.District,
      state: primary.State,
      region: primary.Region,
      block: primary.Block && primary.Block !== "NA" ? primary.Block : primary.District,
      postOffices: first.PostOffice.slice(0, 8).map((p) => ({
        name: p.Name.trim(),
        branchType: p.BranchType,
        deliveryStatus: p.DeliveryStatus,
      })),
    };

    cache.set(pin, { fetchedAt: Date.now(), payload });
    return NextResponse.json(payload, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { status: "error", message: `PIN lookup failed: ${message}` },
      { status: 500 },
    );
  }
}

// Always run dynamically — this route is a network proxy.
export const dynamic = "force-dynamic";
