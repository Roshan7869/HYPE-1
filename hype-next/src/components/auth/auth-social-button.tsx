"use client";

export function AuthSocialButton({
  label = "Continue with Google",
}: {
  label?: string;
}) {
  return (
    <button
      type="button"
      className="flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-line bg-white text-base font-semibold text-ink transition-colors hover:bg-cream-2"
    >
      <GoogleG />
      {label}
    </button>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.28 1.4-1.07 2.59-2.27 3.4v2.84h3.65c2.16-1.99 3.44-4.91 3.44-8.48z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.06 0 5.62-1.01 7.49-2.74l-3.65-2.84c-1.01.68-2.31 1.09-3.84 1.09-2.95 0-5.46-1.99-6.35-4.67H1.85v2.93C3.71 21.31 7.57 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.65 14.75c-.23-.68-.36-1.4-.36-2.15s.13-1.47.36-2.15V7.52H1.85C1.32 8.84 1 10.36 1 12s.32 3.16.85 4.48l3.8-2.93z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.67 0 3.16.58 4.34 1.7l3.25-3.25C17.62 1.19 15.06 0 12 0 7.57 0 3.71 2.69 1.85 6.52l3.8 2.93C6.54 6.74 9.05 4.75 12 4.75z"
      />
    </svg>
  );
}
