import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_ORIGIN, jsonLd } from "@/lib/seo";
import { CookieNotice } from "@/components/cookie-notice";
import "./globals.css";
import "./reference-design.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: "Teaching jobs in Nigeria", template: "%s | TeachMatchs" },
  description:
    "Find teaching jobs across Nigeria, explore verified schools, or connect your school with qualified teachers on TeachMatchs.",
  applicationName: "TeachMatchs",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "TeachMatchs",
    title: "Teaching jobs in Nigeria | TeachMatchs",
    description: "Find teaching jobs and verified schools across Nigeria.",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TeachMatchs — teaching jobs across Nigeria" }],
  },
  twitter: { card: "summary_large_image", title: "Teaching jobs in Nigeria | TeachMatchs", description: "Find teaching jobs and verified schools across Nigeria.", images: ["/opengraph-image"] },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: "TeachMatchs", url: SITE_ORIGIN, logo: `${SITE_ORIGIN}/teachmatchs-handshake-logo.png`, description: "A Nigerian platform connecting teachers with schools and teaching jobs." },
            { "@type": "WebSite", "@id": `${SITE_ORIGIN}/#website`, name: "TeachMatchs", url: SITE_ORIGIN, inLanguage: "en-NG", publisher: { "@id": `${SITE_ORIGIN}/#organization` } },
          ],
        })} />
        {children}
        <CookieNotice />
      </body>
    </html>
  );
}
