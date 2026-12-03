import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { InfoPageShell } from "@/components/info-page-shell";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = pageMetadata("Teaching salaries in Nigeria", "Explore reported teaching salary ranges in Nigeria and learn what to check when reviewing a job offer.", "/salaries");

type SalaryJob = {
  id: string;
  title: string;
  subject: string;
  school_level: string;
  city: string;
  lga: string | null;
  state: string;
  salary_min: number | null;
  salary_max: number | null;
  created_at: string;
};

type SalaryGroup = { key: string; subject: string; level: string; state: string; jobs: SalaryJob[] };

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function formatNaira(value: number) {
  return `₦${new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(value)}`;
}

function salaryRange(jobs: SalaryJob[]) {
  const minimums = jobs.map((job) => job.salary_min ?? job.salary_max).filter((value): value is number => value !== null);
  const maximums = jobs.map((job) => job.salary_max ?? job.salary_min).filter((value): value is number => value !== null);
  if (!minimums.length || !maximums.length) return "";
  const low = Math.min(...minimums);
  const high = Math.max(...maximums);
  return low === high ? `${formatNaira(low)} monthly` : `${formatNaira(low)}–${formatNaira(high)} monthly`;
}

function levelLabel(level: string) {
  if (level === "both") return "Primary and secondary";
  return level.charAt(0).toUpperCase() + level.slice(1);
}

export default async function SalariesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; location?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = firstParam(params.q).trim();
  const location = firstParam(params.location).trim();
  let allSalaryJobs: SalaryJob[] = [];
  let unavailable = !isSupabaseConfigured();
  let lastUpdated: string | null = null;

  if (!unavailable) {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("jobs")
      .select("id, title, subject, school_level, city, lga, state, salary_min, salary_max, created_at, school_profiles!inner(school_name, verification_status)")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(1000);
    unavailable = Boolean(error);
    allSalaryJobs = ((data ?? []) as unknown as SalaryJob[]).filter((job) => job.salary_min !== null || job.salary_max !== null);
    lastUpdated = allSalaryJobs[0]?.created_at ?? null;
  }

  const normalizedQuery = query.toLocaleLowerCase("en-NG");
  const normalizedLocation = location.toLocaleLowerCase("en-NG");
  const matchedJobs = allSalaryJobs.filter((job) => {
    const role = `${job.title} ${job.subject} ${job.school_level}`.toLocaleLowerCase("en-NG");
    const place = `${job.city} ${job.lga ?? ""} ${job.state}`.toLocaleLowerCase("en-NG");
    return (!normalizedQuery || role.includes(normalizedQuery)) && (!normalizedLocation || place.includes(normalizedLocation));
  });

  const groups = new Map<string, SalaryGroup>();
  for (const job of matchedJobs) {
    const key = `${job.subject.toLocaleLowerCase("en-NG")}|${job.school_level}|${job.state.toLocaleLowerCase("en-NG")}`;
    const existing = groups.get(key);
    if (existing) existing.jobs.push(job);
    else groups.set(key, { key, subject: job.subject, level: job.school_level, state: job.state, jobs: [job] });
  }

  const salaryGroups = Array.from(groups.values()).sort((a, b) => b.jobs.length - a.jobs.length || a.subject.localeCompare(b.subject));
  const enoughData = salaryGroups.filter((group) => group.jobs.length >= 5);
  const jobSearchParams = new URLSearchParams();
  if (query) jobSearchParams.set("q", query);
  if (location) jobSearchParams.set("location", location);
  const jobsHref = query || location ? `/jobs?${jobSearchParams.toString()}` : "/jobs";

  return (
    <InfoPageShell
      title="Teacher salaries in Nigeria"
      description="Explore monthly pay disclosed in current TeachMatchs teaching job listings. Search by role, subject, or location."
    >
      <form className="salary-search-form" action="/salaries" method="get">
        <label><span>Role or subject</span><input name="q" defaultValue={query} placeholder="For example, Primary teacher or Mathematics" /></label>
        <label><span>City, LGA, or state</span><input name="location" defaultValue={location} placeholder="For example, Ikeja or Enugu" /></label>
        <button className="button button-primary" type="submit">Explore pay</button>
      </form>

      <section className="salary-explorer" aria-labelledby="salary-results-title">
        <div className="salary-section-heading"><div><p className="eyebrow">Advertised monthly pay</p><h2 id="salary-results-title">Salary listings that match</h2></div><Link href="/jobs">Browse all teaching jobs <span aria-hidden="true">→</span></Link></div>
        {unavailable ? (
          <p className="info-page-notice">Salary listings are temporarily unavailable. Please try again shortly.</p>
        ) : salaryGroups.length ? (
          <>
            {enoughData.length ? (
              <div className="salary-results-grid">
                {enoughData.map((group) => (
                  <article className="salary-result-card" key={group.key}>
                    <p>{group.subject} · {levelLabel(group.level)} · {group.state}</p>
                    <h3>{salaryRange(group.jobs)}</h3>
                    <span>Based on {group.jobs.length} current salary-listed roles</span>
                    <Link href={`/jobs?q=${encodeURIComponent(group.subject)}&location=${encodeURIComponent(group.state)}`}>View these roles <span aria-hidden="true">→</span></Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="salary-data-empty">
                <h3>We need more listed salaries to show a range.</h3>
                <p>{matchedJobs.length} matching {matchedJobs.length === 1 ? "job includes" : "jobs include"} pay information. TeachMatchs shows a summary only when a role and state have at least five current listings.</p>
                <Link href={jobsHref}>See salary-listed jobs <span aria-hidden="true">→</span></Link>
              </div>
            )}
            {enoughData.length > 0 && salaryGroups.some((group) => group.jobs.length < 5) && <p className="salary-small-sample-note">Some matching role and state groups have fewer than five listed salaries, so no range is shown for those groups.</p>}
          </>
        ) : (
          <div className="salary-data-empty">
            <h3>{query || location ? "No salary-listed jobs match your search yet." : "Salary information will appear as schools list pay."}</h3>
            <p>There are no matching published roles with disclosed pay yet. We won’t estimate a salary without TeachMatchs listing data.</p>
            <Link href="/jobs">Browse current teaching jobs <span aria-hidden="true">→</span></Link>
          </div>
        )}
        {lastUpdated && <p className="salary-updated">Latest salary listing posted {new Intl.DateTimeFormat("en-NG", { dateStyle: "long" }).format(new Date(lastUpdated))}.</p>}
      </section>

      <section className="salary-guide" aria-labelledby="salary-guide-title">
        <p className="eyebrow">A clearer conversation about pay</p>
        <h2 id="salary-guide-title">What to ask before accepting a teaching role</h2>
        <p>Compare the full offer with the work and support attached to it. These questions can help you understand what a school’s advertised figure means.</p>
        <ul>
          <li><strong>Is the figure gross or take-home pay?</strong> Ask what will be paid after any deductions.</li>
          <li><strong>How often is salary paid?</strong> Confirm the payment date and whether the amount is monthly.</li>
          <li><strong>What is included?</strong> Ask about transport, meals, housing, pension, health cover, and other allowances.</li>
          <li><strong>What does the role involve?</strong> Clarify teaching periods, class size, duties, school hours, and term responsibilities.</li>
          <li><strong>When will pay be reviewed?</strong> Ask about probation, contract length, and the process for discussing a review.</li>
        </ul>
        <Link href="/jobs">Browse teaching jobs <span aria-hidden="true">→</span></Link>
      </section>

      <aside className="salary-data-note"><strong>How these figures work</strong><p>Ranges are calculated from monthly pay disclosed in published TeachMatchs job listings. They are advertised amounts, not confirmed offers or take-home pay. TeachMatchs does not yet collect teacher-reported salary records. Each summary needs at least five current listings for the same subject, school level, and state.</p>{lastUpdated && <small>Latest source listing: {new Intl.DateTimeFormat("en-NG", { dateStyle: "long" }).format(new Date(lastUpdated))}.</small>}</aside>
    </InfoPageShell>
  );
}
