import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoPageShell } from "@/components/info-page-shell";
import { getNewsPost, newsPosts } from "@/lib/news-content";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  return post ? pageMetadata(post.title, post.summary, `/news/${post.slug}`) : pageMetadata("News article not found", "This TeachMatchs update is not available.", `/news/${slug}`, { noIndex: true });
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();
  const published = new Intl.DateTimeFormat("en-NG", { dateStyle: "long", timeZone: "Africa/Lagos" }).format(new Date(`${post.publishedAt}T12:00:00+01:00`));

  return <InfoPageShell title={post.title} description={post.summary} breadcrumbs={[{ label: "Home", href: "/" }, { label: "News", href: "/news" }, { label: post.title }]}>
    <article className="news-article"><div className="news-post-meta"><span>{post.category}</span><time dateTime={post.publishedAt}>{published}</time></div>
      {post.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets?.length ? <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul> : null}</section>)}
      <aside><p>Need a next step?</p><Link href="/career-advice">Browse teacher career guides →</Link></aside>
    </article>
  </InfoPageShell>;
}
