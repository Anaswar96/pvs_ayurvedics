import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  getSessionSecret,
  hasSupabaseSessionCookie,
  isSupabaseAuthEnvConfigured,
  sanitizeAdminRedirectPath,
  verifyAdminSessionToken,
} from "@/lib/auth/session-token";

async function hasOptimisticAdminAuth(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (token) {
    const verified = await verifyAdminSessionToken(token);
    if (verified) return true;
  }

  // When only Supabase URL + anon key are configured (without a signing secret),
  // allow Supabase SSR auth cookie optimistically; Server Components verify getUser().
  if (!getSessionSecret() && isSupabaseAuthEnvConfigured()) {
    const cookieNames = request.cookies.getAll().map((c) => c.name);
    if (hasSupabaseSessionCookie(cookieNames)) {
      return true;
    }
  }

  return false;
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const isAuthenticated = await hasOptimisticAdminAuth(request);

  if (pathname === "/admin/login") {
    if (isAuthenticated) {
      const target = sanitizeAdminRedirectPath(request.nextUrl.searchParams.get("redirect"));
      return NextResponse.redirect(new URL(target, request.url));
    }
    return NextResponse.next();
  }

  if (!isAuthenticated) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("redirect", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
