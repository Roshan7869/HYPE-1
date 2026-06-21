import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED_ROUTES = [
  "/account",
  "/dashboard",
  "/admin",
  "/warehouse",
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );
  if (!isProtected) return NextResponse.next();

  const sessionRes = await fetch(
    new URL("/api/auth/session", request.url),
    { headers: { cookie: request.headers.get("cookie") ?? "" } },
  );
  const session = sessionRes.ok ? await sessionRes.json() : null;

  if (!session?.isAuthenticated) {
    const login = new URL("/login", request.url);
    login.searchParams.set("redirect", pathname);
    return NextResponse.redirect(login);
  }

  if (
    (pathname.startsWith("/admin") || pathname.startsWith("/warehouse")) &&
    !session.user?.isSeller
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/dashboard/:path*", "/admin/:path*", "/warehouse/:path*"],
};
