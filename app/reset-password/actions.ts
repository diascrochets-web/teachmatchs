"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type PasswordUpdateState = { error?: string; success?: string };

export async function updatePassword(
  _previousState: PasswordUpdateState,
  formData: FormData,
): Promise<PasswordUpdateState> {
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("password_confirmation") ?? "");
  if (password.length < 10 || password.length > 128) return { error: "Use a password between 10 and 128 characters." };
  if (password !== confirmation) return { error: "The passwords don’t match. Check them and try again." };
  if (!isSupabaseConfigured()) return { error: "Password recovery is not available right now. Please try again later." };

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) redirect("/login?error=recovery");

  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "We couldn’t update your password. Request a fresh reset link and try again." };
  return { success: "Your password has been updated. You can now log in with it." };
}
