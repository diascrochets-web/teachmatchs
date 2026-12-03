import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/site-header";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata = pageMetadata("Contact TeachMatchs support", "Choose a support topic for help with your TeachMatchs account, job search, messages, or school hiring.", "/help/contact");

const contactTopics = [
  { title: "Account and sign-in", description: "Password resets and account access.", href: "/forgot-password", action: "Recover account access" },
  { title: "Messages", description: "Conversations with a teacher or school.", href: "/dashboard/messages", action: "Open messages" },
  { title: "Profile and CV", description: "Your teacher profile, details, and CV file.", href: "/dashboard/profile", action: "Open your profile" },
  { title: "Applications", description: "Applications and their latest status.", href: "/dashboard/applications", action: "View applications" },
  { title: "Job search", description: "Search roles by subject and location.", href: "/jobs", action: "Search jobs" },
  { title: "School account and hiring", description: "Verification, job posts, and applicants.", href: "/help/employers", action: "Open school help" },
  { title: "Other", description: "Browse more help topics and answers about TeachMatchs.", href: "/help", action: "Browse help articles" },
];

export default function HelpContactPage() {
  return <main className="help-center-page help-contact-page">
    <SiteHeader />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Help Center", href: "/help" }, { label: "Contact support" }]} />
    <section className="help-contact-heading"><p className="eyebrow">TeachMatchs Help Center</p><h1>Let’s get you to the right place.</h1><p>Choose a topic and we’ll take you to the TeachMatchs page that can help.</p></section>
    <section className="help-contact-grid" aria-label="Choose a help topic">{contactTopics.map((topic) => <article key={topic.title}><span aria-hidden="true">✳</span><h2>{topic.title}</h2><p>{topic.description}</p><Link className="button button-primary" href={topic.href}>{topic.action}</Link></article>)}</section>
    <p className="help-contact-note">A general support request form is not available yet. For privacy questions, visit the <Link href="/privacy-center">Privacy Center</Link>.</p>
  </main>;
}
