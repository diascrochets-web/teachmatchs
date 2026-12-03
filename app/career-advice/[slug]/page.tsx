import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoPageShell } from "@/components/info-page-shell";
import { careerArticles, getCareerArticle } from "@/lib/career-advice";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return careerArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getCareerArticle(slug);
  return article ? pageMetadata(article.title, article.summary, `/career-advice/${article.slug}`) : pageMetadata("Career guide not found", "This career guide is not available.", `/career-advice/${slug}`, { noIndex: true });
}

export default async function CareerArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getCareerArticle(slug);
  if (!article) notFound();

  const related = careerArticles
    .filter((candidate) => candidate.slug !== article.slug && candidate.category === article.category)
    .slice(0, 3);

  return (
    <InfoPageShell title={article.title} description={article.summary} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Career advice", href: "/career-advice" }, { label: article.title}]}>
      <article className="career-article-page">
        <div className="career-article-meta"><Link href="/career-advice">Career advice</Link><span aria-hidden="true">/</span><span>{article.category}</span><span>·</span><span>{article.readMinutes} min read</span></div>
        <p className="career-article-intro">{article.intro}</p>

        <div className="career-article-body">
          {article.sections.map((section) => <section className="career-article-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets?.length ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
            {section.example ? <div className="career-example"><span>Example</span><p>{section.example}</p></div> : null}
            {section.note ? <aside className="career-article-note">{section.note}</aside> : null}
          </section>)}
        </div>

        {article.sources?.length ? <aside className="career-sources"><h2>Official sources</h2><ul>{article.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} <span aria-hidden="true">↗</span></a></li>)}</ul></aside> : null}

        <section className="career-next-step"><p className="eyebrow">Next step</p><h2>{article.action.label}</h2><p>Use this guide as a starting point, then check the details that apply to your role and school.</p><Link className="button button-primary" href={article.action.href}>{article.action.label} <span aria-hidden="true">→</span></Link></section>
      </article>

      {related.length ? <section className="career-related"><h2>More in {article.category}</h2><div className="career-article-grid">{related.map((relatedArticle) => <article className="career-article-card" key={relatedArticle.slug}><p className="eyebrow">{relatedArticle.readMinutes} min read</p><h3><Link href={`/career-advice/${relatedArticle.slug}`}>{relatedArticle.title}</Link></h3><p>{relatedArticle.summary}</p><Link className="career-read-link" href={`/career-advice/${relatedArticle.slug}`}>Read guide <span aria-hidden="true">→</span></Link></article>)}</div></section> : null}
    </InfoPageShell>
  );
}
