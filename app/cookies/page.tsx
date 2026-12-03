import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CookieSettingsPanel } from "@/components/cookie-settings-panel";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Cookie policy",
  "Learn which cookies and browser storage TeachMatchs uses, what they do, and how to manage your preferences.",
  "/cookies",
);

const sections = [
  ["overview", "At a glance"],
  ["cookie-types", "What we use"],
  ["cookie-list", "Cookie list"],
  ["manage", "Manage preferences"],
  ["browser-controls", "Browser controls"],
];

export default function CookiePolicyPage() {
  return (
    <main className="cookie-policy-page">
      <SiteHeader />
      <section className="cookie-policy-hero">
        <div className="cookie-policy-hero-orbit cookie-policy-orbit-one" aria-hidden="true" />
        <div className="cookie-policy-hero-orbit cookie-policy-orbit-two" aria-hidden="true" />
        <div className="cookie-policy-hero-inner">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy", href: "/privacy-center" }, { label: "Cookie policy" }]} />
          <p className="cookie-policy-eyebrow"><span /> YOUR PRIVACY, IN YOUR HANDS</p>
          <h1>Cookies, clearly explained.</h1>
          <p className="cookie-policy-lede">A straightforward guide to the small bits of browser storage that help TeachMatchs work and remember your choices.</p>
          <div className="cookie-policy-updated"><span aria-hidden="true">◷</span> Updated 3 December 2026 <i /> About 4 minutes to read</div>
          <div className="cookie-policy-hero-art" aria-hidden="true"><span className="cookie-art-cookie cookie-art-large">T</span><span className="cookie-art-cookie cookie-art-small">✓</span><span className="cookie-art-line" /></div>
        </div>
      </section>

      <div className="cookie-policy-layout">
        <nav className="cookie-policy-toc" aria-label="On this page">
          <strong>On this page</strong>
          {sections.map(([id, label], index) => <a key={id} href={`#${id}`}><span>{String(index + 1).padStart(2, "0")}</span>{label}</a>)}
          <div className="cookie-policy-toc-note"><span aria-hidden="true">⌑</span><p>We ask before enabling optional cookies.</p></div>
        </nav>

        <article className="cookie-policy-article">
          <section className="cookie-policy-summary" id="overview">
            <div><span className="cookie-summary-icon" aria-hidden="true">✓</span><strong>Essential</strong><p>Always on, so sign-in and your consent choice work.</p></div>
            <div><span className="cookie-summary-icon cookie-summary-optional" aria-hidden="true">✳</span><strong>Optional</strong><p>Theme and popular-search activity start only with your choice.</p></div>
            <div><span className="cookie-summary-icon cookie-summary-duration" aria-hidden="true">365</span><strong>Your choice</strong><p>Saved for one year. You can change it here any time.</p></div>
          </section>

          <section className="cookie-policy-section" id="cookie-types">
            <p className="cookie-policy-eyebrow">01 / THE BASICS</p>
            <h2>What are cookies?</h2>
            <p>Cookies are small values saved by your browser when you visit a site. We also use limited local storage for the same kind of browser-level preference or activity record. We keep these uses focused on account access, your choices and site features you opt into.</p>
            <div className="cookie-policy-callout"><span aria-hidden="true">i</span><p><strong>We don’t use advertising cookies.</strong> Optional site activity is used to calculate popular TeachMatchs searches, jobs, locations and schools.</p></div>
          </section>

          <section className="cookie-policy-section" id="cookie-list">
            <p className="cookie-policy-eyebrow">02 / WHAT’S STORED</p>
            <h2>What TeachMatchs uses</h2>
            <p>Here’s what each item does and when it is saved.</p>
            <div className="cookie-inventory">
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-essential" aria-hidden="true">↗</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>Account session</h3><span className="cookie-tag cookie-tag-required">Essential</span></div><p>Supabase Auth manages the session cookies used to keep you signed in and protect account requests. TeachMatchs does not create a separate Express session ID.</p><dl><div><dt>Purpose</dt><dd>Sign-in and account security</dd></div><div><dt>Duration</dt><dd>Managed by Supabase Auth</dd></div></dl></div>
              </article>
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-consent" aria-hidden="true">✓</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>cookie_consent</h3><span className="cookie-tag cookie-tag-required">Essential</span></div><p>Stores whether you chose all cookies or essential cookies only. This lets us respect your choice on later visits.</p><dl><div><dt>Purpose</dt><dd>Remember your consent</dd></div><div><dt>Duration</dt><dd>1 year</dd></div><div><dt>Protection</dt><dd>HttpOnly · Secure · SameSite=Lax</dd></div></dl></div>
              </article>
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-theme" aria-hidden="true">◐</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>teachmatch_theme</h3><span className="cookie-tag cookie-tag-optional">Optional</span></div><p>Remembers the light or dark theme you choose. It is only saved after you allow optional cookies.</p><dl><div><dt>Purpose</dt><dd>Remember your theme</dd></div><div><dt>Duration</dt><dd>1 year</dd></div><div><dt>Protection</dt><dd>HttpOnly · Secure · SameSite=Lax</dd></div></dl></div>
              </article>
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-activity" aria-hidden="true">⌕</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>Popular activity storage</h3><span className="cookie-tag cookie-tag-optional">Optional</span></div><p>When optional cookies are allowed, local storage keeps a random browser ID and daily duplicate markers for the searches, roles, locations and schools you explore. Activity is not sent before consent.</p><dl><div><dt>Purpose</dt><dd>Show community trends</dd></div><div><dt>Duration</dt><dd>Until browser data is cleared</dd></div><div><dt>Stored as</dt><dd>Browser local storage, not a cookie</dd></div></dl></div>
              </article>
            </div>
          </section>

          <section className="cookie-policy-section" id="manage">
            <p className="cookie-policy-eyebrow">03 / YOUR CHOICE</p>
            <h2>Manage cookie preferences</h2>
            <p>Essential cookies are needed for sign-in and to remember this choice. Optional preferences and site activity are off until you allow them. You can update your choice whenever you like.</p>
            <CookieSettingsPanel />
          </section>

          <section className="cookie-policy-section cookie-browser-section" id="browser-controls">
            <p className="cookie-policy-eyebrow">04 / ANOTHER WAY TO CONTROL STORAGE</p>
            <h2>Your browser settings</h2>
            <p>You can remove cookies or local storage from your browser’s privacy settings. If you clear the consent cookie, we’ll ask for your choice again. Clearing the session cookies may sign you out; clearing activity storage resets the browser’s trend identifier and duplicate markers.</p>
            <div className="cookie-policy-bottom-links"><Link href="/privacy-center">Visit the Privacy Center <span aria-hidden="true">→</span></Link><Link href="/help/contact">Contact support <span aria-hidden="true">→</span></Link></div>
          </section>
          <p className="cookie-policy-last-updated">Cookie policy · Last updated 3 December 2026</p>
        </article>
      </div>
    </main>
  );
}
