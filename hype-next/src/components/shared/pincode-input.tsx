"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, MapPin, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface PincodeResult {
  status: "success" | "not_found" | "error";
  pincode?: string;
  district?: string;
  state?: string;
  region?: string;
  block?: string;
  postOffices?: { name: string; branchType: string; deliveryStatus: string }[];
  message?: string;
}

interface PincodeInputProps {
  /** Controlled value (6-digit string). */
  value: string;
  /** Update handler. Receives the raw digits and the resolved location, if any. */
  onChange: (pin: string, location: PincodeLocation | null) => void;
  /** Optional className applied to the wrapper. */
  className?: string;
  /** Show the resolved district/state hint below the input. Default true. */
  showHint?: boolean;
  /** Disable the input. */
  disabled?: boolean;
  /** Autofill target — when a lookup succeeds, this callback fires with the
   *  resolved district and state so the parent form can populate those fields. */
  onResolve?: (location: PincodeLocation) => void;
  /** Clear any autofilled fields when the PIN changes / is cleared. */
  onClear?: () => void;
}

export interface PincodeLocation {
  district: string;
  state: string;
  region: string;
  block: string;
  postOffices: { name: string; branchType: string; deliveryStatus: string }[];
}

const VALID_PIN = /^[1-9][0-9]{5}$/;

/**
 * PIN code input with server-backed autofill.
 *
 * When the user types a valid 6-digit Indian PIN, the component queries
 * `/api/pincode/[pin]` (which proxies the Department of Posts API with CORS
 * bypassed + in-memory cache). On success, it:
 *   - Calls `onResolve(location)` so the parent form can autofill city/state
 *   - Renders a green " district · state" hint under the input
 *   - Calls `onChange(pin, location)` with the full result
 *
 * On invalid / not-found / error, it shows an inline red hint and calls
 * `onClear()` so the parent form doesn't keep stale autofilled values.
 *
 * This mirrors the NYKAA / Myntra / Flipkart Indian checkout pattern where
 * typing the PIN code auto-populates city, state, and sometimes locality.
 */
export function PincodeInput({
  value,
  onChange,
  className,
  showHint = true,
  disabled = false,
  onResolve,
  onClear,
}: PincodeInputProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "not_found" | "error">("idle");
  const [result, setResult] = useState<PincodeResult | null>(null);
  const lastLookedUpPin = useRef<string>("");
  const abortRef = useRef<AbortController | null>(null);

  // Reset transient state when the value is cleared externally
  useEffect(() => {
    if (!value) {
      setStatus("idle");
      setResult(null);
      lastLookedUpPin.current = "";
    }
  }, [value]);

  // Debounced lookup whenever `value` is a valid 6-digit PIN
  useEffect(() => {
    if (!VALID_PIN.test(value)) {
      if (value.length === 0) {
        setStatus("idle");
        setResult(null);
      } else {
        setStatus("idle");
      }
      onClear?.();
      return;
    }
    if (value === lastLookedUpPin.current) return;

    const handle = setTimeout(async () => {
      abortRef.current?.abort();
      const ac = new AbortController();
      abortRef.current = ac;
      setStatus("loading");

      try {
        const res = await fetch(`/api/pincode/${value}`, { signal: ac.signal });
        const data: PincodeResult = await res.json();
        if (ac.signal.aborted) return;

        lastLookedUpPin.current = value;
        setResult(data);

        if (data.status === "success" && data.district && data.state) {
          setStatus("success");
          const location: PincodeLocation = {
            district: data.district,
            state: data.state,
            region: data.region ?? "",
            block: data.block ?? data.district,
            postOffices: data.postOffices ?? [],
          };
          onResolve?.(location);
          onChange(value, location);
        } else if (data.status === "not_found") {
          setStatus("not_found");
          onClear?.();
          onChange(value, null);
        } else {
          setStatus("error");
          onClear?.();
          onChange(value, null);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setStatus("error");
        onClear?.();
        onChange(value, null);
      }
    }, 350);

    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
    onChange(digits, null);
    if (digits.length !== 6) {
      setStatus("idle");
      setResult(null);
      if (digits.length === 0) onClear?.();
    }
  };

  return (
    <div className={cn("relative", className)}>
      <div className="relative">
        <MapPin
          className={cn(
            "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors",
            status === "success"
              ? "text-success"
              : status === "not_found" || status === "error"
                ? "text-error"
                : "text-ink-dim",
          )}
          strokeWidth={1.8}
        />
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={6}
          value={value}
          onChange={handleInput}
          disabled={disabled}
          placeholder="PIN Code"
          aria-label="PIN code"
          aria-describedby="pincode-hint"
          aria-invalid={status === "not_found" || status === "error"}
          className={cn(
            "h-11 w-full rounded-md border bg-cream-2 pl-10 pr-10 text-sm text-ink outline-none transition-all duration-200",
            "placeholder:text-ink-dim focus:ring-2",
            status === "success"
              ? "border-success/50 focus:border-success focus:ring-success/20"
              : status === "not_found" || status === "error"
                ? "border-error/50 focus:border-error focus:ring-error/20"
                : "border-line focus:border-gold/40 focus:ring-gold/20",
            disabled && "opacity-50",
          )}
        />
        {status === "loading" && (
          <Loader2
            className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-ink-dim"
            strokeWidth={2}
            aria-hidden
          />
        )}
        {status === "success" && (
          <CheckCircle2
            className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-success"
            strokeWidth={2}
            aria-hidden
          />
        )}
        {status === "not_found" && (
          <AlertCircle
            className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-error"
            strokeWidth={2}
            aria-hidden
          />
        )}
        {status === "error" && (
          <AlertCircle
            className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-error"
            strokeWidth={2}
            aria-hidden
          />
        )}
      </div>

      {showHint && (
        <p
          id="pincode-hint"
          className={cn(
            "mt-1.5 min-h-[1rem] text-2xs leading-snug transition-colors",
            status === "success"
              ? "text-success"
              : status === "not_found"
                ? "text-error"
                : status === "error"
                  ? "text-error"
                  : "text-ink-dim",
          )}
          aria-live="polite"
        >
          {status === "loading" && "Looking up PIN code…"}
          {status === "success" && result && (
            <>
              <span className="font-semibold">{result.district}</span>
              {" · "}
              <span>{result.state}</span>
              {result.region && (
                <>
                  {" · "}
                  <span className="text-ink-dim">{result.region}</span>
                </>
              )}
            </>
          )}
          {status === "not_found" &&
            (result?.message ?? "No location found for this PIN code.")}
          {status === "error" &&
            (result?.message ?? "Could not look up PIN code. Please enter city and state manually.")}
          {status === "idle" &&
            (value.length === 0
              ? "Enter 6-digit PIN — city and state autofill."
              : value.length < 6
                ? `${value.length}/6 digits`
                : "")}
        </p>
      )}
    </div>
  );
}
