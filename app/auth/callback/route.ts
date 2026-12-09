import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export async function GET(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.redirect(new URL("/?error=configuration", request.url));
  }

  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const requestedNext = searchParams.get("next") ?? "/dashboard";
  const allowedNext = new Set([
    "/dashboard",
    "/dashboard/jobs/new",
    "/post-a-job/create",
    "/reset-password",
    "/register?oauth=google",
    "/register?oauth=google&type=teacher",
    "/register?oauth=google&type=school",
    "/register?oauth=email&type=teacher",
  ]);
  const next = allowedNext.has(requestedNext) ? requestedNext : "/dashboard";
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase.from("profiles").select("id, role").eq("id", user.id).maybeSingle();
        if (!profile) return NextResponse.redirect(new URL(next, origin));
        if (requestedNext === "/register?oauth=google&type=school" && profile.role === "school") {
          return NextResponse.redirect(new URL("/post-a-job/create", origin));
        }
        if (profile.role === "school" && requestedNext === "/post-a-job/create") {
          return NextResponse.redirect(new URL("/post-a-job/create", origin));
        }
      }
      if (next === "/reset-password") return NextResponse.redirect(new URL(next, origin));
      return NextResponse.redirect(new URL("/dashboard", origin));
    }
  }

  const fallback = next === "/reset-password" ? "/forgot-password" : "/register?error=confirmation";
  return NextResponse.redirect(new URL(fallback, origin));
}
