"use client";

import { useState, useCallback } from "react";
import { Scan, Package, CheckCircle, XCircle, Camera, Printer, AlertTriangle, Search, X } from "lucide-react";
import { Modal, MotionButton, SectionReveal } from "@/components/motion";
import { cn } from "@/lib/utils";
import { AUCTIONS } from "@/lib/mock-data";

type ChecklistKey = "box" | "upper" | "scent" | "label" | "sole" | "accessories";

const CHECKLIST_ITEMS: { key: ChecklistKey; label: string; desc: string }[] = [
  { key: "box", label: "Box Verification", desc: "Box style, paper texture, label font" },
  { key: "upper", label: "Upper & Construction", desc: "Stitching alignment, glue residue" },
  { key: "scent", label: "Scent Verification", desc: "Industrial vs chemical smell" },
  { key: "label", label: "Inner Label Font", desc: "Size, alignment, SKU match" },
  { key: "sole", label: "Sole & Insoles", desc: "Logo prints, cushion density" },
  { key: "accessories", label: "Accessories Check", desc: "Laces, tissue, tags, stickers" },
];

function generateCoaId(): string {
  const rand4 = Math.floor(1000 + Math.random() * 9000);
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `COA-${rand4}-${code}`;
}

export default function WarehousePage() {
  const [scannedSku, setScannedSku] = useState("");
  const [selectedAuction, setSelectedAuction] = useState<(typeof AUCTIONS)[number] | null>(null);
  const [checklist, setChecklist] = useState<Record<ChecklistKey, boolean>>({
    box: false,
    upper: false,
    scent: false,
    label: false,
    sole: false,
    accessories: false,
  });
  const [showRejection, setShowRejection] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("Counterfeit");
  const [rejectionNotes, setRejectionNotes] = useState("");
  const [showCoa, setShowCoa] = useState(false);
  const [coaId, setCoaId] = useState<string | null>(null);

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const allChecked = checkedCount === CHECKLIST_ITEMS.length;

  const handleLookup = useCallback(() => {
    if (!scannedSku.trim()) return;
    const found = AUCTIONS.find(
      (a) =>
        a.id.toLowerCase().includes(scannedSku.toLowerCase()) ||
        a.name.toLowerCase().includes(scannedSku.toLowerCase()) ||
        (a.styleCode && a.styleCode.toLowerCase().includes(scannedSku.toLowerCase())),
    );
    if (found) {
      setSelectedAuction(found);
      setChecklist({ box: false, upper: false, scent: false, label: false, sole: false, accessories: false });
    }
  }, [scannedSku]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") handleLookup();
    },
    [handleLookup],
  );

  const handlePass = useCallback(() => {
    const id = generateCoaId();
    setCoaId(id);
    setShowCoa(true);
  }, []);

  const handleFail = useCallback(() => {
    setRejectionReason("Counterfeit");
    setRejectionNotes("");
    setShowRejection(true);
  }, []);

  const handleConfirmRejection = useCallback(() => {
    setShowRejection(false);
    setSelectedAuction(null);
    setScannedSku("");
    setChecklist({ box: false, upper: false, scent: false, label: false, sole: false, accessories: false });
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleReset = useCallback(() => {
    setSelectedAuction(null);
    setScannedSku("");
    setChecklist({ box: false, upper: false, scent: false, label: false, sole: false, accessories: false });
    setShowCoa(false);
    setCoaId(null);
  }, []);

  const toggleChecklist = useCallback((key: ChecklistKey) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return (
    <div className="min-h-screen bg-cream-3 font-body text-ink">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-line bg-cream-2 px-6 py-3">
        <div className="wrap flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Package className="h-5 w-5 text-gold" />
            <span className="font-disp text-lg tracking-tight text-ink">Warehouse Console</span>
            <span className="ml-2 rounded-full bg-cream-3 px-2.5 py-0.5 font-body text-xs font-medium uppercase tracking-eyebrow text-ink-muted">
              Station A1
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm text-ink-muted">
            <span>Authenticator:</span>
            <span className="font-medium text-ink">Rajat M.</span>
            <span className="h-2 w-2 rounded-full bg-success" />
          </div>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <main className="wrap py-6">
        <div className="mb-6">
          <h1 className="font-disp text-2xl tracking-tight text-ink">Authentication Workspace</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Scan barcode or enter SKU to begin inspection
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* ===== LEFT COLUMN ===== */}
          <div className="flex-1 space-y-6">
            {/* Barcode Intake */}
            <section className="rounded-xl bg-cream-2 p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Scan className="h-5 w-5 text-gold" />
                <h2 className="font-disp text-lg tracking-tight text-ink">Barcode / SKU Intake</h2>
              </div>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={scannedSku}
                    onChange={(e) => setScannedSku(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Scan or type SKU / Product ID..."
                    className="w-full rounded-xl border border-line bg-cream px-4 py-3 pr-10 font-body text-base text-ink outline-none placeholder:text-ink-dim focus:border-gold"
                  />
                  <Search className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-dim" />
                </div>
                <MotionButton
                  onClick={handleLookup}
                  className="rounded-full bg-ink px-6 py-3 font-body text-sm font-medium tracking-button text-cream-2 transition-colors hover:bg-ink-soft"
                >
                  Look Up
                </MotionButton>
              </div>
            </section>

            {/* Order Reference */}
            <SectionReveal>
              {selectedAuction && (
                <section
                  className="rounded-xl bg-cream-2 p-6 shadow-sm"
                >
                  <h2 className="mb-4 font-disp text-lg tracking-tight text-ink">Order Reference</h2>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-ink-muted">Order #</span>
                      <p className="mt-0.5 font-medium text-ink">ORD-{selectedAuction.id.slice(-3).toUpperCase()}</p>
                    </div>
                    <div>
                      <span className="text-ink-muted">Product</span>
                      <p className="mt-0.5 font-medium text-ink">{selectedAuction.name}</p>
                    </div>
                    <div>
                      <span className="text-ink-muted">SKU</span>
                      <p className="mt-0.5 font-medium text-ink">{selectedAuction.styleCode || selectedAuction.id}</p>
                    </div>
                    <div>
                      <span className="text-ink-muted">Size</span>
                      <p className="mt-0.5 font-medium text-ink">{selectedAuction.size}</p>
                    </div>
                    <div>
                      <span className="text-ink-muted">Seller</span>
                      <p className="mt-0.5 font-medium text-ink">{selectedAuction.seller || "N/A"}</p>
                    </div>
                    <div>
                      <span className="text-ink-muted">Condition</span>
                      <p className="mt-0.5 font-medium text-ink">{selectedAuction.condition}</p>
                    </div>
                  </div>
                </section>
              )}
            </SectionReveal>

            {/* Inbound Photos */}
            <section className="rounded-xl bg-cream-2 p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <Camera className="h-5 w-5 text-gold" />
                <h2 className="font-disp text-lg tracking-tight text-ink">Inbound Photos</h2>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <button
                    key={i}
                    className="flex aspect-square cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-line bg-cream transition-all hover:border-gold hover:bg-cream-3 active:scale-[0.97]"
                  >
                    <Camera className="h-8 w-8 text-ink-dim" />
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* ===== RIGHT COLUMN ===== */}
          <div className="flex-1 space-y-6">
            {/* Inspection Checklist */}
            <section className="rounded-xl bg-cream-2 p-6 shadow-sm">
              <div className="mb-1 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-gold" />
                  <h2 className="font-disp text-lg tracking-tight text-ink">Inspection Checklist</h2>
                </div>
                <span className="rounded-full bg-cream-3 px-2.5 py-0.5 font-body text-xs font-medium text-ink-muted">
                  {checkedCount}/{CHECKLIST_ITEMS.length}
                </span>
              </div>

              {/* Progress bar */}
              <div className="mb-4 mt-3 h-1.5 overflow-hidden rounded-full bg-cream-3">
                <div
                  className="h-full rounded-full bg-gold transition-all duration-300"
                  style={{ width: `${(checkedCount / CHECKLIST_ITEMS.length) * 100}%` }}
                />
              </div>

              <ul className="space-y-1.5">
                {CHECKLIST_ITEMS.map((item) => {
                  const checked = checklist[item.key];
                  return (
                    <li key={item.key}>
                      <button
                        onClick={() => toggleChecklist(item.key)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all",
                          checked ? "bg-success-subtle" : "bg-cream hover:bg-cream-3",
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                            checked ? "border-success bg-success text-cream-2" : "border-ink-dim",
                          )}
                        >
                          {checked && <CheckCircle className="h-4 w-4" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block text-sm font-medium transition-colors",
                              checked ? "text-hype-green-ink" : "text-ink",
                            )}
                          >
                            {item.label}
                          </span>
                          <span
                            className={cn(
                              "block text-xs transition-colors",
                              checked ? "text-hype-green-ink" : "text-ink-muted",
                            )}
                          >
                            {item.desc}
                          </span>
                        </div>
                        {checked && <CheckCircle className="h-4 w-4 shrink-0 text-success" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Action Panel */}
            {selectedAuction && (
              <section className="rounded-xl bg-cream-2 p-6 shadow-sm">
                <h2 className="mb-4 font-disp text-lg tracking-tight text-ink">Actions</h2>
                <div className="flex gap-3">
                  <MotionButton
                    onClick={handlePass}
                    disabled={!allChecked}
                    className={cn(
                      "flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 font-body text-sm font-medium tracking-button transition-all",
                      allChecked
                        ? "bg-hype-green text-hype-green-ink hover:brightness-95"
                        : "cursor-not-allowed bg-cream-3 text-ink-dim",
                    )}
                  >
                    <CheckCircle className="h-4 w-4" />
                    PASS — Print COA
                  </MotionButton>
                  <MotionButton
                    onClick={handleFail}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-live py-3.5 font-body text-sm font-medium tracking-button text-cream-2 transition-all hover:brightness-95"
                  >
                    <XCircle className="h-4 w-4" />
                    FAIL — Generate RTO
                  </MotionButton>
                </div>
                <MotionButton
                  onClick={handleReset}
                  className="mt-3 w-full rounded-full border border-line py-2.5 text-center font-body text-sm text-ink-muted transition-colors hover:bg-cream"
                >
                  Clear & Start New Inspection
                </MotionButton>
              </section>
            )}
          </div>
        </div>
      </main>

      {/* ===== REJECTION MODAL ===== */}
      <Modal open={showRejection} onClose={() => setShowRejection(false)} className="max-w-lg bg-cream-2 p-6" ariaLabel="Rejection reason">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-live" />
            <h2 className="font-disp text-lg tracking-tight text-ink">Rejection Reason</h2>
          </div>
          <button
            onClick={() => setShowRejection(false)}
            className="rounded-full p-1 text-ink-dim transition-all hover:bg-cream hover:text-ink active:scale-[0.97]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink">Reason</label>
            <select
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="w-full rounded-xl border border-line bg-cream px-4 py-2.5 font-body text-sm text-ink outline-none focus:border-gold"
            >
              <option>Counterfeit</option>
              <option>Damaged</option>
              <option>Used</option>
              <option>Mismatched Size</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink">Inspection Notes</label>
            <textarea
              value={rejectionNotes}
              onChange={(e) => setRejectionNotes(e.target.value)}
              placeholder="Describe the reason for rejection in detail..."
              rows={3}
              className="w-full resize-none rounded-xl border border-line bg-cream px-4 py-2.5 font-body text-sm text-ink outline-none placeholder:text-ink-dim focus:border-gold"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-ink">Attach Photos</label>
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <button
                  key={i}
                  className="flex aspect-square cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-line bg-cream transition-all hover:border-gold active:scale-[0.97]"
                >
                  <Camera className="h-5 w-5 text-ink-dim" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <MotionButton
            onClick={() => setShowRejection(false)}
            className="flex-1 rounded-full border border-line py-2.5 font-body text-sm font-medium text-ink transition-colors hover:bg-cream"
          >
            Cancel
          </MotionButton>
          <MotionButton
            onClick={handleConfirmRejection}
            className="flex-1 rounded-full bg-live py-2.5 font-body text-sm font-medium tracking-button text-cream-2 transition-all hover:brightness-95"
          >
            Confirm Rejection
          </MotionButton>
        </div>
      </Modal>

      {/* ===== COA PREVIEW MODAL ===== */}
      <Modal open={showCoa && !!coaId} onClose={() => setShowCoa(false)} className="max-w-md bg-cream-2 p-8" ariaLabel="Certificate of authenticity">
        {/* Hologram Header */}
        <div className="mb-6 rounded-lg bg-gradient-to-r from-gold/20 via-gold/10 to-gold/20 p-4 text-center">
          <h2 className="font-disp text-2xl tracking-tight text-gold-dark">HYPE</h2>
          <p className="mt-0.5 font-body text-xs uppercase tracking-eyebrow text-gold-dark/70">
            Certificate of Authenticity
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between border-b border-line pb-2">
            <span className="text-ink-muted">Authentication ID</span>
            <span className="font-mono font-medium text-ink">{coaId}</span>
          </div>
          {selectedAuction && (
            <>
              <div className="flex justify-between border-b border-line pb-2">
                <span className="text-ink-muted">Product</span>
                <span className="text-right font-medium text-ink">{selectedAuction.name}</span>
              </div>
              <div className="flex justify-between border-b border-line pb-2">
                <span className="text-ink-muted">SKU</span>
                <span className="font-mono font-medium text-ink">
                  {selectedAuction.styleCode || selectedAuction.id}
                </span>
              </div>
              <div className="flex justify-between border-b border-line pb-2">
                <span className="text-ink-muted">Size</span>
                <span className="font-medium text-ink">{selectedAuction.size}</span>
              </div>
            </>
          )}
          <div className="flex justify-between pb-2">
            <span className="text-ink-muted">Date Verified</span>
            <span className="font-medium text-ink">
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <MotionButton
            onClick={handlePrint}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold py-3 font-body text-sm font-medium tracking-button text-cream-2 transition-all hover:brightness-95"
          >
            <Printer className="h-4 w-4" />
            Print Certificate
          </MotionButton>
          <MotionButton
            onClick={() => setShowCoa(false)}
            className="flex-1 rounded-full border border-line py-3 font-body text-sm font-medium text-ink transition-colors hover:bg-cream"
          >
            Close
          </MotionButton>
        </div>
      </Modal>
    </div>
  );
}
