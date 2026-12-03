import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { HelpAudienceBrowser } from "@/components/help-audience-browser";
import { HelpSearch } from "@/components/help-search";
import { HelpHomeFeature } from "@/components/help-home-feature";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata = pageMetadata("Help for schools", "Find answers about school verification, job posts, candidate applications, and hiring on TeachMatchs.", "/help/employers");

export default function SchoolHelpPage() {
  return <main className="help-center-page help-audience-page help-school-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Help Center", href: "/help" }, { label: "For schools" }]} />
    <div className="help-audience-topbar"><Link className="help-audience-brand" href="/help">Help Center for Schools <span aria-hidden="true">⌄</span></Link><nav aria-label="Help navigation"><a href="#help-directory">Topics</a><a href="#help-guides-tab">Guides</a><Link href="/help/contact">Contact</Link></nav></div>
    <header className="help-audience-hero help-employer-hero"><h1>Hi, how can we help?</h1><p>Find answers about school accounts, verification, job posts, and hiring.</p><HelpSearch audience="employers" /><HelpHomeFeature audience="employers" /><a className="help-scroll-cue" href="#help-directory">Scroll to see more <span aria-hidden="true">⌄</span></a></header>
    <section className="help-audience-content"><HelpAudienceBrowser audience="employers" /></section>
    <footer className="help-center-footer"><Link href="/help">Back to Help Center</Link><nav><Link href="/employers">School hiring</Link><Link href="/dashboard/verification">Verification</Link><Link href="/privacy-center">Privacy Center</Link></nav></footer>
  </main>;
}
