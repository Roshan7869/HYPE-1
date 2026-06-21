"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface Props {
  children: ReactNode;
  /** Optional fallback override. Receives the error + reset callback. */
  fallback?: (error: Error, reset: () => void) => ReactNode;
  /** Section label used in the default fallback copy. */
  label?: string;
  /** Optional class for the wrapper. */
  className?: string;
}

interface State {
  error: Error | null;
}

/**
 * Task 2.5.2 — Error boundary for key sections.
 * Catches render-time errors below it in the tree, shows a recoverable
 * fallback (Retry button), and keeps the rest of the page working.
 *
 * Additive: wraps a section without changing its content. Defaults to
 * a "Something went wrong" panel with RefreshCw retry.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.error(`[ErrorBoundary${this.props.label ? `: ${this.props.label}` : ""}]`, error, info);
    }
  }

  reset = (): void => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    const { error } = this.state;
    const { children, fallback, label, className } = this.props;

    if (error) {
      if (fallback) return fallback(error, this.reset);
      return (
        <div
          className={`flex flex-col items-center justify-center rounded-md border border-hype-red/30 bg-hype-red/5 p-8 text-center ${
            className ?? ""
          }`}
          role="alert"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-hype-red/15">
            <AlertCircle className="h-5 w-5 text-hype-red" strokeWidth={1.6} />
          </div>
          <p className="mt-4 text-2xs font-bold uppercase tracking-eyebrow text-hype-red">
            {label ? `${label} unavailable` : "Something went wrong"}
          </p>
          <h3 className="mt-2 font-disp text-lg font-extrabold tracking-tighter text-ink">
            We hit a snag rendering this section.
          </h3>
          <p className="mt-1.5 max-w-[40ch] text-sm leading-relaxed text-muted">
            The rest of the page still works. Hit retry to reload this part, or refresh the tab if it keeps failing.
          </p>
          <button
            type="button"
            onClick={this.reset}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 bg-cream-2 px-5 text-xs font-bold uppercase tracking-eyebrow text-ink transition-all duration-200 hover:border-ink/40 hover:-translate-y-[1px] active:scale-[0.97]"
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} />
            Retry
          </button>
        </div>
      );
    }

    return children;
  }
}
