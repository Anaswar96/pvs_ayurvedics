import { NextRequest, NextResponse } from "next/server";
import { clearAdminSessionCookie } from "@/lib/auth/admin";
import { isSupabaseAuthEnvConfigured } from "@/lib/auth/session-token";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    if (isSupabaseAuthEnvConfigured()) {
      const supabase = await createServerSupabaseClient();
      await supabase.auth.signOut();
    }
  } catch {
    // Non-fatal: always clear the admin session cookie
  }

  const res = NextResponse.json({ success: true });
  clearAdminSessionCookie(res, req);
  // Also clear legacy client cookie name if still present in browser
  res.cookies.set("pvs_admin_auth", "", { path: "/", maxAge: 0 });
  return res;
}
