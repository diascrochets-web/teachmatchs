import type { MetadataRoute } from "next";
import { careerArticles } from "@/lib/career-advice";
import { newsPosts } from "@/lib/news-content";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { SITE_ORIGIN } from "@/lib/seo";

const staticPaths = ["/", "/jobs", "/schools", "/company-reviews", "/salaries", "/employers", "/about", "/career-advice", "/news", "/help", "/help/job-seekers", "/help/employers", "/help/contact", "/terms", "/privacy-center", "/cookies"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const urls: MetadataRoute.Sitemap = [
    ...staticPaths.map((path) => ({ url: `${SITE_ORIGIN}${path}`, changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.6 })),
    ...careerArticles.map((article) => ({ url: `${SITE_ORIGIN}/career-advice/${article.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...newsPosts.map((post) => ({ url: `${SITE_ORIGIN}/news/${post.slug}`, lastModified: new Date(`${post.publishedAt}T12:00:00+01:00`), changeFrequency: "monthly" as const, priority: 0.5 })),
  ];

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const [{ data: jobs }, { data: schools }] = await Promise.all([
        supabase.from("jobs").select("id, created_at").eq("status", "published").limit(1000),
        supabase.from("school_profiles").select("id").eq("verification_status", "approved").limit(1000),
      ]);
      urls.push(...(jobs ?? []).map((job) => ({ url: `${SITE_ORIGIN}/jobs/${job.id}`, lastModified: new Date(job.created_at), changeFrequency: "weekly" as const, priority: 0.7 })));
      urls.push(...(schools ?? []).map((school) => ({ url: `${SITE_ORIGIN}/schools/${school.id}`, changeFrequency: "weekly" as const, priority: 0.5 })));
    } catch {
      // Keep the public sitemap available when the database is briefly unreachable.
    }
  }

  return urls;
}
