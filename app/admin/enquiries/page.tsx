import React from "react";
import EnquiriesManager from "./EnquiriesManager";
import { requireAdminSession } from "@/lib/auth/admin";
import { getEnquiries } from "@/lib/supabase/queries";

export const metadata = {
  title: "Consultation & Enquiries CRM | Admin | PVS Ayurvedics",
};

export default async function AdminEnquiriesPage() {
  await requireAdminSession();
  const enquiries = await getEnquiries();
  return <EnquiriesManager initialEnquiries={enquiries} />;
}
