"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { helpArticles, helpTopics, type HelpAudience } from "@/lib/help-center-content";

export function HelpAudienceBrowser({ audience }: { audience: HelpAudience }) {
  const [tab, setTab] = useState<"topics" | "guides">("topics");
  const config = helpTopics[audience];
  const articles = useMemo(() => helpArticles.filter((article) => article.audience === audience), [audience]);
  const topics = config.topics.map((topic) => ({
    title: topic,
    articles: articles.filter((article) => article.topic === topic || (topic === "Applying for a job" && article.topic === "Applications and interviews")),
  })).filter((topic) => topic.articles.length);
  const guides = articles.filter((article) => article.kind === "guide");

  useEffect(() => {
    const syncTabFromHash = () => {
      if (window.location.hash === "#help-guides-tab") setTab("guides");
      if (window.location.hash === "#help-topics-tab" || window.location.hash === "#help-directory") setTab("topics");
    };
    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);
    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, []);

  return <>
    <div id="help-directory" className="help-directory-tabs" role="tablist" aria-label="Help directory view">
      <button id="help-topics-tab" type="button" role="tab" aria-selected={tab === "topics"} aria-controls="help-directory-panel" onClick={() => setTab("topics")}>Topics</button>
      <button id="help-guides-tab" type="button" role="tab" aria-selected={tab === "guides"} aria-controls="help-directory-panel" onClick={() => setTab("guides")}>Guides</button>
    </div>
    <div id="help-directory-panel" className="help-directory-panel" role="tabpanel" aria-labelledby={tab === "topics" ? "help-topics-tab" : "help-guides-tab"}>
      {tab === "topics" ? <div className="help-topic-grid">{topics.map((topic, index) => <a className="help-topic-card" href={`#help-topic-${index}`} key={topic.title}><strong>{topic.title}</strong><span>{topic.articles.length} {topic.articles.length === 1 ? "article" : "articles"}</span></a>)}</div> : <div className="help-guide-list">{guides.map((guide) => <Link href={`/help/article/${guide.slug}`} className="help-guide-row" key={guide.slug}><span><small>Guide</small><strong>{guide.title}</strong><span>{guide.summary}</span></span><b aria-hidden="true">›</b></Link>)}</div>}
      {tab === "topics" && <div className="help-topic-articles">{topics.map((topic, index) => <section id={`help-topic-${index}`} key={topic.title}><h2>{topic.title}</h2>{topic.articles.map((article) => <Link key={article.slug} href={`/help/article/${article.slug}`}><span>{article.title}</span><small>{article.summary}</small></Link>)}</section>)}</div>}
    </div>
  </>;
}
