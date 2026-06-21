"use client";

import { useState, useEffect, useCallback } from "react";
import { Modal, MotionButton, SectionReveal, EmptyState } from "@/components/motion";
import {
  Truck,
  Package,
  MapPin,
  Clock,
  CheckCircle2,
  RefreshCw,
  Copy,
  Plus,
  X,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { cn } from "@/lib/utils";

interface Shipment {
  awb: string;
  type: "inbound" | "outbound" | "rto";
  orderId: string;
  status: "label_created" | "picked_up" | "in_transit" | "delivered";
  carrier: string;
  trackingUrl: string;
  createdAt: string;
}

const STATUS_META: Record<string, { label: string; color: string }> = {
  label_created: { label: "Label Created", color: "text-warning" },
  picked_up: { label: "Picked Up", color: "text-info" },
  in_transit: { label: "In Transit", color: "text-gold" },
  delivered: { label: "Delivered", color: "text-success" },
};

export default function LogisticsPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [copied, setCopied] = useState<string | null>(null);
  const [showForm, setShowForm] = useState<"inbound" | "outbound" | null>(null);
  const [formData, setFormData] = useState({ orderId: "", itemName: "", address: "" });
  const [creating, setCreating] = useState(false);

  const fetchShipments = useCallback(async () => {
    try {
      const res = await fetch("/api/shipments");
      const data = await res.json();
      setShipments(data.shipments ?? []);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchShipments();
  }, [fetchShipments]);

  const filtered = filter === "all" ? shipments : shipments.filter((s) => s.type === filter);

  const copyAWB = async (awb: string) => {
    try {
      await navigator.clipboard.writeText(awb);
      setCopied(awb);
      setTimeout(() => setCopied(null), 2000);
    } catch {}
  };

  const createShipment = async (type: "inbound" | "outbound") => {
    if (!formData.orderId || !formData.address) return;
    setCreating(true);
    try {
      const endpoint = type === "inbound" ? "/api/shipments/pickup" : "/api/shipments/dispatch";
      const body = type === "inbound"
        ? { sellerId: formData.orderId, items: [formData.itemName], pickupAddress: formData.address, destinationWarehouse: "HYPE Warehouse, Mumbai" }
        : { orderId: formData.orderId, auctionId: formData.itemName, buyerAddress: formData.address };

      await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      setFormData({ orderId: "", itemName: "", address: "" });
      setShowForm(null);
      await fetchShipments();
    } catch {
      // silently fail
    } finally {
      setCreating(false);
    }
  };

  const getItemName = (s: Shipment) => {
    const names: Record<string, string> = {
      "ORD-001": "Air Jordan 1 Retro High OG 'Mocha'",
      "ORD-002": "Yeezy 350 V2 Beluga",
      "ORD-003": "Off-White Air Jordan 1",
      "ORD-004": "Travis Scott Cactus Jack Hoodie",
      "ORD-005": "Supreme Box Logo Hoodie",
      "ORD-006": "Nike Dunk Low 'Panda'",
      "ORD-007": "Nike Dunk Low 'Panda'",
    };
    return names[s.orderId] ?? `Order ${s.orderId}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  return (
    <SectionReveal>
      <Breadcrumb
        crumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Logistics & Shipments" },
        ]}
      />

      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-disp text-hero font-extrabold tracking-tighter text-ink">
            Logistics
          </h1>
          <p className="max-w-prose text-base leading-relaxed text-muted">
            Track inbound consignments, outbound dispatches, and return-to-origin shipments.
          </p>
        </div>
        <div className="flex gap-2">
          <MotionButton
            onClick={() => setShowForm("inbound")}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold uppercase tracking-button text-cream-2 transition-all hover:bg-ink/80"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            Inbound
          </MotionButton>
          <MotionButton
            onClick={() => setShowForm("outbound")}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-gold px-5 text-sm font-bold uppercase tracking-button text-ink transition-all hover:bg-gold/90"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            Outbound
          </MotionButton>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2 border-b border-line pb-4">
        {[
          { key: "all", label: `All (${shipments.length})` },
          { key: "inbound", label: `Inbound (${shipments.filter((s) => s.type === "inbound").length})` },
          { key: "outbound", label: `Outbound (${shipments.filter((s) => s.type === "outbound").length})` },
          { key: "rto", label: `RTO (${shipments.filter((s) => s.type === "rto").length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97]",
              filter === tab.key
                ? "bg-ink text-cream-2"
                : "bg-cream-2 text-ink-muted hover:bg-cream-3",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Truck className="h-6 w-6" strokeWidth={1.6} />}
          title="No shipments found"
          description={
            shipments.length === 0
              ? "Create your first shipment using the buttons above."
              : "No shipments match this filter."
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((shipment, i) => (
            <SectionReveal
              key={shipment.awb}
              delay={i * 0.05}
              className="rounded-xl border border-line/50 bg-white p-5 transition-shadow hover:shadow-sm"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-cream-2">
                    <Package className="h-5 w-5 text-ink" strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-semibold text-ink">{getItemName(shipment)}</span>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-2xs font-bold uppercase tracking-eyebrow",
                          shipment.type === "inbound"
                            ? "border-info bg-info-subtle text-info"
                            : shipment.type === "rto"
                              ? "border-warning bg-warning-subtle text-warning"
                              : "border-success bg-success-subtle text-success",
                        )}
                      >
                        {shipment.type}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                      <span className="flex items-center gap-1">
                        <Copy className="h-3 w-3" strokeWidth={1.8} />
                        <button
                          onClick={() => copyAWB(shipment.awb)}
                          className="font-mono transition-all hover:text-ink active:scale-[0.97]"
                        >
                          {shipment.awb}
                        </button>
                        {copied === shipment.awb && (
                          <span className="text-success text-2xs">Copied!</span>
                        )}
                      </span>
                      <span>{shipment.carrier}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" strokeWidth={1.8} />
                        {new Date(shipment.createdAt).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-sm text-muted">
                      <MapPin className="h-3 w-3" strokeWidth={1.8} />
                      <span>Order {shipment.orderId}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-none items-center gap-3 md:flex-col md:items-end">
                  <span
                    className={cn(
                      "flex items-center gap-1.5 text-sm font-semibold",
                      STATUS_META[shipment.status]?.color ?? "text-muted",
                    )}
                  >
                    {shipment.status === "delivered" ? (
                      <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
                    ) : shipment.status === "label_created" ? (
                      <RefreshCw className="h-4 w-4" strokeWidth={2} />
                    ) : (
                      <Truck className="h-4 w-4" strokeWidth={2} />
                    )}
                    {STATUS_META[shipment.status]?.label ?? shipment.status}
                  </span>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      )}

      <Modal open={!!showForm} onClose={() => setShowForm(null)} className="max-w-md bg-white p-6" ariaLabel="Create shipment">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-disp text-xl font-extrabold tracking-tighter text-ink">
                  New {showForm === "inbound" ? "Inbound" : "Outbound"} Shipment
                </h2>
                <button
                  onClick={() => setShowForm(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full transition-all hover:bg-cream-2 active:scale-[0.97]"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-eyebrow text-muted">
                    Order ID
                  </label>
                  <input
                    type="text"
                    value={formData.orderId}
                    onChange={(e) => setFormData((f) => ({ ...f, orderId: e.target.value }))}
                    placeholder="e.g. ORD-008"
                    className="mt-1.5 w-full rounded-lg border border-line/60 bg-cream-2 px-4 py-2.5 text-base text-ink outline-none focus:border-ink"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-eyebrow text-muted">
                    Item Name
                  </label>
                  <input
                    type="text"
                    value={formData.itemName}
                    onChange={(e) => setFormData((f) => ({ ...f, itemName: e.target.value }))}
                    placeholder="e.g. Air Jordan 4 Bred"
                    className="mt-1.5 w-full rounded-lg border border-line/60 bg-cream-2 px-4 py-2.5 text-base text-ink outline-none focus:border-ink"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-eyebrow text-muted">
                    {showForm === "inbound" ? "Pickup Address" : "Buyer Address"}
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData((f) => ({ ...f, address: e.target.value }))}
                    placeholder="e.g. 123, Main Street, Mumbai"
                    className="mt-1.5 w-full rounded-lg border border-line/60 bg-cream-2 px-4 py-2.5 text-base text-ink outline-none focus:border-ink"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <MotionButton
                  onClick={() => setShowForm(null)}
                  className="flex-1 rounded-full border border-line/60 py-2.5 text-sm font-bold uppercase tracking-button text-ink-muted transition-colors hover:bg-cream-2"
                >
                  Cancel
                </MotionButton>
                <MotionButton
                  onClick={() => showForm && createShipment(showForm)}
                  disabled={creating || !formData.orderId || !formData.address}
                  className="flex-1 rounded-full bg-ink py-2.5 text-sm font-bold uppercase tracking-button text-cream-2 transition-all hover:bg-ink/80 disabled:opacity-40"
                >
                  {creating ? "Creating..." : `Create ${showForm === "inbound" ? "Inbound" : "Outbound"}`}
                </MotionButton>
              </div>
      </Modal>
    </SectionReveal>
  );
}
