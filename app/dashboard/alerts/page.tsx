import Link from "next/link";
import { redirect } from "next/navigation";
import { BrandWordmark } from "@/components/brand-wordmark";
import { createJobAlert, deleteJobAlert, setJobAlertStatus } from "@/app/dashboard/actions";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Job alerts", "Manage your saved teaching job searches and email alerts.", "/dashboard/alerts", { noIndex: true });

export default async function JobAlertsPage({ searchParams }: { searchParams: Promise<{ created?: string; error?: string; status?: string }> }) {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login");
  const [{ data: profile }, { data: alerts }, { created, error, status }] = await Promise.all([
    supabase.from("profiles").select("role").eq("id", userId).maybeSingle(),
    supabase.from("job_alerts").select("id, keywords, location, frequency, is_active, created_at").eq("teacher_id", userId).order("created_at", { ascending: false }),
    searchParams,
  ]);
  if (profile?.role !== "teacher") redirect("/dashboard");
  const activeAlerts = alerts ?? [];
  const { data: jobs } = activeAlerts.length ? await supabase.from("jobs").select("id, title, subject, city, lga, state, school_level, created_at").eq("status", "published").order("created_at", { ascending: false }).limit(100) : { data: [] };
  return <main className="dashboard-shell feature-page">
    <header className="dashboard-header"><Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav className="dashboard-nav"><Link href="/dashboard">Dashboard</Link><Link href="/dashboard/saved-jobs">Saved jobs</Link></nav></header>
    <section className="feature-heading"><p className="eyebrow">Stay in the loop</p><h1>Job alerts</h1><p>Save a subject and location to see matching new roles here.</p></section>
    {created && <p className="form-success" role="status">Your job alert is active.</p>}{status === "paused" && <p className="form-success" role="status">Email notifications paused. You can still view matching roles below.</p>}{status === "resumed" && <p className="form-success" role="status">Email notifications resumed.</p>}{error && <p className="form-error" role="alert">Please check the alert details and try again.</p>}
    <section className="feature-card"><h2>Create an alert</h2><form action={createJobAlert} className="feature-form"><label className="form-field"><span>Subject or job title</span><input name="keywords" required minLength={2} maxLength={120} placeholder="For example, Primary Mathematics" /></label><label className="form-field"><span>Location</span><input name="location" maxLength={120} placeholder="Any location or enter a city/state" /></label><label className="form-field"><span>Email frequency</span><select name="frequency" defaultValue="daily"><option value="daily">Daily</option><option value="weekly">Weekly</option></select></label><button className="button button-primary" type="submit">Save alert</button></form><small className="feature-muted">We’ll email you when new matching roles are posted, at the frequency you choose.</small></section>
    <section className="feature-list"><h2>Your alerts</h2>{activeAlerts.length ? activeAlerts.map((alert) => {
      const terms: string[] = alert.keywords.toLowerCase().split(/\s+/).filter(Boolean);
      const place = alert.location.toLowerCase();
      const matches = (jobs ?? []).filter((job) => terms.some((term) => `${job.title} ${job.subject}`.toLowerCase().includes(term)) && (!place || `${job.city} ${job.lga ?? ""} ${job.state}`.toLowerCase().includes(place))).slice(0, 4);
      return <article className="feature-card" key={alert.id}><div className="feature-row"><div><h3>{alert.keywords}{alert.location ? ` · ${alert.location}` : " · Any location"}</h3><p>{alert.frequency} email · {matches.length} matching open roles · {alert.is_active ? "Notifications on" : "Notifications paused"}</p></div><div className="feature-row"><form action={setJobAlertStatus}><input type="hidden" name="alert_id" value={alert.id} /><input type="hidden" name="is_active" value={String(!alert.is_active)} /><button className="text-link" type="submit">{alert.is_active ? "Pause emails" : "Resume emails"}</button></form><form action={deleteJobAlert}><input type="hidden" name="alert_id" value={alert.id} /><button className="text-link" type="submit">Delete</button></form></div></div>{matches.length ? <ul className="matching-job-list">{matches.map((job) => <li key={job.id}><Link href={`/jobs/${job.id}`}>{job.title}</Link><span>{job.subject} · {[job.city, job.lga, job.state].filter(Boolean).join(", ")}</span></li>)}</ul> : <p className="feature-muted">No matching jobs right now. Your alert stays saved.</p>}</article>;
    }) : <p className="feature-card">No alerts saved yet.</p>}</section>
  </main>;
}
