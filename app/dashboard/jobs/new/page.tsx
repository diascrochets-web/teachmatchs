import Link from "next/link";
import { BrandWordmark } from "@/components/brand-wordmark";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";
import { SchoolJobPostForm } from "@/components/school-job-post-form";

export const metadata = pageMetadata("Post a teaching job", "Create a teaching vacancy for your school on TeachMatchs.", "/dashboard/jobs/new", { noIndex: true });
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { NigeriaLocationFields } from "@/components/nigeria-location-fields";

const messages: Record<string, string> = {
  configuration: "Connect Supabase before creating a job.",
  details: "Check the required fields, salary range, and description, then try again.",
  save: "We couldn't save this job. Please try again in a moment.",
};

export default async function NewJobPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (!isSupabaseConfigured()) redirect("/login");

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login");

  const [{ data: profile }, { data: school }, { error }] = await Promise.all([
    supabase.from("profiles").select("role").eq("id", userId).maybeSingle(),
    supabase.from("school_profiles").select("school_name, verification_status").eq("id", userId).maybeSingle(),
    searchParams,
  ]);

  if (profile?.role !== "school" || !school) redirect("/dashboard");
  const isApproved = school.verification_status === "approved";
  const errorMessage = error ? messages[error] : undefined;

  return (
    <main className="dashboard-shell school-post-page">
      <header className="dashboard-header school-post-header">
        <Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link>
        <nav className="dashboard-nav"><Link href="/dashboard/jobs">Your jobs</Link><Link href="/dashboard">Dashboard</Link><Link className="school-header-action" href="/help/employers">Hiring help <span aria-hidden="true">↗</span></Link></nav>
      </header>
      <section className="school-post-hero">
        <div className="school-post-hero-inner">
          <Link className="school-post-back" href="/dashboard/jobs"><span aria-hidden="true">←</span> Your jobs</Link>
          <div className="school-post-hero-copy">
            <p className="school-post-eyebrow"><span /> FOR SCHOOLS · {school.school_name}</p>
            <h1>Find the teacher<br /><em>your school needs.</em></h1>
            <p>Write one thoughtful post. Help great teachers understand the role, the school, and the opportunity.</p>
            <a href="#post-job-form" className="school-hero-cta">Create your job post <span aria-hidden="true">↓</span></a>
          </div>
          <div className="school-hero-art" aria-hidden="true">
            <div className="school-hero-card school-hero-card-back"><span>TEACH</span><strong>Good people<br />change futures.</strong></div>
            <div className="school-hero-card school-hero-card-main"><span className="school-hero-mark">✳</span><small>YOUR NEXT GREAT HIRE</small><strong>Start in<br />the classroom.</strong><i>TeachMatchs <b>↗</b></i></div>
            <span className="school-hero-orbit school-hero-orbit-one" /><span className="school-hero-orbit school-hero-orbit-two" />
          </div>
          <div className="school-post-hero-foot"><span>One listing, made for teaching</span><span>Built for schools across Nigeria</span></div>
        </div>
      </section>

      <section className="school-post-guide-strip" aria-label="A clear teaching job post has four parts">
        <span className="school-guide-intro">A clear post has</span>
        <span><b>01</b> The role</span><span><b>02</b> A real location</span><span><b>03</b> Pay and terms</span><span><b>04</b> What to expect</span>
      </section>

      <section className="school-post-content" id="post-job-form">
        <div className="school-content-heading"><div><p className="school-post-eyebrow"><span /> LET’S GET STARTED</p><h2>Tell teachers about the opening.</h2><p>Your school profile is attached automatically. Add the details below, then check the teacher-view preview.</p></div><span className="school-content-heading-mark" aria-hidden="true">↘</span></div>
        {!isApproved && <p className="form-notice">Your school is still being verified. You can prepare this listing now; it will stay as a draft until your school is approved. <Link href="/dashboard/verification">Submit verification documents →</Link></p>}
        <SchoolJobPostForm schoolName={school.school_name} isApproved={isApproved} errorMessage={errorMessage} />
      </section>

      <section className="school-post-writing-tip">
        <div><span className="school-post-eyebrow">WRITE FOR THE TEACHER</span><h2>Specific beats impressive.</h2><p>Help someone picture a real working day: the class, the subject, the people they’ll work with, and the support they can expect.</p></div>
        <div className="school-writing-example"><div><span>VAGUE</span><p>“We need a hardworking teacher. Attractive salary.”</p></div><i aria-hidden="true">→</i><div><span>CLEAR</span><p>“Teach English to Primary 4 and 5, lead one reading group each week, and earn ₦120,000–₦150,000 monthly.”</p></div></div>
      </section>
      <footer className="school-post-footer"><Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav><Link href="/help/employers">School help</Link><Link href="/dashboard/jobs">Your jobs</Link><Link href="/privacy-center">Privacy</Link></nav><span>Helping Nigerian schools meet great teachers.</span></footer>
    </main>
  );
}
