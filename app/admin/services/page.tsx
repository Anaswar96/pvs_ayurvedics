import React from "react";
import ServicesManager from "./ServicesManager";
import { requireAdminSession } from "@/lib/auth/admin";
import { getAllServicesAdmin } from "@/lib/supabase/queries";

export const metadata = {
  title: "Services Management | Admin | PVS Ayurvedics",
};

export default async function AdminServicesPage() {
  await requireAdminSession();
  const services = await getAllServicesAdmin();
  return <ServicesManager initialServices={services} />;
}
