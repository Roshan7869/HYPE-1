"use client";

import { useEffect } from "react";
import { pushRecent, type RecentItem } from "@/lib/recently-viewed";

type RecordViewProps = Omit<RecentItem, "viewedAt">;

/**
 * Invisible client component that records a PDP view into localStorage on mount.
 *
 * Server Components cannot call `pushRecent` directly because the function
 * touches `window.localStorage`. This wrapper runs the call inside `useEffect`
 * (client-only) so it works without throwing on the server.
 *
 * Place it near the top of any PDP page that should appear in "Recently Viewed".
 */
export function RecordView(props: RecordViewProps) {
  useEffect(() => {
    pushRecent(props);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.slug]);
  return null;
}
