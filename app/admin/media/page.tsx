import React from "react";
import MediaManager from "./MediaManager";
import { requireAdminSession } from "@/lib/auth/admin";

export const metadata = {
  title: "Cloudinary Media Library | Admin | PVS Ayurvedics",
};

export default async function AdminMediaPage() {
  await requireAdminSession();
  return <MediaManager />;
}
