import React from "react";
import TestimonialsManager from "./TestimonialsManager";
import { requireAdminSession } from "@/lib/auth/admin";
import { getAllTestimonialsAdmin } from "@/lib/supabase/queries";

export const metadata = {
  title: "Testimonials Management | Admin | PVS Ayurvedics",
};

export default async function AdminTestimonialsPage() {
  await requireAdminSession();
  const testimonials = await getAllTestimonialsAdmin();
  return <TestimonialsManager initialTestimonials={testimonials} />;
}
