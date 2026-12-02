"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { helpArticles, type HelpAudience } from "@/lib/help-center-content";

export function HelpSearch({ compact = false, audience }: { compact?: boolean; audience?: HelpAudience }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("en-NG");
    if (!needle) return [];
    return helpArticles.filter((article) => (!audience || article.audience === audience) && `${article.title} ${article.summary} ${article.topic}`.toLocaleLowerCase("en-NG").includes(needle)).slice(0, 8);
  }, [audience, query]);

  return <div className={`help-search${compact ? " help-search-compact" : ""}`}>
    <label htmlFor={compact ? "help-search-compact" : "help-search-home"} className="sr-only">Search help articles</label>
    <span aria-hidden="true" className="help-search-icon">⌕</span>
    <input id={compact ? "help-search-compact" : "help-search-home"} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={compact ? "Search for articles" : "Search help articles"} autoComplete="off" />
    {query.trim() && <div className="help-search-results" aria-label="Help article results" aria-live="polite">
      {results.length ? results.map((article) => <Link key={article.slug} href={`/help/article/${article.slug}`}><span>{article.title}</span><small>{article.audience === "job-seekers" ? "For teachers" : "For schools"} · {article.topic}</small></Link>) : <p>No matching articles yet. Try a shorter search, or <Link href="/help/contact">choose a contact topic</Link>.</p>}
    </div>}
  </div>;
}
