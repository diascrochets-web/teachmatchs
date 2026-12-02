"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function updateSchoolVerification(formData: FormData) {
  const schoolId = String(formData.get("school_id") ?? "");
  const status = String(formData.get("status") ?? "");
  const notes = String(formData.get("verification_notes") ?? "").trim();
  if (!/^[0-9a-f-]{36}$/i.test(schoolId) || !["approved", "rejected", "pending"].includes(status) || notes.length > 1000 || (status === "rejected" && notes.length < 8)) {
    redirect("/dashboard/verification/review?error=details");
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("is_admin").eq("id", userId).maybeSingle();
  if (!profile?.is_admin) redirect("/dashboard");

  if (status === "approved") {
    const { count, error: documentsError } = await supabase.from("school_verification_documents")
      .select("id", { count: "exact", head: true })
      .eq("school_id", schoolId);
    if (documentsError) redirect("/dashboard/verification/review?error=save");
    if (!count) redirect("/dashboard/verification/review?error=documents");
  }

  const { error } = await supabase.from("school_profiles").update({
    verification_status: status,
    verification_notes: notes || null,
  }).eq("id", schoolId);
  if (error) redirect("/dashboard/verification/review?error=save");

  revalidatePath("/dashboard/verification/review");
  revalidatePath("/dashboard/verification");
  revalidatePath("/dashboard/jobs");
  revalidatePath("/schools");
  redirect("/dashboard/verification/review?updated=1");
}
