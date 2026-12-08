import React from "react";
import { redirect } from "next/navigation";
import { getAdminAuthConfigStatus, getVerifiedAdminSession } from "@/lib/auth/admin";
import { sanitizeAdminRedirectPath } from "@/lib/auth/session-token";
import AdminLoginForm from "./AdminLoginForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Sign In | PVS Ayurvedics",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const session = await getVerifiedAdminSession();
  const params = await searchParams;
  const redirectTo = sanitizeAdminRedirectPath(params.redirect);

  if (session) {
    redirect(redirectTo);
  }

  const config = getAdminAuthConfigStatus();

  return (
    <AdminLoginForm
      redirectTo={redirectTo}
      isAuthConfigured={config.supabaseConfigured || config.envAdminConfigured}
    />
  );
}
