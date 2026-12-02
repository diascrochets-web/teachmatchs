"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/env";

type Props = { next?: string; label?: string; className?: string };

export function GoogleAuthButton({ next = "/dashboard", label = "Continue with Google", className = "" }: Props) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function continueWithGoogle() {
    setError("");
    if (!isSupabaseConfigured()) {
      setError("Connect Supabase to enable Google sign-in.");
      return;
    }

    setPending(true);
    const supabase = createClient();
    const redirectTo = new URL("/auth/callback", window.location.origin);
    redirectTo.searchParams.set("next", next);
    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: redirectTo.toString(), queryParams: { prompt: "select_account" } },
    });

    if (authError) {
      setError(authError.message);
      setPending(false);
    }
  }

  return (
    <div className="google-auth-wrap">
      <button className={`google-auth-button ${className}`} type="button" onClick={continueWithGoogle} disabled={pending}>
        <svg aria-hidden="true" viewBox="0 0 48 48" width="19" height="19"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.7-.4-4H24v7.6h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-14.9Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.7a12 12 0 0 1 0-7.4V15H5.8a20 20 0 0 0 0 18l6.8-5.3Z"/><path fill="#EA4335" d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.8 15l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z"/></svg>
        <span>{pending ? "Connecting…" : label}</span>
      </button>
      {error && <p className="form-message form-error" role="alert">{error}</p>}
    </div>
  );
}
