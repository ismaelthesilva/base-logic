import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

/** Routes that must be behind a valid session */
const PROTECTED_PREFIXES = ["/dashboard"];

/** Routes that auth'd users should skip (avoid redirect loops) */
const PUBLIC_AUTH_PATHS = ["/auth/login", "/auth/signup", "/login", "/signup"];

function isProtected(pathname: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!isProtected(pathname)) {
    return NextResponse.next();
  }

  const token = req.cookies.get("__session")?.value;

  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      await jwtVerify(token, secret);
      // Token is valid — let the request through
      return NextResponse.next();
    } catch {
      // Token is present but invalid/expired — fall through to redirect
    }
  }

  // No valid token — redirect to login with a redirectTo param
  const loginUrl = req.nextUrl.clone();
  loginUrl.pathname = "/auth/login";
  loginUrl.search = `?redirectTo=${encodeURIComponent(pathname)}`;
  return NextResponse.redirect(loginUrl);
}

export const config = {
  /*
   * Match all dashboard routes.
   * Exclude Next.js internals, static files, and API routes so they
   * are not blocked by this middleware.
   */
  matcher: ["/dashboard/:path*"],
};
