import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { InfoPageShell } from "@/components/info-page-shell";
import { careerArticles, careerCategories } from "@/lib/career-advice";

export const metadata = pageMetadata("Teaching career advice", "Practical guides for Nigerian teachers on qualifications, CVs, applications, interviews, and finding a teaching role.", "/career-advice");

export default async function CareerAdvicePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const requested = (await searchParams).q;
  const query = (Array.isArray(requested) ? requested[0] : requested ?? "").trim();
  const normalized = query.toLocaleLowerCase("en-NG");
  const articles = careerArticles.filter((article) =>
    !normalized || `${article.title} ${article.summary} ${article.category}`.toLocaleLowerCase("en-NG").includes(normalized),
  );

  return (
    <InfoPageShell
      title="Career advice for Nigerian teachers"
      description="Practical guides for preparing to teach, finding a role, and growing your career."
    >
      <form className="career-search" action="/career-advice" method="get">
        <label htmlFor="career-search-input">What do you want help with?</label>
        <div><input id="career-search-input" name="q" defaultValue={query} placeholder="Try CV, interviews, TRCN, or salary" /><button className="button button-primary" type="submit">Search guides</button></div>
      </form>

      <nav className="career-category-nav" aria-label="Career advice topics">
        {careerCategories.map((category) => <a href={`#${category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`} key={category}>{category}</a>)}
      </nav>

      {query ? <p className="career-results-label">{articles.length} {articles.length === 1 ? "guide" : "guides"} for “{query}”</p> : null}
      {articles.length ? careerCategories.map((category) => {
        const categoryArticles = articles.filter((article) => article.category === category);
        if (!categoryArticles.length) return null;
        return <section className="career-category-section" id={category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")} key={category}>
          <div className="career-category-heading"><h2>{category}</h2><span>{categoryArticles.length} {categoryArticles.length === 1 ? "guide" : "guides"}</span></div>
          <div className="career-article-grid">{categoryArticles.map((article) => <article className="career-article-card" key={article.slug}>
            <p className="eyebrow">{article.category} · {article.readMinutes} min read</p>
            <h3><Link href={`/career-advice/${article.slug}`}>{article.title}</Link></h3>
            <p>{article.summary}</p>
            <Link className="career-read-link" href={`/career-advice/${article.slug}`}>Read guide <span aria-hidden="true">→</span></Link>
          </article>)}</div>
        </section>;
      }) : <div className="career-empty-state"><h2>No guides found for “{query}”</h2><p>Try a topic such as CV, classroom, interview, or pay.</p><Link href="/career-advice">Browse all guides</Link></div>}

      <aside className="career-trust-note"><strong>Credential and registration details</strong><p>Professional requirements can change and may depend on your route. Our guides link to official sources for current instructions; confirm your own status with the relevant body before applying or paying.</p></aside>
      <section className="career-join-card"><div><p className="eyebrow">Put your next step into action</p><h2>Find a teaching role that fits.</h2><p>Search current roles by subject and Nigerian location.</p></div><Link className="button button-primary" href="/jobs">Browse teaching jobs</Link></section>
    </InfoPageShell>
  );
}
