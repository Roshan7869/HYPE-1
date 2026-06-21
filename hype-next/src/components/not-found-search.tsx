"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export function NotFoundSearch() {
  const [q, setQ] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (q) window.location.href = `/shop?q=${encodeURIComponent(q)}`;
      }}
      className="relative w-full max-w-md"
    >
      <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search for sneakers, brands..."
        className="h-12 w-full rounded-full border border-line bg-white pl-12 pr-5 text-base outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
      />
    </form>
  );
}