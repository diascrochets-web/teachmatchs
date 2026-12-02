"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isValidNigeriaLocation } from "@/lib/nigeria-locations";

export type TeacherProfileState = { error?: string; success?: string };

export async function updateTeacherProfile(
  _previousState: TeacherProfileState,
  formData: FormData,
): Promise<TeacherProfileState> {
  const fullName = String(formData.get("full_name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const state = String(formData.get("state") ?? "").trim();
  const lga = String(formData.get("lga") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const qualification = String(formData.get("qualification") ?? "").trim();
  const yearsExperience = Number(formData.get("years_experience"));
  const subjects = String(formData.get("subjects") ?? "")
    .split(",")
    .map((subject) => subject.trim())
    .filter(Boolean);

  if (fullName.length < 2 || fullName.length > 100) return { error: "Enter a name between 2 and 100 characters." };
  if (phone.length > 30) return { error: "Keep the phone number under 30 characters." };
  if (!isValidNigeriaLocation(state, lga) || !city || city.length > 120) {
    return { error: "Choose a valid Nigerian state and LGA, then enter your town or area." };
  }
  if (qualification.length > 160) return { error: "Keep your qualification under 160 characters." };
  if (!Number.isInteger(yearsExperience) || yearsExperience < 0 || yearsExperience > 60) {
    return { error: "Enter a valid number of years from 0 to 60." };
  }
  if (subjects.length > 20 || subjects.some((subject) => subject.length > 60)) {
    return { error: "Add up to 20 subjects or class levels, each under 60 characters." };
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login?next=%2Fdashboard%2Fprofile");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
  if (profile?.role !== "teacher") redirect("/dashboard");

  const { error: teacherError } = await supabase.from("teacher_profiles").update({
    state,
    lga,
    city,
    qualification: qualification || null,
    years_experience: yearsExperience,
    subjects,
  }).eq("id", userId);
  if (teacherError) return { error: "We couldn’t save your teaching details. Please try again." };

  const { error: profileError } = await supabase.from("profiles").update({ full_name: fullName, phone: phone || null }).eq("id", userId);
  if (profileError) return { error: "Your teaching details were saved, but your contact details were not. Please save again." };

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/profile");
  return { success: "Your profile has been updated." };
}
