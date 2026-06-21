"use client";

import { useEffect, useState, useCallback, useRef } from "react";

interface AuctionSocketState {
  connected: boolean;
  currentBid: number;
  nextMinBid: number;
  bidderInitials: string;
  timeLeftSeconds: number;
  auctionEnded: boolean;
}

interface UseAuctionSocketInput {
  slug: string;
  userId?: string;
  initialBid?: number;
  initialEndsIn?: number;
  minIncrement?: number;
}

export function useAuctionSocket({
  slug,
  userId,
  initialBid = 0,
  initialEndsIn = 3600,
  minIncrement = 500,
}: UseAuctionSocketInput) {
  const [state, setState] = useState<AuctionSocketState>({
    connected: false,
    currentBid: initialBid,
    nextMinBid: initialBid + minIncrement,
    bidderInitials: "",
    timeLeftSeconds: initialEndsIn,
    auctionEnded: false,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cancelledRef = useRef(false);

  const placeBid = useCallback(
    (amount: number) => {
      if (amount < state.nextMinBid) return false;
      setState((prev) => ({
        ...prev,
        currentBid: amount,
        nextMinBid: amount + minIncrement,
        bidderInitials: userId?.slice(0, 2).toUpperCase() ?? "??",
      }));
      return true;
    },
    [state.nextMinBid, minIncrement, userId],
  );

  useEffect(() => {
    cancelledRef.current = false;

    const connectTimer = setTimeout(() => {
      if (cancelledRef.current) return;
      setState((prev) => ({ ...prev, connected: true }));
    }, 300);

    intervalRef.current = setInterval(() => {
      if (cancelledRef.current) return;
      setState((prev) => {
        if (prev.auctionEnded) return prev;
        const increment = Math.floor(Math.random() * 3) + 1;
        const bump = minIncrement * increment;
        return {
          ...prev,
          currentBid: prev.currentBid + bump,
          nextMinBid: prev.currentBid + bump + minIncrement,
          bidderInitials: "AN",
        };
      });
    }, 10000);

    timerRef.current = setInterval(() => {
      if (cancelledRef.current) return;
      setState((prev) => {
        if (prev.timeLeftSeconds <= 1) {
          return { ...prev, timeLeftSeconds: 0, auctionEnded: true };
        }
        return { ...prev, timeLeftSeconds: prev.timeLeftSeconds - 1 };
      });
    }, 1000);

    return () => {
      cancelledRef.current = true;
      clearTimeout(connectTimer);
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slug, minIncrement]);

  return { ...state, placeBid };
}
