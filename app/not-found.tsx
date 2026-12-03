import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Page not found", "The TeachMatchs page you are looking for is unavailable. Browse teaching jobs or visit the Help Center.", "/404", { noIndex: true });

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <p className="eyebrow">TEACHMATCHS · 404</p>
        <h1>This page could not be found.</h1>
        <p>The link may have changed, or the page may no longer be available.</p>
        <nav aria-label="Helpful pages">
          <Link className="button button-primary" href="/">Go to homepage</Link>
          <Link href="/jobs">Browse teaching jobs</Link>
          <Link href="/help">Visit the Help Center</Link>
        </nav>
      </div>
    </main>
  );
}
