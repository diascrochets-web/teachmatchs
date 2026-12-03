import Link from "next/link";
import { notFound } from "next/navigation";
import { HelpSearch } from "@/components/help-search";
import { getHelpArticle, helpArticles } from "@/lib/help-center-content";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";

export function generateStaticParams() {
  return helpArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getHelpArticle(slug);
  return article ? pageMetadata(article.title, article.summary, `/help/article/${article.slug}`) : pageMetadata("Help article not found", "This TeachMatchs help article is not available.", `/help/article/${slug}`, { noIndex: true });
}

export default async function HelpArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getHelpArticle(slug);
  if (!article) notFound();
  const directory = article.audience === "job-seekers" ? "/help/job-seekers" : "/help/employers";
  const audienceLabel = article.audience === "job-seekers" ? "Teacher help" : "School help";

  return <main className="help-center-page help-article-page">
    <div className="help-article-topbar"><Link className="help-audience-brand" href={directory}>Help Center for {article.audience === "job-seekers" ? "Teachers" : "Schools"} <span aria-hidden="true">⌄</span></Link><nav aria-label="Help navigation"><Link href={directory}>Topics</Link><Link href={`${directory}#help-guides-tab`}>Guides</Link><Link href="/help/contact">Contact</Link></nav><HelpSearch compact /></div>
    <article className="help-article-content">
      <Breadcrumbs className="help-article-breadcrumb" items={[{ label: "Home", href: "/" }, { label: "Help Center", href: "/help" }, { label: audienceLabel, href: directory }, { label: article.topic }]} />
      <p className="eyebrow">{article.kind === "guide" ? "Guide" : "Help article"} · {audienceLabel}</p>
      <h1>{article.title}</h1>
      <p className="help-article-summary">{article.summary}</p>
      {article.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.steps?.length ? <ol>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol> : null}</section>)}
      {article.actionHref && article.actionLabel && <aside className="help-article-action"><div><strong>Ready for the next step?</strong><p>Open the matching TeachMatchs feature.</p></div><Link className="button button-primary" href={article.actionHref}>{article.actionLabel} <span aria-hidden="true">→</span></Link></aside>}
      <div className="help-article-feedback"><span>Was this article helpful?</span><Link href="/help/contact">Get help with this topic</Link></div>
    </article>
    <footer className="help-center-footer"><Link href={directory}>Browse {audienceLabel.toLowerCase()}</Link><nav><Link href="/help">Help Center home</Link><Link href="/help/contact">Contact topics</Link></nav></footer>
  </main>;
}
