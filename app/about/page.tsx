import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { InfoPageShell } from "@/components/info-page-shell";

export const metadata = pageMetadata("About TeachMatchs", "Learn how TeachMatchs helps Nigerian teachers and schools find the right professional match.", "/about");

export default function AboutPage() {
  return <InfoPageShell title="A better way for teachers and schools to meet." description="TeachMatchs is a Nigerian teaching jobs platform built to make finding a role and finding a teacher clearer.">
    <section className="brand-story-section"><p>Teachers deserve a clear view of the work, the school, and the next steps before they apply. Schools deserve a focused way to reach educators who fit the role.</p><p>TeachMatchs brings job search, school profiles, applications, messages, interviews, and teacher career guidance into one place.</p></section>
    <div className="brand-story-grid"><article><span>For teachers</span><h2>Make your next move with better information.</h2><p>Search roles by subject and location, learn about schools, manage applications, and meet schools on video.</p><Link href="/jobs">Browse teaching jobs →</Link></article><article><span>For schools</span><h2>Find the people who help learning grow.</h2><p>Verify your school, publish a clear role, review applicants, and coordinate conversations in one workspace.</p><Link href="/employers">Explore school hiring →</Link></article></div>
    <section className="brand-story-section brand-trust-section"><p className="eyebrow">How we approach trust</p><h2>Clear signals. Honest limits.</h2><p>School profiles marked verified have had supporting identity documents reviewed by TeachMatchs. The badge describes that review; it is not a promise about a job or a school’s future conduct. Job details and teacher information stay protected by account permissions.</p><Link href="/news/how-school-verification-works">Read how verification works →</Link></section>
    <section className="brand-story-cta"><div><h2>Teaching work should be easier to find.</h2><p>Join the community as a teacher or a school.</p></div><div><Link className="button button-primary" href="/login?intent=register">I’m a teacher</Link><Link className="button button-secondary" href="/register?type=school">I’m a school</Link></div></section>
  </InfoPageShell>;
}
