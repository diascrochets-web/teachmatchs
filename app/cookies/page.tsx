import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CookieSettingsPanel } from "@/components/cookie-settings-panel";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Cookie policy",
  "A practical, detailed guide to the cookies and browser storage TeachMatchs uses, why they are used, and how to control your choices.",
  "/cookies",
);

const sections = [
  ["at-a-glance", "The short version"],
  ["cookies-explained", "Cookies, simply"],
  ["essential", "Essential storage"],
  ["optional", "Optional features"],
  ["inventory", "Storage inventory"],
  ["consent", "Your consent"],
  ["manage", "Manage choices"],
  ["browser-controls", "Browser controls"],
  ["questions", "Common questions"],
  ["changes", "Policy updates"],
];

function Chapter({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return <div className="cookie-chapter-heading"><span>{number}</span><h2>{title}</h2>{children}</div>;
}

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
          <h1>A clearer view of cookies.</h1>
          <p className="cookie-policy-lede">A useful, human guide to what your browser remembers when you visit TeachMatchs, what we use it for, and how you stay in control.</p>
          <div className="cookie-policy-updated"><span aria-hidden="true">◷</span> Updated 7 December 2026 <i /> About 10 minutes to read</div>
          <div className="cookie-policy-hero-art" aria-hidden="true"><span className="cookie-art-cookie cookie-art-large">T</span><span className="cookie-art-cookie cookie-art-small">✓</span><span className="cookie-art-line" /></div>
          <div className="cookie-policy-hero-note"><span aria-hidden="true">✳</span> No advertising cookies. No optional activity before you choose.</div>
        </div>
      </section>

      <div className="cookie-policy-layout">
        <nav className="cookie-policy-toc" aria-label="On this page">
          <strong>Explore this guide</strong>
          {sections.map(([id, label], index) => <a key={id} href={`#${id}`}><span>{index === 0 ? "•" : String(index).padStart(2, "0")}</span>{label}</a>)}
          <div className="cookie-policy-toc-note"><span aria-hidden="true">⌑</span><p>Your choice is yours. Update it here whenever you need.</p></div>
        </nav>

        <article className="cookie-policy-article">
          <section className="cookie-policy-summary" id="at-a-glance">
            <div><span className="cookie-summary-icon" aria-hidden="true">✓</span><strong>Only what’s useful</strong><p>Core account and consent functions work with essential storage.</p></div>
            <div><span className="cookie-summary-icon cookie-summary-optional" aria-hidden="true">✳</span><strong>You choose extras</strong><p>Theme and anonymous trend activity wait for your consent.</p></div>
            <div><span className="cookie-summary-icon cookie-summary-duration" aria-hidden="true">365</span><strong>Easy to change</strong><p>Your choice is remembered for up to one year.</p></div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="cookies-explained">
            <p className="cookie-policy-eyebrow">PRIVACY BASICS / START HERE</p>
            <Chapter number="01" title="Cookies, in plain language"><p className="cookie-chapter-deck">A small note from your browser that helps a website remember something.</p></Chapter>
            <p>When you open a website, your browser and the site exchange information so the page can load and respond. A cookie is a small piece of text that a website asks your browser to keep. On a later visit, the browser can send that cookie back to the same site. That can help the site remember a choice, maintain a sign-in session, or recognise that you already answered a question.</p>
            <p>Cookies are not little programs. They cannot rummage through your computer or read unrelated files. They are also not the only way a site can remember something. Browsers offer other storage areas, including local storage. TeachMatchs uses a small amount of local storage for optional search-trend activity after consent. This policy describes both, so “cookie choices” is easy to understand even where a particular item is technically stored somewhere else.</p>
            <div className="cookie-policy-callout"><span aria-hidden="true">i</span><p><strong>Our approach is deliberately simple.</strong> We use essential storage to operate the service and remember your decision. Optional storage supports a small set of features you can choose to enable. We do not use advertising cookies.</p></div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="essential">
            <p className="cookie-policy-eyebrow">ESSENTIAL STORAGE / THE SERVICE BASICS</p>
            <Chapter number="02" title="What has to work"><p className="cookie-chapter-deck">A sign-in should stay signed in. Your privacy choice should stick.</p></Chapter>
            <p>Some browser storage supports the basic functions you ask TeachMatchs to provide. When you sign in, Supabase Auth manages the authentication session used by the website to recognise your account. Its session handling is managed by Supabase and the TeachMatchs authentication integration; it is not a separate Express session created by this cookie page.</p>
            <p>TeachMatchs also saves your consent choice in <code>cookie_consent</code>. Without that record, we would not know whether you selected essential-only use or allowed optional features, so we would need to ask again. The cookie contains the choice itself, not a profile of your browsing. It is set by the server with <code>HttpOnly</code>, <code>Secure</code>, and <code>SameSite=Lax</code> attributes and expires after one year.</p>
            <div className="cookie-process-strip" aria-label="How the consent choice works">
              <div><b>1</b><strong>You choose</strong><span>Essential only or optional features too.</span></div>
              <i aria-hidden="true">→</i>
              <div><b>2</b><strong>We remember</strong><span>A secure preference cookie stores your selection.</span></div>
              <i aria-hidden="true">→</i>
              <div><b>3</b><strong>You can revisit</strong><span>Change it later from this page.</span></div>
            </div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="optional">
            <p className="cookie-policy-eyebrow">OPTIONAL FEATURES / YOUR EXTRAS</p>
            <Chapter number="03" title="What optional storage adds"><p className="cookie-chapter-deck">A theme that feels right to you, and a better picture of what people are looking for.</p></Chapter>
            <h3 className="cookie-subheading">Your light or dark theme</h3>
            <p>If you allow optional preferences, you can choose a light or dark appearance. TeachMatchs saves that preference in the <code>teachmatch_theme</code> cookie so the site can recall it on a later visit. The cookie is set by the server with <code>HttpOnly</code>, <code>Secure</code>, and <code>SameSite=Lax</code> attributes and has a one-year expiry. The page reads the selected value through a same-origin settings request and applies the theme in the browser.</p>
            <h3 className="cookie-subheading">Community search trends</h3>
            <p>TeachMatchs can show popular searches, jobs, locations, and schools based on activity from people using the site. If you allow optional features, your browser keeps a random browser identifier and short-lived duplicate markers in local storage. These help avoid repeatedly counting the same action in the same day. The identifier is not a cookie, and this activity is not sent before you give consent.</p>
            <p>Trend activity is intended to describe broad interest, not to build an advertising profile. You can say no to optional storage and still use the essential parts of TeachMatchs. You can also withdraw consent later; the site stops using the optional features that depend on it and removes the saved theme preference.</p>
            <div className="cookie-feature-pair">
              <div><span className="cookie-feature-mark">◐</span><strong>A familiar look</strong><p>Your selected appearance can follow you between visits on this browser.</p></div>
              <div><span className="cookie-feature-mark">⌕</span><strong>Useful community signals</strong><p>Popular activity can help visitors discover what others are exploring.</p></div>
            </div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="inventory">
            <p className="cookie-policy-eyebrow">STORAGE INVENTORY / THE DETAILS</p>
            <Chapter number="04" title="Your browser storage inventory"><p className="cookie-chapter-deck">Here is what we currently describe on this page and the job each item does.</p></Chapter>
            <div className="cookie-inventory">
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-essential" aria-hidden="true">↗</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>Supabase Auth session</h3><span className="cookie-tag cookie-tag-required">Essential</span></div><p>Managed by Supabase Auth and the TeachMatchs authentication integration to keep an authenticated session available to account features.</p><dl><div><dt>Purpose</dt><dd>Sign-in and account access</dd></div><div><dt>Duration</dt><dd>Managed by the authentication service</dd></div><div><dt>Control</dt><dd>Sign out to end your account session</dd></div></dl></div>
              </article>
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-consent" aria-hidden="true">✓</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>cookie_consent</h3><span className="cookie-tag cookie-tag-required">Essential</span></div><p>Remembers whether you chose all optional features or essential-only use. It lets the site honour your decision on future visits.</p><dl><div><dt>Purpose</dt><dd>Save your cookie choice</dd></div><div><dt>Duration</dt><dd>1 year</dd></div><div><dt>Protection</dt><dd>HttpOnly · Secure · SameSite=Lax</dd></div></dl></div>
              </article>
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-theme" aria-hidden="true">◐</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>teachmatch_theme</h3><span className="cookie-tag cookie-tag-optional">Optional</span></div><p>Remembers the light or dark theme you selected, but only after optional consent has been granted.</p><dl><div><dt>Purpose</dt><dd>Save your appearance preference</dd></div><div><dt>Duration</dt><dd>1 year</dd></div><div><dt>Protection</dt><dd>HttpOnly · Secure · SameSite=Lax</dd></div></dl></div>
              </article>
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-activity" aria-hidden="true">⌕</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>Popular activity storage</h3><span className="cookie-tag cookie-tag-optional">Optional</span></div><p>A random browser identifier and daily duplicate markers in local storage support aggregated popular-search features after consent. This is browser storage, not a cookie.</p><dl><div><dt>Purpose</dt><dd>Understand broad search interest</dd></div><div><dt>Duration</dt><dd>Until browser storage is cleared</dd></div><div><dt>Control</dt><dd>Decline optional consent or clear site data</dd></div></dl></div>
              </article>
            </div>
            <p className="cookie-inventory-footnote">Cookie names, purposes, and settings can change as the service evolves. We will update this page when our use changes in a meaningful way.</p>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="consent">
            <p className="cookie-policy-eyebrow">CONSENT / YOUR DECISION</p>
            <Chapter number="05" title="Consent should be a real choice"><p className="cookie-chapter-deck">You can use TeachMatchs without saying yes to optional storage.</p></Chapter>
            <p>When no choice has been saved, TeachMatchs asks whether you want to allow optional features. You can accept them or choose essential-only use. Both actions are available from the consent banner. The banner links to this policy so you can understand the choice before making it.</p>
            <p>Choosing essential-only keeps the account and consent functions available while leaving optional theme storage and search activity off. Choosing optional features allows the theme preference and trend activity described above. We do not treat visiting the site, scrolling, or ignoring the banner as consent. We store the choice you actively select.</p>
            <p>If you change your mind, use the controls below. Moving back to essential-only removes the saved theme cookie and stops optional search activity from being used. Your choice cookie remains so we can remember that you opted out. To start fresh, you can clear site cookies in your browser and choose again the next time you visit.</p>
            <div className="cookie-policy-callout cookie-policy-callout-warm"><span aria-hidden="true">↻</span><p><strong>Changing your mind is expected.</strong> Cookie preferences are not a one-time door. You can revisit these controls whenever you want.</p></div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="manage">
            <p className="cookie-policy-eyebrow">PREFERENCES / YOUR CONTROLS</p>
            <Chapter number="06" title="Manage cookie preferences"><p className="cookie-chapter-deck">Choose what feels comfortable. The controls show the current choice saved for this browser.</p></Chapter>
            <p>Essential storage is always on because the site needs it to remember your answer and support account access. Optional storage is off unless you allow it. If the settings panel cannot reach the server, it will tell you that the choice could not be saved; please try again rather than assuming your selection was recorded.</p>
            <CookieSettingsPanel />
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="browser-controls">
            <p className="cookie-policy-eyebrow">BROWSER CONTROLS / YOUR RULES</p>
            <Chapter number="07" title="Browser-level controls"><p className="cookie-chapter-deck">You can also clear or block site storage directly in your browser.</p></Chapter>
            <p>Most browsers let you inspect, remove, or block cookies for individual websites. You can also clear a site’s local storage through its privacy or site-data controls. The names of these controls differ between browsers, but they are usually found under Settings, Privacy, Cookies, or Site data.</p>
            <div className="cookie-browser-steps">
              <div><b>01</b><strong>Open browser settings</strong><p>Look for privacy, cookies, or site data.</p></div>
              <div><b>02</b><strong>Find TeachMatchs</strong><p>Search the saved site data for teachmatchs.com.</p></div>
              <div><b>03</b><strong>Remove or block</strong><p>Clear stored data or adjust what the browser permits.</p></div>
            </div>
            <p>Clearing the consent cookie means we will ask for your choice again. Clearing authentication storage may sign you out, so make sure you can access your account before doing that. Removing local storage resets this browser’s optional trend identifier and duplicate markers. Blocking all cookies can prevent sign-in or other site functions from working as expected.</p>
            <div className="cookie-policy-bottom-links"><Link href="/privacy-center">Visit the Privacy Center <span aria-hidden="true">→</span></Link><Link href="/help/contact">Contact support <span aria-hidden="true">→</span></Link></div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="questions">
            <p className="cookie-policy-eyebrow">COMMON QUESTIONS / QUICK ANSWERS</p>
            <Chapter number="08" title="Questions people often ask"><p className="cookie-chapter-deck">A few direct answers to the things that can feel unclear.</p></Chapter>
            <div className="cookie-faq-list">
              <details><summary>Can I use TeachMatchs if I reject optional cookies?</summary><p>Yes. Essential account and consent functions remain available. Optional theme preference and popular activity features stay off until you choose to allow them.</p></details>
              <details><summary>Does TeachMatchs sell cookie data to advertisers?</summary><p>This site does not use advertising cookies. Optional search-trend activity supports TeachMatchs features such as showing what people are exploring; it is not enabled before consent.</p></details>
              <details><summary>Why can’t I read the theme cookie in browser JavaScript?</summary><p>The theme cookie is marked HttpOnly so scripts running in the page cannot read it. The page asks a same-origin server endpoint for the saved theme and updates your display from that response.</p></details>
              <details><summary>Is local storage the same thing as a cookie?</summary><p>No. Both can preserve information in a browser, but they work differently. We include local storage here because it supports an optional feature and you should be able to understand and control it too.</p></details>
              <details><summary>How long is my choice kept?</summary><p>The TeachMatchs consent choice is saved for one year. Browser data can be removed sooner through your browser settings. Supabase Auth controls the lifetime of its own sign-in session.</p></details>
              <details><summary>What if I use a different phone or computer?</summary><p>These preferences are saved in the browser you used to make the choice. They do not automatically move to another device or browser profile.</p></details>
            </div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="changes">
            <p className="cookie-policy-eyebrow">POLICY UPDATES / KEEPING THIS CURRENT</p>
            <Chapter number="09" title="When this policy changes"><p className="cookie-chapter-deck">The explanation should keep pace with the product.</p></Chapter>
            <p>We may update this page when TeachMatchs changes how it uses cookies or browser storage, when the features themselves change, or when we need to make an explanation clearer. The date near the top shows when this page was last reviewed. If a change affects the choices available to you, we will make the updated controls and information easy to find.</p>
            <p>This page is a guide to current TeachMatchs browser storage, not a promise that every browser or authentication service behaves identically. Supabase Auth manages its own session implementation. The TeachMatchs preference endpoint manages the consent and theme cookies described in the inventory. If you need help with a particular account or privacy question, contact our support team.</p>
            <div className="cookie-policy-contact-card"><div><span>Need a hand?</span><h3>We’re happy to clarify.</h3><p>Ask us about a preference, a browser control, or how this page describes a specific feature.</p></div><Link href="/help/contact">Contact TeachMatchs support <span aria-hidden="true">→</span></Link></div>
          </section>

          <p className="cookie-policy-last-updated">TeachMatchs Cookie Policy <span>·</span> Last updated 7 December 2026</p>
        </article>
      </div>

      <footer className="cookie-reference-footer" aria-label="Cookie policy footer">
        <div className="cookie-reference-footer-grid">
          <section>
            <p className="cookie-reference-label">PRIVACY / STATUS</p>
            <h2>Your settings stay yours.</h2>
            <p>Essential storage keeps the service working. Optional features wait for your say-so.</p>
          </section>
          <section>
            <p className="cookie-reference-label">YOUR CHOICES</p>
            <p>Want to change a preference or check what you selected?</p>
            <Link href="#manage" className="cookie-reference-action">Open cookie settings <span aria-hidden="true">↗</span></Link>
          </section>
          <section>
            <p className="cookie-reference-label">SAY HELLO</p>
            <Link href="/privacy-center">Privacy Center</Link>
            <Link href="/help/contact">Contact support</Link>
          </section>
        </div>
        <div className="cookie-reference-wordmark" role="img" aria-label="TeachMatchs">
          {Array.from("TEACHMATCHS").map((letter, index) => <span aria-hidden="true" key={`${letter}-${index}`}>{letter}</span>)}
        </div>
        <div className="cookie-reference-footer-bottom"><span>TeachMatchs · Cookie policy</span><span>Keep your choices close.</span></div>
      </footer>
    </main>
  );
}
