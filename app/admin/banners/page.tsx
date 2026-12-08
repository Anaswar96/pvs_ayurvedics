import React from "react";
import BannersManager from "./BannersManager";
import { requireAdminSession } from "@/lib/auth/admin";
import { getAllBannersAdmin } from "@/lib/supabase/queries";

export const metadata = {
  title: "Banners & Highlights | Admin | PVS Ayurvedics",
};

export default async function AdminBannersPage() {
  await requireAdminSession();
  const banners = await getAllBannersAdmin();
  return <BannersManager initialBanners={banners} />;
}
