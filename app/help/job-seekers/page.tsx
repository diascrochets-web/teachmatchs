import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { HelpAudienceBrowser } from "@/components/help-audience-browser";
import { HelpSearch } from "@/components/help-search";
import { HelpHomeFeature } from "@/components/help-home-feature";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata = pageMetadata("Help for teachers", "Find answers about teacher accounts, profiles, teaching job searches, applications, and interviews.", "/help/job-seekers");

export default function TeacherHelpPage() {
  return <main className="help-center-page help-audience-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Help Center", href: "/help" }, { label: "For teachers" }]} />
    <div className="help-audience-topbar"><Link className="help-audience-brand" href="/help">Help Center for Teachers <span aria-hidden="true">⌄</span></Link><nav aria-label="Help navigation"><a href="#help-directory">Topics</a><a href="#help-guides-tab">Guides</a><Link href="/help/contact">Contact</Link></nav></div>
    <header className="help-audience-hero"><h1>Hi, how can we help?</h1><p>Find answers about teaching jobs, your profile, applications, and interviews.</p><HelpSearch audience="job-seekers" /><HelpHomeFeature audience="job-seekers" /><a className="help-scroll-cue" href="#help-directory">Scroll to see more <span aria-hidden="true">⌄</span></a></header>
    <section className="help-audience-content"><HelpAudienceBrowser audience="job-seekers" /></section>
    <footer className="help-center-footer"><Link href="/help">Back to Help Center</Link><nav><Link href="/jobs">Browse jobs</Link><Link href="/career-advice">Career advice</Link><Link href="/privacy-center">Privacy Center</Link></nav></footer>
  </main>;
}
