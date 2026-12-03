import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { InfoPageShell } from "@/components/info-page-shell";
import { newsPosts } from "@/lib/news-content";

export const metadata = pageMetadata("TeachMatchs news and hiring updates", "Read TeachMatchs product updates and practical guidance for schools hiring teachers in Nigeria.", "/news");

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "long", timeZone: "Africa/Lagos" }).format(new Date(`${value}T12:00:00+01:00`));
}

export default function NewsPage() {
  return <InfoPageShell title="TeachMatchs newsroom" description="Product updates and practical notes about teaching work and school hiring in Nigeria.">
    <div className="news-editorial-note"><strong>Our editorial standard</strong><p>We publish original guidance and product updates. We don’t publish market numbers without a named source, date, and method.</p></div>
    <section className="news-post-grid" aria-label="TeachMatchs articles">{newsPosts.map((post) => <article className="news-post-card" key={post.slug}><div className="news-post-meta"><span>{post.category}</span><time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></div><h2><Link href={`/news/${post.slug}`}>{post.title}</Link></h2><p>{post.summary}</p><Link className="career-read-link" href={`/news/${post.slug}`}>Read update <span aria-hidden="true">→</span></Link></article>)}</section>
    <section className="news-research-note"><p className="eyebrow">Research and data</p><h2>We’ll share evidence with its context.</h2><p>TeachMatchs is still growing its listings. We won’t present empty or early data as a picture of the whole Nigerian teaching market.</p><Link href="/salaries">See how we handle pay information →</Link></section>
  </InfoPageShell>;
}
