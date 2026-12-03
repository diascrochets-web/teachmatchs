import Link from "next/link";
import { BrandWordmark } from "@/components/brand-wordmark";
import { SiteMenu } from "@/components/site-menu";
import { HomeInteractions } from "@/components/home-interactions";
import type { ActivityCategory } from "@/lib/search-activity";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Teaching jobs and schools across Nigeria", "Find your next classroom, explore verified schools, and connect with teaching opportunities across Nigeria on TeachMatchs.", "/");

type TrendingActivity = { category: ActivityCategory; term: string; visitors: number };

export default async function Home() {
  let trending: TrendingActivity[] = [];
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase.rpc("get_trending_activity");
      if (!error) trending = (data ?? []) as TrendingActivity[];
    } catch { trending = []; }
  }
  const activityFor = (category: ActivityCategory) => trending.filter((activity) => activity.category === category);
  return (
    <>
      <div className="home-page-content">
      <main id="top">
        <section className="hero">
          <video className="section-background-video" muted loop playsInline preload="none" aria-hidden="true">
            <source src="/hero-section.mp4" type="video/mp4" />
          </video>
          <div className="section-video-overlay" aria-hidden="true"></div>
          <header className="site-header hero-header" data-theme="hero">
            <Link className="brand hero-brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link>
            <nav className="hero-nav" aria-label="Main navigation">
              <Link className="is-active" href="#top" aria-current="page">Home</Link>
              <Link href="/jobs">Find jobs</Link>
              <Link href="/company-reviews">School reviews</Link>
              <Link href="/register?type=school">For schools</Link>
              <Link href="/register?type=school">Post a job</Link>
              <Link className="hero-nav-cta" href="/login?intent=register">Start for free</Link>
            </nav>
            <SiteMenu />
          </header>
          <div className="hero-copy">
            <h1>Your next classroom is waiting.</h1>
            <p className="hero-intro">Find a teaching job that fits your subject, level and location.</p>
            <form className="hero-search-form" action="/jobs" method="get">
              <label><span aria-hidden="true">⌕</span><input aria-label="Job title or subject" name="q" placeholder="Job title, subject, or school" /></label>
              <label><span aria-hidden="true">⌖</span><input aria-label="City or state" name="location" placeholder="City or state in Nigeria" /></label>
              <button type="submit">Find jobs <span aria-hidden="true">→</span></button>
            </form>
          </div>
        </section>

        {activityFor("search").length > 0 && <nav className="popular-search-strip" aria-label="Popular teaching job searches">
          <strong>Popular searches</strong>
          {activityFor("search").slice(0, 5).map(({ term }) => <Link key={term} href={`/jobs?q=${encodeURIComponent(term)}`}>{term}</Link>)}
        </nav>}

        <section className="job-discovery-section" aria-labelledby="job-discovery-title">
          <div className="job-discovery-inner">
            <div className="job-discovery-heading"><div><p className="eyebrow">Explore TeachMatchs</p><h2 id="job-discovery-title">What’s trending</h2></div><Link href="/jobs" className="job-discovery-all">See all teaching jobs <span aria-hidden="true">→</span></Link></div>
            <div className="job-discovery-grid">
              <div className="job-discovery-column"><h3>Trending searches</h3><div className="job-discovery-chips">{activityFor("search").length ? activityFor("search").map(({ term, visitors }) => <Link href={`/jobs?q=${encodeURIComponent(term)}`} key={term}>{term}<small>{visitors} browsers searched</small></Link>) : <p>Searches will appear here after visitors use TeachMatchs.</p>}</div></div>
              <div className="job-discovery-column"><h3>Trending jobs</h3><div className="job-discovery-list">{activityFor("job").length ? activityFor("job").map(({ term, visitors }) => <Link href={`/jobs?q=${encodeURIComponent(term)}`} key={term}><strong>{term}</strong><span>{visitors} browsers viewed</span></Link>) : <p>Jobs will trend here as visitors open job listings.</p>}</div></div>
              <div className="job-discovery-column"><h3>Trending locations</h3><div className="job-discovery-chips">{activityFor("location").length ? activityFor("location").map(({ term, visitors }) => <Link href={`/jobs?location=${encodeURIComponent(term)}`} key={term}>{term}<small>{visitors} browsers searched</small></Link>) : <p>Locations will trend here after visitors search for them.</p>}</div></div>
              <div className="job-discovery-column" id="trending-schools"><h3>Trending schools</h3><div className="job-discovery-list">{activityFor("school").length ? activityFor("school").map(({ term, visitors }) => <Link href={`/jobs?q=${encodeURIComponent(term)}`} key={term}><strong>{term}</strong><span>{visitors} browsers viewed</span></Link>) : <p>Schools will trend here as visitors explore their jobs.</p>}</div></div>
            </div>
            <div className="homepage-directory">
              <section className="homepage-directory-group"><h3>Get started, job seekers</h3><Link href="/help">Help</Link><Link href="/schools">Browse schools</Link><Link href="/jobs">Browse jobs</Link><Link href="/salaries">Salary guide</Link><Link href="/career-advice">Career advice</Link><Link href="/login?intent=register">Create a CV</Link><Link href="/login">Sign in</Link></section>
              <section className="homepage-directory-group"><h3>Employers</h3><Link href="/employers">For schools</Link><Link href="/register?type=school">Post a job</Link><Link href="/register?type=school">Create a school account</Link><Link href="/help">Help center</Link></section>
              <section className="homepage-directory-group" id="about"><h3>About TeachMatchs</h3><Link href="/about">About us</Link><Link href="/news">Newsroom</Link><Link href="/careers">Careers</Link><Link href="/company-reviews">School reviews</Link><Link href="/terms">Terms</Link><Link href="/help">Help</Link><Link href="/privacy-center">Privacy center</Link><Link href="/cookies">Cookie policy</Link></section>
            </div>
          </div>
        </section>

        <section className="goals-section" id="goal-videos">
          <div className="goals-content goals-content-simple">
            <p className="eyebrow">A future built one step at a time</p>
            <h2>Build the life you want, one goal at a time.</h2>
            <p className="goals-intro">Choose a goal, find your next step, and build a teaching career that fits the life you want.</p>
            <Link className="button button-dark" href="/login?intent=register">Register now and get hired <span aria-hidden="true">→</span></Link>
          </div>
        </section>

      </main>

      <footer className="site-footer site-footer-final" id="sign-in" data-reveal="fade-up"><div><Link className="brand footer-brand site-logo-link" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><p>Where teachers meet the schools that need them.</p></div><nav aria-label="Footer navigation"><Link href="/jobs">Find jobs</Link><Link href="/schools">Browse schools</Link><Link href="/company-reviews">School reviews</Link><Link href="/salaries">Salary guide</Link><Link href="/career-advice">Career advice</Link><Link href="/register?type=school">For schools</Link><Link href="/about">About</Link><Link href="/news">Newsroom</Link><Link href="/careers">Careers</Link><Link href="/help">Help</Link><Link href="/terms">Terms</Link><Link href="/privacy-center">Privacy center</Link><Link href="/cookies">Cookie policy</Link><Link href="/login">Sign in</Link></nav><span className="copyright">© {new Date().getFullYear()} TeachMatchs · Made for Nigeria</span></footer>
      </div>
      <HomeInteractions />
    </>
  );
}
