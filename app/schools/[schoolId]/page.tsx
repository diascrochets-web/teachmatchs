import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoPageShell } from "@/components/info-page-shell";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { pageMetadata, jsonLd, SITE_ORIGIN } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";

type School = {
  id: string;
  school_name: string;
  school_type: string;
  state: string;
  lga: string | null;
  city: string;
  description: string | null;
  website: string | null;
};

type Review = { id: string; rating: number; title: string; body: string; created_at: string };
type Job = {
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
  created_at: string;
};

export async function generateMetadata({ params }: { params: Promise<{ schoolId: string }> }) {
  const { schoolId } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(schoolId) || !isSupabaseConfigured()) return pageMetadata("School profile not found", "This school profile is not available.", `/schools/${schoolId}`, { noIndex: true });
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("school_profiles").select("school_name, city, state").eq("id", schoolId).eq("verification_status", "approved").maybeSingle();
    if (!data) return pageMetadata("School profile not found", "This school profile is not available.", `/schools/${schoolId}`, { noIndex: true });
    return pageMetadata(`${data.school_name} · ${data.city}, ${data.state}`, `Explore verified school details, teacher reviews, and open teaching jobs at ${data.school_name} in ${data.city}, ${data.state}.`, `/schools/${schoolId}`);
  } catch {
    return pageMetadata("School profile", "Explore verified schools and open teaching jobs in Nigeria.", `/schools/${schoolId}`, { noIndex: true });
  }
}

function schoolTypeLabel(type: string) {
  if (type === "both") return "Primary and secondary school";
  return `${type.charAt(0).toUpperCase()}${type.slice(1)} school`;
}

function salaryLabel(min: number | null, max: number | null) {
  const format = (amount: number) => `₦${new Intl.NumberFormat("en-NG").format(amount)}`;
  if (min !== null && max !== null) return `${format(min)}–${format(max)} monthly`;
  if (min !== null) return `From ${format(min)} monthly`;
  if (max !== null) return `Up to ${format(max)} monthly`;
  return "Pay not listed";
}

export default async function SchoolProfilePage({ params }: { params: Promise<{ schoolId: string }> }) {
  const { schoolId } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(schoolId) || !isSupabaseConfigured()) notFound();

  const supabase = await createClient();
  const [{ data: schoolData }, { data: reviewData, count: publishedReviewCount }, { data: jobData, count: openJobCount }] = await Promise.all([
    supabase
      .from("school_profiles")
      .select("id, school_name, school_type, state, lga, city, description, website")
      .eq("id", schoolId)
      .eq("verification_status", "approved")
      .maybeSingle(),
    supabase
      .from("school_reviews")
      .select("id, rating, title, body, created_at", { count: "exact" })
      .eq("school_id", schoolId)
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(30),
    supabase
      .from("jobs")
      .select("id, title, subject, school_level, employment_type, city, lga, state, salary_min, salary_max, created_at", { count: "exact" })
      .eq("school_id", schoolId)
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(30),
  ]);

  if (!schoolData) notFound();
  const school = schoolData as School;
  const reviews = (reviewData ?? []) as Review[];
  const jobs = (jobData ?? []) as Job[];
  const reviewCount = publishedReviewCount ?? reviews.length;
  const jobCount = openJobCount ?? jobs.length;
  const averageRating = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : null;

  return (
    <InfoPageShell
      title={school.school_name}
      description={`${schoolTypeLabel(school.school_type)} in ${[school.city, school.lga, school.state].filter(Boolean).join(", ")}.`}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Schools", href: "/schools" }, { label: school.school_name }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        name: school.school_name,
        url: `${SITE_ORIGIN}/schools/${school.id}`,
        description: school.description ?? undefined,
        address: { "@type": "PostalAddress", addressLocality: school.city, addressRegion: school.state, addressCountry: "NG" },
      })} />
      <div className="school-profile-trust"><span className="school-verified-badge"><span aria-hidden="true">✓</span> Verified school</span><span>TeachMatchs has reviewed this school profile.</span></div>

      <dl className="school-profile-facts">
        <div><dt>Location</dt><dd>{[school.city, school.lga, school.state].filter(Boolean).join(", ")}</dd></div>
        <div><dt>School type</dt><dd>{schoolTypeLabel(school.school_type)}</dd></div>
        <div><dt>Open teaching jobs</dt><dd>{jobCount}</dd></div>
        <div><dt>Teacher reviews</dt><dd>{averageRating === null ? "No published reviews yet" : `${averageRating.toFixed(1)} / 5 · average of the latest ${reviews.length} published reviews`}</dd></div>
      </dl>

      {(school.description || school.website) && <section className="school-profile-section school-profile-about" aria-labelledby="school-about"><div className="school-profile-section-heading"><div><p className="eyebrow">About the school</p><h2 id="school-about">A little more about {school.school_name}</h2></div></div>{school.description && <p>{school.description}</p>}{school.website && <a href={school.website} target="_blank" rel="noreferrer">Visit the school website <span aria-hidden="true">↗</span></a>}</section>}

      <section className="school-profile-section" aria-labelledby="school-open-jobs">
        <div className="school-profile-section-heading"><div><p className="eyebrow">Your next classroom</p><h2 id="school-open-jobs">Open teaching jobs</h2></div></div>
        {jobs.length ? (
          <div className="school-profile-job-list">
            {jobs.map((job) => (
              <article className="school-profile-job" key={job.id}>
                <div><h3><Link href={`/jobs/${job.id}`}>{job.title}</Link></h3><p>{job.subject} · {job.school_level === "both" ? "Primary and secondary" : job.school_level} · {[job.city, job.lga, job.state].filter(Boolean).join(", ")}</p></div>
                <div className="school-profile-job-action"><span>{salaryLabel(job.salary_min, job.salary_max)}</span><Link href={`/jobs/${job.id}`}>View job <span aria-hidden="true">→</span></Link></div>
              </article>
            ))}
          </div>
        ) : (
          <div className="school-directory-empty"><h3>No open roles right now</h3><p>Check back later to see new teaching opportunities from this school.</p><Link href="/jobs">Browse all teaching jobs</Link></div>
        )}
      </section>

      <section className="school-profile-section" aria-labelledby="school-teacher-reviews">
        <div className="school-profile-section-heading"><div><p className="eyebrow">Shared by teachers</p><h2 id="school-teacher-reviews">Reviews</h2></div><Link href="/company-reviews">All school reviews <span aria-hidden="true">→</span></Link></div>
        {reviews.length ? (
          <div className="public-review-list school-profile-review-list">
            {reviews.map((review) => (
              <article className="feature-card public-review-card" key={review.id}>
                <p className="eyebrow">Verified application · {new Intl.DateTimeFormat("en-NG", { dateStyle: "long" }).format(new Date(review.created_at))}</p>
                <div className="review-rating" aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)} <span>{review.rating}/5</span></div>
                <h3>{review.title}</h3><p>{review.body}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="school-directory-empty"><h3>No published reviews yet</h3><p>Reviews from teachers with verified applications appear after moderation.</p></div>
        )}
      </section>

      <p className="school-profile-review-note">Applied to this school through TeachMatchs? <Link href="/dashboard/reviews">Share your experience</Link>. Reviews are checked before they are published.</p>
    </InfoPageShell>
  );
}
