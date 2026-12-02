"use server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type PasswordResetRequestState = { error?: string; success?: string };

export async function requestPasswordReset(
  _previousState: PasswordResetRequestState,
  formData: FormData,
): Promise<PasswordResetRequestState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }
  if (!isSupabaseConfigured()) return { error: "Password recovery is not available right now. Please try again later." };

  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const redirectTo = new URL("/auth/callback?next=/reset-password", new URL(siteUrl).origin).toString();
    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) return { error: "We couldn’t send a reset link right now. Wait a moment and try again." };
    return { success: "If an account uses that email, a reset link is on its way. Check your inbox and spam folder." };
  } catch {
    return { error: "We couldn’t send a reset link right now. Wait a moment and try again." };
  }
}
