import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { InfoPageShell } from "@/components/info-page-shell";

export const metadata = pageMetadata("Privacy Center", "Learn how TeachMatchs handles account details, applications, cookies, and privacy requests.", "/privacy-center");

export default function PrivacyCenterPage() {
  return (
    <InfoPageShell title="Privacy center" description="A clear note about the browser activity used to show what visitors are exploring on TeachMatchs.">
      <section className="privacy-center-details">
        <h2>Search and trend activity</h2>
        <p>When you search jobs or open a school or role, TeachMatchs may record the search term or listing name with an activity category and date. This helps show trending searches, jobs, locations, and schools.</p>
        <p>Your browser stores a random visitor ID so repeat activity from that browser can be counted once per day for each term. The trend event sent by the site contains that ID, the category, and the term; it does not include your email address, phone number, or account ID.</p>
        <p>Terms are shown as trends only after activity from at least two different browser IDs in the last 30 days. A browser ID is not a verified person, and this threshold does not prove that two people used the site.</p>
        <p>Search and job browsing continue if this activity cannot be recorded. You can clear the TeachMatchs trend ID and daily activity markers by clearing this site’s local storage in your browser settings.</p>
      </section>
      <section id="cookies" className="privacy-center-details">
        <h2>Cookies and browser storage</h2>
        <p>Essential cookies support account sessions and remember your cookie choice. Optional theme preferences and popular-search activity are only saved after you allow optional cookies.</p>
        <p>Read the <Link href="/cookies">Cookie Policy</Link> or update your choices in its cookie settings.</p>
      </section>
      <section className="privacy-center-status"><strong>Full privacy policy in preparation</strong><p>This page currently explains trend activity only. It is not the complete policy for accounts, CVs, applications, school documents, or messages. We’ll publish the full policy and contact path before launch.</p></section>
      <p className="privacy-center-related">Read the <Link href="/terms">current terms status</Link> or <Link href="/help">get help</Link>.</p>
    </InfoPageShell>
  );
}
