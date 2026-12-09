import Link from "next/link";
import { BrandWordmark } from "@/components/brand-wordmark";
import { SchoolJobPostForm } from "@/components/school-job-post-form";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Create a school job post",
  "Write and preview a teaching vacancy for your school on TeachMatchs.",
  "/post-a-job/create",
);

const formErrors: Record<string, string> = {
  details: "Please check the required fields, salary range, and job description, then try again.",
  save: "We couldn’t save this job. Your school account may need to finish verification first. Please try again.",
  configuration: "Job posting is not available yet. Please try again later.",
};

export default async function CreateSchoolJobPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  let schoolName = "Your school";
  let isApproved = false;
  let signedInSchool = false;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const { data: claims } = await supabase.auth.getClaims();
      const userId = claims?.claims?.sub;
      if (userId) {
        const [{ data: profile }, { data: school }] = await Promise.all([
          supabase.from("profiles").select("role").eq("id", userId).maybeSingle(),
          supabase.from("school_profiles").select("school_name, verification_status").eq("id", userId).maybeSingle(),
        ]);
        if (profile?.role === "school" && school) {
          schoolName = school.school_name;
          isApproved = school.verification_status === "approved";
          signedInSchool = true;
        }
      }
    } catch {
      // Keep the form reachable; its submit action will request school sign-in.
    }
  }

  return (
    <main className="school-entry-page">
      <header className="school-entry-header">
        <Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link>
        <nav aria-label="School hiring navigation">
          <Link href="/post-a-job">Hiring guide</Link>
          <Link href="/help/employers">Employer help</Link>
          {signedInSchool
            ? <Link className="school-entry-login" href="/dashboard">School dashboard</Link>
            : <Link className="school-entry-login" href="/register?type=school">Create school account</Link>}
        </nav>
      </header>

      <section className="school-post-content school-entry-form-content" id="school-job-form">
        <div className="school-content-heading">
          <div>
            <p className="school-post-eyebrow"><span /> YOUR SCHOOL’S NEXT OPENING</p>
            <h1>Tell teachers about the role.</h1>
            <p>Share the details clearly. Your live preview updates as you write.</p>
          </div>
          <Link className="school-entry-secondary" href="/post-a-job">Back to the hiring guide</Link>
        </div>
        {query.error && <p className="form-notice" role="alert">{formErrors[query.error] ?? "We couldn’t save this job. Please review the details and try again."}</p>}
        {!signedInSchool && <p className="form-notice">You can prepare a draft here. Saving or publishing requires a school account. <Link href="/register?type=school">Create a school account →</Link></p>}
        <SchoolJobPostForm schoolName={schoolName} isApproved={isApproved} publicAccess={!signedInSchool} />
      </section>

      <footer className="school-entry-footer">
        <Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link>
        <nav aria-label="Footer navigation"><Link href="/post-a-job">Hiring guide</Link><Link href="/help/employers">Employer help</Link><Link href="/terms">Terms</Link><Link href="/privacy-center">Privacy</Link></nav>
        <span>Helping Nigerian schools meet great teachers.</span>
      </footer>
    </main>
  );
}
