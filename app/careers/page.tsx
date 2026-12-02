import Link from "next/link";
import { InfoPageShell } from "@/components/info-page-shell";

export default function CareersPage() {
  return <InfoPageShell title="Build with TeachMatchs." description="We’re working to make teaching careers and school hiring clearer across Nigeria.">
    <section className="careers-empty-card"><p className="eyebrow">Open positions</p><h2>No open TeachMatchs roles right now.</h2><p>When we have a role to share, we’ll publish the details here. We don’t collect CVs through this page.</p><Link className="button button-primary" href="/news">Read TeachMatchs updates</Link></section>
    <p className="careers-contact-note">Looking for a teaching job? <Link href="/jobs">Search teaching roles</Link>. Hiring for a school? <Link href="/employers">Visit the school hiring page</Link>.</p>
  </InfoPageShell>;
}
