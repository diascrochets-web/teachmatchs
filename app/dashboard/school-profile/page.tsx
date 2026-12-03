import Link from "next/link";
import { redirect } from "next/navigation";
import { BrandWordmark } from "@/components/brand-wordmark";
import { updateSchoolPublicProfile } from "@/app/dashboard/school-profile/actions";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("School profile", "Update your school details and public hiring profile.", "/dashboard/school-profile", { noIndex: true });

export default async function EditSchoolProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const query = await searchParams;
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login?next=%2Fdashboard%2Fschool-profile");

  const [{ data: profile }, { data: school }] = await Promise.all([
    supabase.from("profiles").select("role").eq("id", userId).maybeSingle(),
    supabase.from("school_profiles").select("school_name, verification_status, description, website").eq("id", userId).maybeSingle(),
  ]);
  if (profile?.role !== "school" || !school) redirect("/dashboard");

  const errorMessage = query.error === "website"
    ? "Enter a complete website address that starts with https://."
    : query.error === "description"
      ? "Keep the school description under 1,200 characters."
      : query.error
        ? "We couldn’t save the public details. Please try again."
        : undefined;

  return <main className="dashboard-shell feature-page">
    <header className="dashboard-header"><Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav className="dashboard-nav"><Link href="/dashboard">Dashboard</Link><Link href={`/schools/${userId}`}>Preview school page</Link></nav></header>
    <section className="feature-heading"><p className="eyebrow">School account · {school.verification_status}</p><h1>Public school profile.</h1><p>Help teachers understand your school before they apply. Verified identity details stay under review control.</p></section>
    {query.saved && <p className="form-success" role="status">Your public details have been saved.</p>}
    {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
    <section className="feature-card"><h2>{school.school_name}</h2><p className="feature-muted">School name, type, and location are checked during verification. To update those identity details, contact TeachMatchs support.</p>
      <form className="school-public-profile-form" action={updateSchoolPublicProfile}>
        <label className="form-field"><span>About your school <small>(optional)</small></span><textarea name="description" maxLength={1200} rows={7} defaultValue={school.description ?? ""} placeholder="Share your learning approach, school community, and what teachers can expect when they work here." /></label>
        <label className="form-field"><span>School website <small>(optional)</small></span><input name="website" type="url" maxLength={400} defaultValue={school.website ?? ""} placeholder="https://yourschool.ng" /></label>
        <p className="feature-muted">Only add public information. Do not include student names or private contact details.</p>
        <button className="button button-primary" type="submit">Save public profile</button>
      </form>
    </section>
  </main>;
}
