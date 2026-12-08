import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  type AdminSessionPayload,
  getSessionSecret,
  isSupabaseAuthEnvConfigured,
  sha256Equal,
  signAdminSessionToken,
  verifyAdminSessionToken,
} from "./session-token";

export { ADMIN_SESSION_COOKIE, ADMIN_SESSION_MAX_AGE_SECONDS };

export function isServiceRoleConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return Boolean(
    url &&
      url !== "https://placeholder.supabase.co" &&
      serviceKey &&
      serviceKey !== "dummy_service_role_key"
  );
}

export function getEnvAdminCredentials(): { email: string; password: string } | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return null;
  return { email, password };
}

export function getAllowedAdminEmails(): string[] {
  const rawList = [process.env.ADMIN_EMAIL, process.env.ADMIN_ALLOWED_EMAILS]
    .filter(Boolean)
    .join(",");

  return rawList
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
}

export function getAdminAuthConfigStatus() {
  return {
    supabaseConfigured: isSupabaseAuthEnvConfigured(),
    serviceRoleConfigured: isServiceRoleConfigured(),
    envAdminConfigured: Boolean(getEnvAdminCredentials()),
    sessionSecretConfigured: Boolean(getSessionSecret()),
  };
}

async function authorizeSupabaseUser(user: User): Promise<{
  authorized: boolean;
  name: string;
  role: string;
}> {
  const email = user.email?.trim().toLowerCase();
  if (!email) {
    return { authorized: false, name: "", role: "" };
  }

  const metaRole =
    typeof user.app_metadata?.role === "string"
      ? user.app_metadata.role.trim().toLowerCase()
      : "";
  const fullNameFromMeta =
    typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name.trim()
      ? user.user_metadata.full_name.trim()
      : "Clinic Admin";

  if (metaRole === "admin" || metaRole === "superadmin") {
    return { authorized: true, name: fullNameFromMeta, role: metaRole };
  }

  const allowlist = getAllowedAdminEmails();
  if (allowlist.includes(email)) {
    return { authorized: true, name: fullNameFromMeta, role: "admin" };
  }

  // Check admin_profiles table (using service role when available, else user's authenticated SSR client)
  try {
    const dbClient = isServiceRoleConfigured()
      ? createAdminClient()
      : await createServerSupabaseClient();

    const { data: profileByUser } = await dbClient
      .from("admin_profiles")
      .select("id, user_id, email, full_name, role")
      .eq("user_id", user.id)
      .limit(1)
      .maybeSingle();

    if (profileByUser) {
      return {
        authorized: true,
        name: profileByUser.full_name || fullNameFromMeta,
        role: profileByUser.role || "admin",
      };
    }

    const { data: profileByEmail } = await dbClient
      .from("admin_profiles")
      .select("id, user_id, email, full_name, role")
      .ilike("email", email)
      .limit(1)
      .maybeSingle();

    if (profileByEmail) {
      // Backfill user_id if the SQL profile was seeded by email only
      if (!profileByEmail.user_id) {
        await dbClient
          .from("admin_profiles")
          .update({ user_id: user.id })
          .eq("id", profileByEmail.id);
      }

      return {
        authorized: true,
        name: profileByEmail.full_name || fullNameFromMeta,
        role: profileByEmail.role || "admin",
      };
    }
  } catch {
    // Table unavailable or RLS denied
  }

  return { authorized: false, name: "", role: "" };
}

export const getVerifiedAdminSession = cache(async (): Promise<AdminSessionPayload | null> => {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (rawToken) {
    const parsed = await verifyAdminSessionToken(rawToken);
    if (parsed) {
      if (parsed.mode === "env") {
        const envCreds = getEnvAdminCredentials();
        if (envCreds && envCreds.email === parsed.email.toLowerCase()) {
          return parsed;
        }
      } else if (parsed.mode === "supabase") {
        if (isSupabaseAuthEnvConfigured()) {
          try {
            const supabase = await createServerSupabaseClient();
            const { data } = await supabase.auth.getUser();
            if (data.user && data.user.email?.toLowerCase() === parsed.email.toLowerCase()) {
              return parsed;
            }
          } catch {
            // Invalidated or unavailable
          }
        }
      }
    }
  }

  // Direct Supabase SSR fallback when Supabase Auth is configured (even without ADMIN_SESSION_SECRET)
  if (isSupabaseAuthEnvConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase.auth.getUser();
      if (!error && data.user) {
        const authz = await authorizeSupabaseUser(data.user);
        if (authz.authorized && data.user.email) {
          const now = Math.floor(Date.now() / 1000);
          return {
            email: data.user.email,
            name: authz.name,
            role: authz.role,
            mode: "supabase",
            userId: data.user.id,
            iat: now,
            exp: now + ADMIN_SESSION_MAX_AGE_SECONDS,
          };
        }
      }
    } catch {
      // Not authenticated via Supabase
    }
  }

  return null;
});

export async function requireAdminSession(): Promise<AdminSessionPayload> {
  const session = await getVerifiedAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export async function requireAdminApi(): Promise<
  { session: AdminSessionPayload; errorResponse: null } | { session: null; errorResponse: NextResponse }
> {
  const session = await getVerifiedAdminSession();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Unauthorized. Please sign in to the admin portal." },
        { status: 401 }
      ),
    };
  }
  return { session, errorResponse: null };
}

export async function authenticateAdminLogin(
  emailInput: string,
  passwordInput: string
): Promise<
  | {
      ok: true;
      session: Omit<AdminSessionPayload, "iat" | "exp">;
    }
  | {
      ok: false;
      status: number;
      error: string;
    }
> {
  const email = emailInput.trim().toLowerCase();
  const password = passwordInput;

  if (!email || !password) {
    return { ok: false, status: 400, error: "Email and password are required." };
  }

  const supabaseReady = isSupabaseAuthEnvConfigured();
  const envCreds = getEnvAdminCredentials();

  if (!supabaseReady && !envCreds) {
    return {
      ok: false,
      status: 503,
      error:
        "Admin authentication is not configured. Set Supabase Auth keys or ADMIN_EMAIL and ADMIN_PASSWORD in your environment variables.",
    };
  }

  // 1. Check server-configured ADMIN_EMAIL / ADMIN_PASSWORD first when configured
  if (envCreds) {
    const emailMatch = await sha256Equal(email, envCreds.email);
    const passwordMatch = await sha256Equal(password, envCreds.password);
    if (emailMatch && passwordMatch) {
      return {
        ok: true,
        session: {
          email: envCreds.email,
          name: "Clinic Admin",
          role: "admin",
          mode: "env",
        },
      };
    }
  }

  // 2. Authenticate via Supabase Auth when configured
  if (supabaseReady) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (!error && data?.user) {
      const authz = await authorizeSupabaseUser(data.user);
      if (!authz.authorized) {
        await supabase.auth.signOut();
        return {
          ok: false,
          status: 403,
          error:
            "This account is authenticated in Supabase, but is not authorized as a clinic admin. Add the email to public.admin_profiles or ADMIN_EMAIL.",
        };
      }

      return {
        ok: true,
        session: {
          email: data.user.email || email,
          name: authz.name,
          role: authz.role,
          mode: "supabase",
          userId: data.user.id,
        },
      };
    }
  }

  return {
    ok: false,
    status: 401,
    error: "Invalid admin email or password.",
  };
}

export function shouldUseSecureCookie(req: NextRequest): boolean {
  const proto = req.headers.get("x-forwarded-proto") || req.nextUrl.protocol;
  return proto.includes("https");
}

export async function attachAdminSessionCookie(
  res: NextResponse,
  req: NextRequest,
  session: Omit<AdminSessionPayload, "iat" | "exp">
): Promise<void> {
  const token = await signAdminSessionToken(session);
  if (!token) return;

  res.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: shouldUseSecureCookie(req),
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
  });
}

export function clearAdminSessionCookie(res: NextResponse, req: NextRequest): void {
  res.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: shouldUseSecureCookie(req),
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
