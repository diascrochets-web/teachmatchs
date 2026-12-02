"use client";

import Link from "next/link";
import { useState } from "react";
import { getHelpArticle, helpArticles, popularHelpSlugs, popularHelpSlugsByAudience, type HelpAudience } from "@/lib/help-center-content";

const getPopularArticles = (audience?: HelpAudience) => (audience ? popularHelpSlugsByAudience[audience] : popularHelpSlugs)
  .map((slug) => getHelpArticle(slug))
  .filter((article) => article !== undefined);

export function HelpHomeFeature({ audience }: { audience?: HelpAudience } = {}) {
  const popularArticles = getPopularArticles(audience);
  const [selectedSlug, setSelectedSlug] = useState(popularArticles[0]?.slug ?? "");
  const selected = helpArticles.find((article) => article.slug === selectedSlug) ?? popularArticles[0];

  return <section className="help-popular-section" aria-labelledby="help-popular-title">
    <h2 id="help-popular-title">Popular articles</h2>
    <div className="help-popular-layout">
      <div className="help-popular-list" role="list">
        {popularArticles.map((article) => <div className={article.slug === selectedSlug ? "help-popular-item is-selected" : "help-popular-item"} key={article.slug} role="listitem">
          <button type="button" onClick={() => setSelectedSlug(article.slug)} aria-pressed={article.slug === selectedSlug}>{article.title}</button>
          <Link href={`/help/article/${article.slug}`}>Read article <span aria-hidden="true">›</span></Link>
        </div>)}
      </div>
      {selected && <article className="help-popular-preview"><p>{selected.audience === "job-seekers" ? "For teachers" : "For schools"} · {selected.topic}</p><h3>{selected.title}</h3><p>{selected.summary}</p><Link href={`/help/article/${selected.slug}`}>Read article <span aria-hidden="true">→</span></Link></article>}
    </div>
  </section>;
}
