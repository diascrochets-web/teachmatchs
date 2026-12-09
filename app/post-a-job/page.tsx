import Link from "next/link";
import { BrandWordmark } from "@/components/brand-wordmark";
import { SchoolJobPostForm } from "@/components/school-job-post-form";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Post a teaching job",
  "Prepare a teaching job post, then sign in with a school account to save it and meet educators across Nigeria.",
  "/post-a-job",
);

const steps = [
  { number: "01", title: "Describe the role", copy: "Add the subject, class level, responsibilities, and the kind of teacher your school needs." },
  { number: "02", title: "Choose your location", copy: "Help teachers find the opportunity by state, LGA, and town across Nigeria." },
  { number: "03", title: "Meet the right teachers", copy: "Review applications and keep your hiring conversations together in one place." },
];
const formErrors: Record<string, string> = {
  details: "Please check the required fields, salary range, and job description, then try again.",
  save: "We couldn’t save this job. Your school account may need to finish verification first. Please try again.",
};

export default async function PostAJobPage({ searchParams }: { searchParams: Promise<{ signin?: string; error?: string }> }) {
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
      // Keep the public school posting page available if auth cannot be reached.
    }
  }
  return (
    <main className="school-entry-page">
      <header className="school-entry-header">
        <Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link>
        <nav aria-label="School hiring navigation">
          <Link href="/employers">For schools</Link>
          <Link href="/jobs">Find teaching jobs</Link>
          {signedInSchool ? <Link className="school-entry-login" href="/dashboard">School dashboard</Link> : <Link className="school-entry-login" href="/login?type=school&next=%2Fdashboard%2Fjobs%2Fnew">School sign in</Link>}
        </nav>
      </header>

      <section className="school-entry-hero">
        <div className="school-entry-copy">
          <p className="school-post-eyebrow"><span /> A HIRING SPACE FOR NIGERIAN SCHOOLS</p>
          <h1>Find the teacher<br /><em>your school needs.</em></h1>
          <p>Start a teaching job post, show educators what makes the role right for them, and find your next great match.</p>
          <div className="school-entry-actions">
            <Link className="school-entry-primary" href="#school-job-form">Start your job post <span aria-hidden="true">↓</span></Link>
            <Link className="school-entry-secondary" href="/register?type=school">Create a school account</Link>
          </div>
          <p className="school-entry-note">{signedInSchool ? `Posting for ${schoolName}.` : "Prepare your post before signing in. Teachers use their own sign-in page."}</p>
        </div>
        <aside className="school-entry-preview" aria-label="Example job post shown to teachers">
          <div className="school-entry-preview-top"><span>TEACHER VIEW</span><span>✳ TeachMatchs</span></div>
          <article>
            <p className="school-entry-preview-label">EXAMPLE TEACHING ROLE</p>
            <h2>Primary Mathematics Teacher</h2>
            <p className="school-entry-preview-school">A school in Lagos, Nigeria</p>
            <div className="school-entry-preview-tags"><span>Primary</span><span>Full-time</span><span>Mathematics</span></div>
            <p className="school-entry-preview-salary">Monthly salary shown clearly</p>
            <p className="school-entry-preview-description">Give teachers a clear picture of the classes, the day-to-day work, and the support your school offers.</p>
            <span className="school-entry-preview-apply">A simple application starts here <b aria-hidden="true">↗</b></span>
          </article>
          <p className="school-entry-preview-caption">Your published role will appear to teachers in this format.</p>
        </aside>
        <div className="school-entry-hero-foot"><span>Made for teaching roles</span><span>For schools in every state</span></div>
      </section>

      <section className="school-post-content school-entry-form-content" id="school-job-form">
        <div className="school-content-heading"><div><p className="school-post-eyebrow"><span /> YOUR SCHOOL’S NEXT OPENING</p><h2>Start with the details teachers need.</h2><p>Fill in the role, location, pay, and expectations. Your details stay in this browser while you sign in or create your school account.</p></div><span className="school-content-heading-mark" aria-hidden="true">↘</span></div>
        {query.signin === "school" && !signedInSchool && <p className="form-notice">Sign in with a school account to post your job. Teacher sign-in is separate. <Link href="/login?type=school&next=%2Fdashboard%2Fjobs%2Fnew">School sign in →</Link></p>}
        {query.error === "configuration" && <p className="form-notice">Your job details are ready. Connect your school account to save and publish the role.</p>}
        <SchoolJobPostForm schoolName={schoolName} isApproved={isApproved} publicAccess={!signedInSchool} errorMessage={query.error ? formErrors[query.error] : undefined} />
      </section>

      <section className="school-entry-process" aria-labelledby="school-entry-process-title">
        <div className="school-entry-process-heading"><p className="school-post-eyebrow">A CLEARER WAY TO HIRE</p><h2 id="school-entry-process-title">From opening to opportunity.</h2><p>Set up your school once, then focus on finding the right teacher.</p></div>
        <div className="school-entry-steps">{steps.map((step) => <article key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div>
      </section>

      <section className="school-entry-bottom-cta"><div><p className="school-post-eyebrow">READY TO START?</p><h2>Your next teacher could be one post away.</h2><p>Sign in as a school to post a role, or create a school account to get started.</p></div><div className="school-entry-actions"><Link className="school-entry-primary" href="#school-job-form">Start a job post <span aria-hidden="true">↓</span></Link><Link className="school-entry-secondary" href="/login?type=school&next=%2Fdashboard%2Fjobs%2Fnew">Already have a school account? Sign in</Link></div></section>

      <footer className="school-entry-footer"><Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav aria-label="Footer navigation"><Link href="/employers">For schools</Link><Link href="/help/employers">School help</Link><Link href="/terms">Terms</Link><Link href="/privacy-center">Privacy</Link></nav><span>Helping Nigerian schools meet great teachers.</span></footer>
    </main>
  );
}
