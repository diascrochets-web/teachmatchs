import Link from "next/link";
import { notFound } from "next/navigation";
import { applyForJob } from "@/app/jobs/actions";
import { removeSavedJob, saveJob } from "@/app/dashboard/actions";
import { SiteHeader } from "@/components/site-header";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { pageMetadata, SITE_ORIGIN, jsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";

type JobDetail = {
  id: string;
  title: string;
  subject: string;
  school_level: string;
  employment_type: string;
  city: string;
  lga: string | null;
  state: string;
  salary_min: number | null;
  salary_max: number | null;
  description: string;
  requirements: string | null;
  application_deadline: string | null;
  created_at: string;
  school_profiles: { school_name: string; verification_status: string } | { school_name: string; verification_status: string }[];
};

function formatSalary(min: number | null, max: number | null) {
  const format = (amount: number) => `₦${new Intl.NumberFormat("en-NG").format(amount)}`;
  if (min !== null && max !== null) return `${format(min)} – ${format(max)}`;
  if (min !== null) return `From ${format(min)}`;
  if (max !== null) return `Up to ${format(max)}`;
  return "Salary not listed";
}

async function getPublicJob(jobId: string) {
  if (!isSupabaseConfigured()) return null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("jobs").select("id, title, subject, school_level, employment_type, city, lga, state, salary_min, salary_max, description, created_at, school_profiles!inner(school_name)").eq("id", jobId).eq("status", "published").maybeSingle();
    return data as unknown as JobDetail | null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params;
  const job = await getPublicJob(jobId);
  if (!job) return pageMetadata("Teaching job not found", "This teaching job is no longer available.", `/jobs/${jobId}`, { noIndex: true });
  const school = Array.isArray(job.school_profiles) ? job.school_profiles[0] : job.school_profiles;
  const location = [job.city, job.lga, job.state].filter(Boolean).join(", ");
  return {
    ...pageMetadata(`${job.title} in ${location}`, `${job.title} at ${school?.school_name ?? "a Nigerian school"} in ${location}. View the role details and apply on TeachMatchs.`, `/jobs/${job.id}`),
    openGraph: { type: "website" as const, title: `${job.title} in ${location} | TeachMatchs`, description: `Teaching opportunity at ${school?.school_name ?? "a Nigerian school"} in ${location}.`, url: `${SITE_ORIGIN}/jobs/${job.id}`, images: ["/opengraph-image"] },
  };
}

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ jobId: string }>;
  searchParams: Promise<{ applied?: string; error?: string }>;
}) {
  const [{ jobId }, query] = await Promise.all([params, searchParams]);
  if (!isSupabaseConfigured()) notFound();

  const supabase = await createClient();
  const [{ data }, { data: claims }] = await Promise.all([
    supabase.from("jobs").select("id, title, subject, school_level, employment_type, city, lga, state, salary_min, salary_max, description, requirements, application_deadline, created_at, school_profiles!inner(school_name, verification_status)").eq("id", jobId).eq("status", "published").maybeSingle(),
    supabase.auth.getClaims(),
  ]);
  if (!data) notFound();

  const job = data as unknown as JobDetail;
  const school = Array.isArray(job.school_profiles) ? job.school_profiles[0] : job.school_profiles;
  const location = [job.city, job.lga, job.state].filter(Boolean).join(", ");
  const employmentTypes: Record<string, string> = { "full-time": "FULL_TIME", "part-time": "PART_TIME", contract: "CONTRACTOR", temporary: "TEMPORARY", internship: "INTERN" };
  const jobPosting = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: new Date(job.created_at).toISOString(),
    ...(job.application_deadline ? { validThrough: new Date(`${job.application_deadline}T23:59:59+01:00`).toISOString() } : {}),
    employmentType: employmentTypes[job.employment_type] ?? "OTHER",
    hiringOrganization: { "@type": "Organization", name: school?.school_name ?? "TeachMatchs school" },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.city, addressRegion: job.state, addressCountry: "NG" } },
    ...(job.salary_min !== null || job.salary_max !== null ? { baseSalary: { "@type": "MonetaryAmount", currency: "NGN", value: { "@type": "QuantitativeValue", ...(job.salary_min !== null ? { minValue: job.salary_min } : {}), ...(job.salary_max !== null ? { maxValue: job.salary_max } : {}), unitText: "MONTH" } } } : {}),
    directApply: true,
  };
  const userId = claims?.claims?.sub;
  const [profileResult, savedResult, resumeResult] = userId
    ? await Promise.all([
        supabase.from("profiles").select("role").eq("id", userId).maybeSingle(),
        supabase.from("saved_jobs").select("job_id").eq("teacher_id", userId).eq("job_id", jobId).maybeSingle(),
        supabase.from("teacher_resumes").select("original_filename").eq("teacher_id", userId).maybeSingle(),
      ])
    : [{ data: null }, { data: null }, { data: null }];
  const profile = profileResult.data;
  const savedJob = savedResult.data;
  const resume = resumeResult.data;
  const isTeacher = profile?.role === "teacher";
  const isSignedIn = Boolean(userId);
  const errorMessage = query.error === "duplicate"
    ? "You’ve already applied for this role."
    : query.error === "details"
      ? "Please shorten your note and try again."
      : query.error
        ? "We couldn’t send your application. Please try again."
        : undefined;

  return (
    <main className="job-detail-page">
      <SiteHeader />
      <div className="job-detail-layout">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Teaching jobs", href: "/jobs" }, { label: job.title }]} />
        <Link className="job-detail-back" href="/jobs">← Back to search results</Link>
        <article className="job-detail-card">
          <p className="job-detail-school">{school?.school_name ?? "A TeachMatchs school"}{school?.verification_status === "approved" && <span> · Verified school</span>}</p>
          <h1>{job.title}</h1>
          <p className="job-detail-location">{[job.city, job.lga, job.state].filter(Boolean).join(", ")} · {job.school_level === "both" ? "Primary & secondary" : `${job.school_level} school`}</p>
          <div className="job-tags"><span>{job.subject}</span><span>{job.school_level === "both" ? "Primary & secondary" : job.school_level}</span><span>{job.employment_type.replaceAll("-", " ")}</span></div>
          <div className="job-detail-salary"><span>MONTHLY SALARY</span><strong>{formatSalary(job.salary_min, job.salary_max)}</strong></div>
          {(job.salary_min !== null || job.salary_max !== null) && <p className="job-salary-context">This is pay advertised by the school. Confirm gross or take-home pay and any allowances. <Link href="/salaries">See the salary guide</Link>.</p>}
          <p className="job-detail-posted">Posted {new Intl.DateTimeFormat("en-NG", { dateStyle: "long" }).format(new Date(job.created_at))}</p>
          <section className="job-detail-section"><h2>About the role</h2><p>{job.description}</p></section>
          {job.requirements && <section className="job-detail-section"><h2>What the school is looking for</h2><p>{job.requirements}</p></section>}
          {job.application_deadline && <p className="job-deadline">Apply by {new Intl.DateTimeFormat("en-NG", { dateStyle: "long" }).format(new Date(`${job.application_deadline}T00:00:00`))}</p>}
        </article>

        <aside className="apply-card">
          <p className="eyebrow">Apply on TeachMatchs</p>
          <h2>Take the next step</h2>
          <p className="apply-intro">Apply here on TeachMatchs. Your application and CV go to {school?.school_name ?? "the school"} shown in this listing; you won’t be sent to another website.</p>
          {isTeacher && <form action={savedJob ? removeSavedJob : saveJob} className="save-job-form"><input type="hidden" name="job_id" value={job.id} /><button className="button button-secondary" type="submit">{savedJob ? "Remove saved job" : "Save job"}</button></form>}
          {query.applied ? <p className="form-success" role="status">Your application has been sent to {school?.school_name ?? "the school"}.</p> : errorMessage ? <p className="form-error" role="alert">{errorMessage}</p> : null}
          {isTeacher && !query.applied ? (
            <form action={applyForJob} className="job-form apply-form">
              <input type="hidden" name="job_id" value={job.id} />
              <div className="form-field"><label htmlFor="cover_note">A note to the school <span>(optional)</span></label><textarea id="cover_note" name="cover_note" maxLength={2000} rows={5} placeholder="Share why this role feels like a good fit." /></div>
              <button className="button button-primary job-submit" type="submit">Apply for this role</button>
              <p className="apply-help">{resume?.original_filename ? `Your CV (${resume.original_filename}) will be available only to this school.` : <>Your application is sent to the school. <Link href="/dashboard/profile">Upload a CV</Link> so it is ready for their review.</>}</p>
            </form>
          ) : !isSignedIn ? (
            <div><p>Sign in as a teacher to send your application directly to the school.</p><Link className="button button-primary job-submit" href="/login">Log in to apply</Link><p className="apply-signup">New to TeachMatchs? <Link href="/register?type=teacher">Create a teacher account</Link></p></div>
          ) : !isTeacher ? <p>Teacher accounts can apply to this role. Switch to a teacher account to continue.</p> : null}
        </aside>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(jobPosting)} />
    </main>
  );
}
