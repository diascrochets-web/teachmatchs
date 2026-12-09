"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { isValidNigeriaLocation } from "@/lib/nigeria-locations";

export type RegistrationState = {
  error?: string;
  success?: string;
};

export async function registerAccount(
  _previousState: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  if (!isSupabaseConfigured()) {
    return { error: "Connect a Supabase project to enable account registration." };
  }

  const accountType = String(formData.get("account_type") ?? "");
  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const phone = String(formData.get("phone") ?? "").trim();
  const state = String(formData.get("state") ?? "").trim();
  const lga = String(formData.get("lga") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();

  if (!(["teacher", "school"] as const).includes(accountType as "teacher" | "school")) {
    return { error: "Choose whether you are joining as a teacher or a school." };
  }
  if (!fullName || !email || !state || !city || !lga) {
    return { error: "Please complete all required fields, including your LGA." };
  }
  if (!isValidNigeriaLocation(state, lga)) return { error: "Choose a Local Government Area in the selected state." };
  const metadata: Record<string, string | string[]> = {
    account_type: accountType,
    full_name: fullName,
    phone,
    state,
    lga,
    city,
  };

  if (accountType === "teacher") {
    metadata.qualification = String(formData.get("qualification") ?? "").trim();
    const yearsExperience = Number(formData.get("years_experience") ?? "0");
    if (!Number.isInteger(yearsExperience) || yearsExperience < 0 || yearsExperience > 60) {
      return { error: "Choose a valid number of years of teaching experience." };
    }
    metadata.years_experience = String(yearsExperience);
    metadata.subjects = String(formData.get("subjects") ?? "")
      .split(",")
      .map((subject) => subject.trim())
      .filter(Boolean);
  } else {
    metadata.school_name = String(formData.get("school_name") ?? "").trim();
    metadata.school_type = String(formData.get("school_type") ?? "");
    if (
      !metadata.school_name ||
      !["primary", "secondary", "both", "other"].includes(metadata.school_type as string)
    ) {
      return { error: "Add your school name and school type to continue." };
    }
  }

  let finishedGoogleOnboarding = false;
  try {
    const supabase = await createClient();
    const { data: { user: currentUser } } = await supabase.auth.getUser();
    if (!currentUser && password.length < 10) return { error: "Use a password with at least 10 characters." };
    if (currentUser) {
      const { error } = await supabase.auth.updateUser({ data: metadata });
      if (error) return { error: error.message };
      const { data: profile } = await supabase.from("profiles").select("id").eq("id", currentUser.id).maybeSingle();
      if (!profile) return { error: "Google account setup is not ready yet. Please try again after the account setup update is deployed." };
      finishedGoogleOnboarding = true;
    } else {
      const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
      const emailRedirectTo = new URL("/auth/callback", origin);
      if (accountType === "school") emailRedirectTo.searchParams.set("next", "/dashboard/jobs/new");
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
          emailRedirectTo: emailRedirectTo.toString(),
        },
      });

      if (error) return { error: error.message };
      return { success: "Check your email for a confirmation link to finish creating your account." };
    }
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "We could not create your account. Please try again.",
    };
  }
  if (finishedGoogleOnboarding) redirect(accountType === "school" ? "/dashboard/jobs/new" : "/dashboard");
  return { error: "We could not finish setting up your account. Please try again." };
}
