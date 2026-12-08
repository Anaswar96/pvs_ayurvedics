import React from "react";
import AdminClientLayout from "./AdminClientLayout";
import { getVerifiedAdminSession } from "@/lib/auth/admin";
import { getEnquiries } from "@/lib/supabase/queries";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getVerifiedAdminSession();
  let newCount = 0;

  if (session) {
    const enquiries = await getEnquiries();
    newCount = enquiries.filter((e) => e.status === "New").length;
  }

  return (
    <AdminClientLayout
      newEnquiriesCount={newCount}
      adminEmail={session?.email}
      adminName={session?.name}
    >
      {children}
    </AdminClientLayout>
  );
}
