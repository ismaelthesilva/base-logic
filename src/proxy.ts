import { NextResponse, type NextRequest } from "next/server";
import { verifyUserToken } from "@/lib/auth";

/**
 * Edge proxy — enforces authentication before the page tree renders.
 *
 * Next.js 16 renamed the middleware file convention to "proxy".
 * Export name: `proxy`, config key: `match` (replaces `matcher`).
 *
 * This replaces the old client-side ProtectedRoute check, which was
 * trivially bypassable and caused a flash of dashboard content before
 * redirecting. The __session cookie is HttpOnly (set by /api/auth/login)
 * so it is invisible to JavaScript and cannot be stolen via XSS.
 */
/** Routes that require authentication. */
const PROTECTED = /^\/dashboard(\/|$)/;

/** Routes that must never be intercepted (avoids redirect loops). */
const PUBLIC = /^\/(auth|api|_next\/static|_next\/image|favicon\.ico)(\/|$)/;

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip the proxy for public routes and Next.js internals.
  // The config.match filter below should handle this, but in some Next.js 16
  // builds the filter is ignored and the proxy runs on every route — so we
  // guard explicitly inside the function to prevent redirect loops.
  if (!PROTECTED.test(pathname) || PUBLIC.test(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get("__session")?.value;

  if (!token) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirectTo", pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    await verifyUserToken(token);
    return NextResponse.next();
  } catch {
    // Invalid / expired token — clear the stale cookie and redirect
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirectTo", pathname);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.set("__session", "", {
      httpOnly: true,
      maxAge: 0,
      path: "/",
    });
    return response;
  }
}

export const config = {
  // Protect every /dashboard route at the edge.
  // Note: in some Next.js 16 builds this filter is not applied; the function
  // itself guards via the PROTECTED / PUBLIC regexes above.
  match: ["/dashboard/:path*"],
};
