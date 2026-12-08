import React from "react";
import CategoriesManager from "./CategoriesManager";
import { requireAdminSession } from "@/lib/auth/admin";
import { getAllCategories } from "@/lib/supabase/queries";

export const metadata = {
  title: "Categories Management | Admin | PVS Ayurvedics",
};

export default async function AdminCategoriesPage() {
  await requireAdminSession();
  const categories = await getAllCategories();
  return <CategoriesManager initialCategories={categories} />;
}
