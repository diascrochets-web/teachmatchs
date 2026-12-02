"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function updateSchoolPublicProfile(formData: FormData) {
  const description = String(formData.get("description") ?? "").trim();
  const websiteInput = String(formData.get("website") ?? "").trim();
  let website: string | null = null;

  if (description.length > 1200) redirect("/dashboard/school-profile?error=description");
  if (websiteInput) {
    try {
      const parsed = new URL(websiteInput);
      if (parsed.protocol !== "https:" || !parsed.hostname.includes(".")) throw new Error("Invalid website");
      website = parsed.toString();
    } catch {
      redirect("/dashboard/school-profile?error=website");
    }
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login?next=%2Fdashboard%2Fschool-profile");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
  if (profile?.role !== "school") redirect("/dashboard");

  const { error } = await supabase.from("school_profiles").update({ description, website }).eq("id", userId);
  if (error) redirect("/dashboard/school-profile?error=save");

  revalidatePath("/dashboard/school-profile");
  revalidatePath("/schools");
  revalidatePath(`/schools/${userId}`);
  redirect("/dashboard/school-profile?saved=1");
}
