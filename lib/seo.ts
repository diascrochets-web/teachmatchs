import type { Metadata } from "next";

const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const SITE_ORIGIN = configuredOrigin && /^https:\/\//i.test(configuredOrigin) && !/localhost|127\.0\.0\.1/i.test(configuredOrigin)
  ? configuredOrigin.replace(/\/$/, "")
  : "https://teachmatchs.com";

export function pageMetadata(title: string, description: string, path: string, options: { noIndex?: boolean } = {}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_NG",
      siteName: "TeachMatchs",
      title: `${title} | TeachMatchs`,
      description,
      url: `${SITE_ORIGIN}${path}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${title} — TeachMatchs` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | TeachMatchs`,
      description,
      images: ["/opengraph-image"],
    },
    ...(options.noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export function jsonLd(value: Record<string, unknown>) {
  return { __html: JSON.stringify(value).replace(/</g, "\\u003c") };
}
