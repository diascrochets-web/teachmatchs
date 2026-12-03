import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { BrandWordmark } from "@/components/brand-wordmark";
import { HelpHomeFeature } from "@/components/help-home-feature";
import { HelpSearch } from "@/components/help-search";
import { SiteHeader } from "@/components/site-header";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata = pageMetadata("TeachMatchs Help Center", "Get help with teacher accounts, school hiring, teaching job searches, applications, and interviews.", "/help");

export default function HelpPage() {
  return <main className="help-center-page">
    <SiteHeader />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Help Center" }]} />
    <section className="help-center-hero">
      <p className="eyebrow">TeachMatchs Help Center</p>
      <h1>Hi, how can we help?</h1>
      <p>Find answers about teaching jobs, school accounts, applications, and hiring.</p>
      <HelpSearch />
      <HelpHomeFeature />
      <a className="help-scroll-cue" href="#help-audiences">Explore all help topics <span aria-hidden="true">⌄</span></a>
    </section>
    <section className="help-audience-section" id="help-audiences">
      <div className="help-audience-heading"><p className="eyebrow">Choose your path</p><h2>Help for every side of the match.</h2></div>
      <div className="help-audience-cards">
        <Link href="/help/job-seekers"><span>For teachers</span><h3>Find your next teaching role.</h3><p>Accounts, profiles, job search, applications, and interviews.</p><b>Teacher Help Center <span aria-hidden="true">→</span></b></Link>
        <Link href="/help/employers"><span>For schools</span><h3>Build your school’s team.</h3><p>School verification, job posts, applicants, and hiring tools.</p><b>School Help Center <span aria-hidden="true">→</span></b></Link>
      </div>
    </section>
    <section className="help-contact-strip"><div><p className="eyebrow">Still need a hand?</p><h2>Let’s get you to the right place.</h2><p>Choose a topic and find the TeachMatchs page that can help.</p></div><Link className="button button-primary" href="/help/contact">Choose a contact topic <span aria-hidden="true">→</span></Link></section>
    <footer className="help-center-footer"><Link href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav aria-label="Help center footer"><Link href="/help/job-seekers">Teacher help</Link><Link href="/help/employers">School help</Link><Link href="/privacy-center">Privacy Center</Link><Link href="/cookies">Cookie policy</Link><Link href="/terms">Terms</Link></nav></footer>
  </main>;
}
