import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Task B6 — Local runtime store.
 * Server-only module. Persists mock data to .runtime-store/store.json
 * (gitignored). Falls back to in-memory Map on read/write failure
 * (e.g. serverless deployment).
 */

export interface CartItem {
  auctionId: string;
  qty: number;
  addedAt: string;
}

export interface WishlistItem {
  auctionId: string;
  addedAt: string;
}

export interface BidRecord {
  bidder: string;
  amount: number;
  time: string;
}

export interface OrderRecord {
  id: string;
  items: CartItem[];
  total: number;
  shipping: { name: string; address: string; city: string; pincode: string };
  status: "processing" | "paid" | "shipped";
  trackingToken: string;
  createdAt: string;
}

export interface SellerRecord {
  id: string;
  storeName: string;
  sellerName: string;
  email: string;
  phone: string;
  pan: string;
  gst: string;
  bankStatement: string;
  status: "pending" | "approved" | "rejected" | "flagged";
  submittedAt: string;
  notes: string;
}

export interface DisputeRecord {
  id: string;
  type: "authenticity" | "not_as_described" | "shipping" | "other";
  orderId: string;
  itemName: string;
  buyer: string;
  seller: string;
  amount: number;
  status: "open" | "in_review" | "resolved" | "escalated";
  openedAt: string;
  sla: number;
  decision: "refund_buyer" | "release_seller" | "partial" | null;
  notes: string;
}

export interface AuditEntry {
  action: string;
  admin: string;
  target: string;
  timestamp: string;
}

export interface WarehouseInspection {
  id: string;
  orderId: string;
  auctionId: string;
  status: "pending" | "authenticated" | "failed";
  scannedAt: string | null;
  checklist: Record<string, boolean>;
  failureReason: string | null;
  coaId: string | null;
}

export interface NotificationRecord {
  id: string;
  event: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface ShipmentRecord {
  awb: string;
  type: "inbound" | "outbound" | "rto";
  orderId: string;
  status: "label_created" | "picked_up" | "in_transit" | "delivered";
  carrier: string;
  trackingUrl: string;
  createdAt: string;
}

export interface UserRecord {
  userId: string;
  name: string;
  email: string;
  phone?: string;
  tier: "Insider" | "Curator" | "Vault";
  isSeller: boolean;
  createdAt: string;
}

export interface ProxyBidRecord {
  auctionId: string;
  userId: string;
  maxBid: number;
  active: boolean;
  createdAt: string;
}

export interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface Store {
  cart: CartItem[];
  wishlist: WishlistItem[];
  bids: Record<string, BidRecord[]>;
  orders: OrderRecord[];
  session: { userId: string; name: string; tier: "Insider" | "Curator" | "Vault"; isSeller: boolean };
  users: UserRecord[];
  wallet: { balance: number; currency: string; transactions: WalletTransaction[] };
  proxyBids: ProxyBidRecord[];
  contactMessages: ContactMessageRecord[];
  notifications: NotificationRecord[];
  admin: {
    sellers: SellerRecord[];
    disputes: DisputeRecord[];
    auditLog: AuditEntry[];
  };
  warehouse: {
    inspections: WarehouseInspection[];
    shipments: ShipmentRecord[];
  };
}

export interface WalletTransaction {
  id: string;
  type: "credit" | "debit" | "bid_hold" | "bid_release";
  amount: number;
  description: string;
  createdAt: string;
}

const EMPTY_STORE: Store = {
  cart: [],
  wishlist: [],
  bids: {},
  orders: [],
  session: { userId: "demo-user-001", name: "Demo Collector", tier: "Curator", isSeller: true },
  users: [
    {
      userId: "demo-user-001",
      name: "Demo Collector",
      email: "demo@hype.in",
      phone: "+91 98765 43210",
      tier: "Curator",
      isSeller: true,
      createdAt: "2026-01-15T10:00:00Z",
    },
  ],
  wallet: {
    balance: 500000,
    currency: "INR",
    transactions: [
      {
        id: "wtx-001",
        type: "credit",
        amount: 500000,
        description: "Welcome credit",
        createdAt: "2026-01-15T10:00:00Z",
      },
    ],
  },
  proxyBids: [],
  contactMessages: [],
  notifications: [],
  admin: {
    sellers: [
      { id: "sel-001", storeName: "SoleHeaven India", sellerName: "Rahul K.", email: "rahul@soleheaven.in", phone: "+91 98765 43210", pan: "ABCDE1234F", gst: "29ABCDE1234F1Z5", bankStatement: "stmt-sel-001.pdf", status: "pending", submittedAt: "2026-06-18T10:30:00Z", notes: "" },
      { id: "sel-002", storeName: "KickStreet", sellerName: "Priya S.", email: "priya@kickstreet.in", phone: "+91 87654 32109", pan: "FGHIJ5678K", gst: "29FGHIJ5678K1Z6", bankStatement: "stmt-sel-002.pdf", status: "approved", submittedAt: "2026-06-15T08:00:00Z", notes: "Verified — all docs match" },
      { id: "sel-003", storeName: "ResellClub India", sellerName: "Arun M.", email: "arun@resellclub.in", phone: "+91 76543 21098", pan: "KLMNO9012P", gst: "29KLMNO9012P1Z7", bankStatement: "stmt-sel-003.pdf", status: "flagged", submittedAt: "2026-06-10T14:00:00Z", notes: "PAN mismatch with bank record" },
      { id: "sel-004", storeName: "DropZone Sneakers", sellerName: "Neha G.", email: "neha@dropzone.in", phone: "+91 65432 10987", pan: "PQRST3456U", gst: "29PQRST3456U1Z8", bankStatement: "stmt-sel-004.pdf", status: "rejected", submittedAt: "2026-06-05T11:00:00Z", notes: "Incomplete documentation" },
      { id: "sel-005", storeName: "UrbanKicks", sellerName: "Vikram J.", email: "vikram@urbankicks.in", phone: "+91 54321 09876", pan: "UVWXY7890Z", gst: "29UVWXY7890Z1Z9", bankStatement: "stmt-sel-005.pdf", status: "pending", submittedAt: "2026-06-19T09:15:00Z", notes: "" },
    ],
    disputes: [
      { id: "dsp-001", type: "authenticity", orderId: "ORD-001", itemName: "Air Jordan 1 Retro High OG 'Mocha'", buyer: "Ankit P.", seller: "SoleHeaven India", amount: 18500, status: "open", openedAt: "2026-06-19T10:00:00Z", sla: 48, decision: null, notes: "Buyer claims stitching irregular" },
      { id: "dsp-002", type: "shipping", orderId: "ORD-003", itemName: "Yeezy 350 V2 Beluga", buyer: "Sneha R.", seller: "KickStreet", amount: 25200, status: "in_review", openedAt: "2026-06-17T14:30:00Z", sla: 48, decision: null, notes: "Package arrived damaged — photos submitted" },
      { id: "dsp-003", type: "not_as_described", orderId: "ORD-005", itemName: "Supreme Box Logo Hoodie", buyer: "Rohit D.", seller: "ResellClub India", amount: 31000, status: "resolved", openedAt: "2026-06-10T09:00:00Z", sla: 72, decision: "refund_buyer", notes: "Condition mismatch — refund approved" },
      { id: "dsp-004", type: "other", orderId: "ORD-007", itemName: "Off-White Air Jordan 1", buyer: "Divya K.", seller: "UrbanKicks", amount: 83200, status: "escalated", openedAt: "2026-06-14T16:00:00Z", sla: 72, decision: null, notes: "Escalated to senior team — dispute over authenticity cert" },
    ],
    auditLog: [
      { action: "KYC Approved", admin: "Admin", target: "KickStreet (Priya S.)", timestamp: "2026-06-15T08:30:00Z" },
      { action: "Dispute Resolved", admin: "Admin", target: "ORD-005 (Supreme Box Logo)", timestamp: "2026-06-14T11:00:00Z" },
      { action: "Catalog Item Removed", admin: "Admin", target: "Nike Dunk Low (ax-004)", timestamp: "2026-06-13T15:00:00Z" },
      { action: "KYC Rejected", admin: "Admin", target: "DropZone Sneakers (Neha G.)", timestamp: "2026-06-12T10:00:00Z" },
    ],
  },
  warehouse: {
    inspections: [],
    shipments: [],
  },
};

const STORE_PATH = path.join(process.cwd(), ".runtime-store", "store.json");

// In-memory fallback (only used if filesystem is unavailable)
let memory: Store | null = null;

async function ensureDir(): Promise<boolean> {
  try {
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    return true;
  } catch {
    return false;
  }
}

export async function readStore(): Promise<Store> {
  if (memory) return memory;
  const canWrite = await ensureDir();
  if (!canWrite) {
    memory = { ...EMPTY_STORE };
    return memory;
  }
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<Store>;
    memory = { ...EMPTY_STORE, ...parsed };
    return memory;
  } catch {
    // No file yet — return fresh empty store but don't persist to memory
    // until something is written.
    return { ...EMPTY_STORE };
  }
}

export async function writeStore(next: Store): Promise<void> {
  memory = next;
  const canWrite = await ensureDir();
  if (!canWrite) return;
  try {
    await fs.writeFile(STORE_PATH, JSON.stringify(next, null, 2), "utf-8");
  } catch {
    // Silently keep in-memory copy if filesystem fails
  }
}

export async function updateStore<K extends keyof Store>(
  key: K,
  fn: (current: Store[K]) => Store[K],
): Promise<Store[K]> {
  const store = await readStore();
  const next = { ...store, [key]: fn(store[key]) };
  await writeStore(next);
  return next[key];
}

export function emptyStore(): Store {
  return JSON.parse(JSON.stringify(EMPTY_STORE));
}