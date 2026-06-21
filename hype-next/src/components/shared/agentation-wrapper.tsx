"use client";
import { Agentation } from "agentation";

/**
 * Local-dev annotation toolbar.
 *
 * Wired to the Agentation MCP HTTP server (port 4747 by default). Annotations
 * sync via REST to the MCP store and surface to Claude Code as
 * `agentation_*` MCP tools.
 *
 * Override the endpoint with `NEXT_PUBLIC_AGENTATION_ENDPOINT` (env vars
 * exposed to the browser must be prefixed `NEXT_PUBLIC_`).
 */
export function AgentationWrapper() {
  if (process.env.NODE_ENV === "production") return null;
  const endpoint =
    process.env.NEXT_PUBLIC_AGENTATION_ENDPOINT ?? "http://localhost:4747";
  return <Agentation endpoint={endpoint} />;
}