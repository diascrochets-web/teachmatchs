"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { BrandWordmark } from "@/components/brand-wordmark";
import { recordActivity } from "@/lib/search-activity";
import { saveJob } from "@/app/dashboard/actions";
import { Breadcrumbs } from "@/components/breadcrumbs";

type Job = {
  id: string;
  title: string;
  subject: string;
  level: string;
  employment: string;
  city: string;
  lga: string;
  state: string;
  school: string;
  verified: boolean;
  salaryMin: number | null;
  salaryMax: number | null;
  createdAt: string;
};

type Props = {
  jobs: Job[];
  initialQuery: string;
  initialLocation: string;
  unavailable: boolean;
};

function salaryLabel(min: number | null, max: number | null) {
  const short = (amount: number) => `₦${Math.round(amount / 1000)}k`;
  if (min !== null && max !== null) return `${short(min)}–${short(max)} / month`;
  if (min !== null) return `From ${short(min)} / month`;
  if (max !== null) return `Up to ${short(max)} / month`;
  return "Salary not listed";
}

function postedLabel(date: string) {
  const days = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000));
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted 1 day ago";
  return `Posted ${days} days ago`;
}

export function JobSearchResults({ jobs, initialQuery, initialLocation, unavailable }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const [sort, setSort] = useState("recent");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    if (initialQuery) void recordActivity("search", initialQuery);
    if (initialLocation) void recordActivity("location", initialLocation);
  }, [initialLocation, initialQuery]);

  function trackJobClick(job: Job) {
    void recordActivity("job", job.title);
    void recordActivity("school", job.school);
  }

  const matchingJobs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const normalizedLocation = location.trim().toLowerCase();
    const matches = jobs.filter((job) => {
      const searchText = `${job.title} ${job.subject} ${job.school} ${job.level} ${job.employment}`.toLowerCase();
      const place = `${job.city} ${job.lga} ${job.state}`.toLowerCase();
      return (!normalizedQuery || searchText.includes(normalizedQuery))
        && (!normalizedLocation || place.includes(normalizedLocation));
    });
    if (sort === "salary") matches.sort((a, b) => (b.salaryMax ?? b.salaryMin ?? 0) - (a.salaryMax ?? a.salaryMin ?? 0));
    if (sort === "oldest") matches.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    return matches;
  }, [jobs, location, query, sort]);

  const pageCount = Math.max(1, Math.ceil(matchingJobs.length / pageSize));
  const visibleJobs = matchingJobs.slice((page - 1) * pageSize, page * pageSize);

  return (
    <main className="job-search-page">
      <SiteHeader />
      <section className="job-search-hero">
        <div className="job-search-hero-inner">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Teaching jobs" }]} />
          <p className="eyebrow">Teaching opportunities across Nigeria</p>
          <h1>Find a teaching job that fits</h1>
          <p>Search roles by title, subject, school, or Nigerian location.</p>
          <form className="results-search-form" action="/jobs" method="get">
            <label><span className="sr-only">Role, subject, or school</span><input name="q" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Role, subject, or school" /></label>
            <label><span className="sr-only">City, LGA, or state</span><input name="location" value={location} onChange={(event) => { setLocation(event.target.value); setPage(1); }} placeholder="City, LGA, or state" /></label>
            <button className="button button-primary" type="submit">Find jobs</button>
          </form>
        </div>
      </section>

      <section className="job-results-layout" aria-label="Teaching job search results">
        <div className="job-results-main">
          <div className="job-results-toolbar">
            <div className="job-results-heading">
              <h2>{query || location ? "Teaching jobs matching your search" : "Teaching jobs in Nigeria"}</h2>
              <p aria-live="polite">{matchingJobs.length} {matchingJobs.length === 1 ? "open role" : "open roles"}</p>
            </div>
            <label className="job-results-sort">Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="recent">Most recent</option><option value="salary">Highest salary</option><option value="oldest">Date posted</option></select></label>
          </div>
          {visibleJobs.length ? <div className="job-results-list">{visibleJobs.map((job) => <article className="job-result-card" key={job.id}>
            <div className="job-result-meta"><span className="job-result-school">{job.school}{job.verified && <span className="verified-label"><span aria-hidden="true">✓</span> Verified school</span>}</span><span className="job-result-posted">{postedLabel(job.createdAt)}</span></div>
            <h2><Link href={`/jobs/${job.id}`} onClick={() => trackJobClick(job)}>{job.title}</Link></h2>
            <p className="job-result-details">{[job.city, job.lga, job.state].filter(Boolean).join(", ")}</p>
            <div className="job-result-tags"><span>{job.subject}</span><span>{job.level === "both" ? "Primary & secondary" : job.level}</span><span>{job.employment.replaceAll("-", " ")}</span></div>
            <div className="job-result-bottom"><strong>{salaryLabel(job.salaryMin, job.salaryMax)}</strong><div className="job-card-actions"><form action={saveJob}><input type="hidden" name="job_id" value={job.id} /><button type="submit" className="job-save-button" aria-label={`Save ${job.title}`}>Save job</button></form><Link href={`/jobs/${job.id}`} onClick={() => trackJobClick(job)}>View job <span aria-hidden="true">→</span></Link></div></div>
          </article>)}</div> : <div className="job-results-empty"><h2>{unavailable ? "We couldn’t load open roles" : "No roles match your search yet"}</h2><p>{unavailable ? "Please try again in a moment." : "Try another subject or location to see more teaching jobs."}</p>{!unavailable && <button className="button button-primary" type="button" onClick={() => { setQuery(""); setLocation(""); setPage(1); }}>Clear search</button>}</div>}
          {pageCount > 1 && <nav className="job-pagination" aria-label="Job result pages"><button type="button" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>‹</button>{Array.from({ length: pageCount }, (_, index) => index + 1).slice(0, 5).map((number) => <button type="button" key={number} className={number === page ? "is-active" : ""} aria-current={number === page ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>)}{pageCount > 5 && <span>…</span>}<button type="button" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Next ›</button></nav>}
          <aside className="job-alert-prompt"><div><p className="eyebrow">Stay ready for the right role</p><h2>Never miss a new teaching role.</h2><p>Join TeachMatchs, then set an email alert for your subjects and preferred Nigerian location.</p></div><Link className="button button-secondary" href="/register?type=teacher&source=job-alerts">Create a free account</Link></aside>
        </div>
      </section>
      <footer className="site-footer job-search-footer"><Link className="brand footer-brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><p>Where teachers meet the schools that need them.</p><nav aria-label="Footer navigation"><Link href="/">Home</Link><Link href="/register?type=school">For schools</Link><Link href="/register?type=teacher">Create an account</Link></nav></footer>
    </main>
  );
}
