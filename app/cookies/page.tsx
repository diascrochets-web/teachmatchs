import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CookieSettingsPanel } from "@/components/cookie-settings-panel";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Cookie policy",
  "Read how TeachMatchs uses essential cookies, optional theme preferences, and browser storage for community trends—and how to manage your choices.",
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
          <p className="cookie-policy-eyebrow"><span /> TEACHMATCHS PRIVACY GUIDE</p>
          <h1>Cookies, choices, and your browser.</h1>
          <p className="cookie-policy-lede">This guide explains what TeachMatchs stores in your browser, why each item is used, when optional features begin, and how you can change your choices.</p>
          <div className="cookie-policy-updated"><span aria-hidden="true">◷</span> Updated 8 December 2026 <i /> About 10 minutes to read</div>
          <div className="cookie-policy-hero-art" aria-hidden="true"><span className="cookie-art-cookie cookie-art-large">T</span><span className="cookie-art-cookie cookie-art-small">✓</span><span className="cookie-art-line" /></div>
          <div className="cookie-policy-hero-note"><span aria-hidden="true">✳</span> No advertising cookies. Optional activity starts only after you choose.</div>
        </div>
      </section>

      <div className="cookie-policy-layout">
        <nav className="cookie-policy-toc" aria-label="On this page">
          <strong>Explore this guide</strong>
          {sections.map(([id, label], index) => <a key={id} href={`#${id}`}><span>{index === 0 ? "•" : String(index).padStart(2, "0")}</span>{label}</a>)}
          <div className="cookie-policy-toc-note"><span aria-hidden="true">⌑</span><p>Your choice belongs to you. Return to Cookie settings at any time to review or change it.</p></div>
        </nav>

        <article className="cookie-policy-article">
          <section className="cookie-policy-summary" id="at-a-glance">
            <div><span className="cookie-summary-icon" aria-hidden="true">✓</span><strong>Essential functions</strong><p>Account sessions and your saved cookie choice support the service.</p></div>
            <div><span className="cookie-summary-icon cookie-summary-optional" aria-hidden="true">✳</span><strong>Optional by choice</strong><p>Theme preferences and community search trends wait for consent.</p></div>
            <div><span className="cookie-summary-icon cookie-summary-duration" aria-hidden="true">365</span><strong>Control stays with you</strong><p>Change your choice later; the consent preference lasts up to one year.</p></div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="cookies-explained">
            <p className="cookie-policy-eyebrow">PRIVACY BASICS / START HERE</p>
            <Chapter number="01" title="Cookies, in plain language"><p className="cookie-chapter-deck">Small browser records help a website remember a limited piece of information.</p></Chapter>
            <p>A cookie is a short text value that a website asks your browser to keep. When you return to that website, the browser can send the value back. This exchange can support a sign-in session or remember a setting, such as the cookie choice you made. Cookies are linked to a website and are not programs that can search your device or read unrelated files.</p>
            <p>Cookies are one form of browser storage. Websites can also use storage areas such as local storage, which remains in the browser until it is removed. This distinction matters on TeachMatchs: the consent and theme preferences are cookies, while the optional visitor identifier and daily trend markers are kept in local storage. This guide covers both because each can help a website remember information.</p>
            <p>This policy describes the browser storage currently used by TeachMatchs and the controls available on this page. It focuses on cookies and related browser storage; it is not a complete explanation of how account details, CVs, applications, school documents, or messages are handled. See the <Link href="/privacy-center">Privacy Center</Link> for current privacy information and updates.</p>
            <div className="cookie-policy-callout"><span aria-hidden="true">i</span><p><strong>Our approach.</strong> Essential storage supports requested service functions. Optional storage is used only after you choose to allow it. TeachMatchs does not use advertising cookies.</p></div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="essential">
            <p className="cookie-policy-eyebrow">ESSENTIAL STORAGE / THE SERVICE BASICS</p>
            <Chapter number="02" title="Storage that supports the service"><p className="cookie-chapter-deck">Account access and a remembered privacy choice rely on essential storage.</p></Chapter>
            <p>When you sign in, Supabase Auth and the TeachMatchs authentication integration use browser cookies to maintain the session needed by account features. Supabase manages the session format and lifecycle through the site’s server and browser clients. The precise cookie names, number of cookie parts, and session duration may depend on the authentication service and its configuration. Signing out ends the active account session through the sign-in controls.</p>
            <p>TeachMatchs also uses an essential cookie called <code>cookie_consent</code>. It records the choice you actively make: <em>essential</em> or <em>all</em>. This lets the site remember whether optional features may run and prevents the consent prompt from appearing on every visit. The cookie does not contain your name, email address, search history, or a browsing profile.</p>
            <p>The consent cookie is set by the TeachMatchs server with <code>HttpOnly</code>, <code>Secure</code>, and <code>SameSite=Lax</code> attributes and a one-year maximum age. These attributes limit access from page scripts, require HTTPS in production, and restrict when the browser sends the cookie in cross-site requests. The cookie is essential because it stores the privacy choice itself.</p>
            <div className="cookie-process-strip" aria-label="How the consent choice works">
              <div><b>1</b><strong>You choose</strong><span>Essential storage only or optional features as well.</span></div>
              <i aria-hidden="true">→</i>
              <div><b>2</b><strong>We remember</strong><span>The server stores your selection in the consent cookie.</span></div>
              <i aria-hidden="true">→</i>
              <div><b>3</b><strong>You can revisit</strong><span>Review or change it later in Cookie settings.</span></div>
            </div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="optional">
            <p className="cookie-policy-eyebrow">OPTIONAL FEATURES / YOUR EXTRAS</p>
            <Chapter number="03" title="Optional features, by permission"><p className="cookie-chapter-deck">A saved appearance and community-level search trends are available only after you opt in.</p></Chapter>
            <h3 className="cookie-subheading">Your light or dark theme</h3>
            <p>If you allow optional features, you can select a light or dark appearance. TeachMatchs saves that selection in the <code>teachmatch_theme</code> cookie so the site can apply the same appearance on a later visit. The server sets this cookie with <code>HttpOnly</code>, <code>Secure</code>, and <code>SameSite=Lax</code> attributes and a one-year maximum age. Because the cookie is HttpOnly, page scripts cannot read it directly. Instead, the page requests the saved setting from a same-origin endpoint and uses the response to display the selected theme.</p>
            <p>The theme cookie is optional. It is not created until you have allowed optional features and then saved a theme choice. If you change your consent to essential-only, TeachMatchs removes the saved theme cookie. You can still use the site without setting a persistent theme.</p>
            <h3 className="cookie-subheading">Community search trends</h3>
            <p>With optional consent, TeachMatchs may record a search term or the name of a job, location, or school that a visitor explores. These records help display the popular searches, jobs, locations, and schools that people are viewing. Search and browsing features continue to work if trend activity is unavailable or declined.</p>
            <p>To limit repeat counts, the browser creates a random visitor identifier and stores it in local storage. The activity record includes that identifier, a category, and the relevant term; the trend event does not include an email address, phone number, or account ID. The site also keeps a local marker for a category and term on a given day, so the same browser does not repeatedly count the same activity that day. These local-storage entries remain until you clear this site’s browser storage.</p>
            <p>The identifier is pseudonymous: it distinguishes a browser for trend counting, but it does not verify who is using the device. A term is shown in the trend lists only after activity meets the site’s current threshold of at least two distinct browser identifiers within the previous 30 days. That threshold is a display rule, not proof that two separate people were involved. TeachMatchs does not use this activity for advertising profiles.</p>
            <p>Optional trend recording starts only after the consent endpoint confirms that you selected all optional features. If consent is essential-only, the site does not create or send the visitor identifier for this purpose. If local storage is blocked, search and job browsing still work; the activity simply is not recorded from that browser.</p>
            <div className="cookie-feature-pair">
              <div><span className="cookie-feature-mark">◐</span><strong>A familiar look</strong><p>Your selected appearance can be remembered on this browser after optional consent.</p></div>
              <div><span className="cookie-feature-mark">⌕</span><strong>Useful community signals</strong><p>Aggregated interest can help visitors discover the roles and places others are exploring.</p></div>
            </div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="inventory">
            <p className="cookie-policy-eyebrow">STORAGE INVENTORY / THE DETAILS</p>
            <Chapter number="04" title="Your browser storage inventory"><p className="cookie-chapter-deck">Review each item’s purpose, category, duration, and available control.</p></Chapter>
            <div className="cookie-inventory">
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-essential" aria-hidden="true">↗</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>Supabase Auth session</h3><span className="cookie-tag cookie-tag-required">Essential</span></div><p>Supabase Auth and the TeachMatchs authentication integration use session cookies so account features can recognise a signed-in user. These cookies are managed by the authentication service and may be represented by more than one browser cookie.</p><dl><div><dt>Purpose</dt><dd>Maintain sign-in and account access</dd></div><div><dt>Duration</dt><dd>Managed by Supabase Auth</dd></div><div><dt>Control</dt><dd>Sign out to end your active session</dd></div></dl></div>
              </article>
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-consent" aria-hidden="true">✓</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>cookie_consent</h3><span className="cookie-tag cookie-tag-required">Essential</span></div><p>Stores the choice you made: essential-only or all optional features. The server uses it to honour your choice on future visits.</p><dl><div><dt>Purpose</dt><dd>Remember your consent setting</dd></div><div><dt>Duration</dt><dd>Up to 1 year</dd></div><div><dt>Protection</dt><dd>HttpOnly · Secure · SameSite=Lax</dd></div></dl></div>
              </article>
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-theme" aria-hidden="true">◐</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>teachmatch_theme</h3><span className="cookie-tag cookie-tag-optional">Optional</span></div><p>Stores your selected light or dark appearance. It is set only after you allow optional features and save a theme setting.</p><dl><div><dt>Purpose</dt><dd>Remember your appearance preference</dd></div><div><dt>Duration</dt><dd>Up to 1 year</dd></div><div><dt>Protection</dt><dd>HttpOnly · Secure · SameSite=Lax</dd></div></dl></div>
              </article>
              <article className="cookie-inventory-card">
                <div className="cookie-inventory-icon cookie-icon-activity" aria-hidden="true">⌕</div>
                <div className="cookie-inventory-body"><div className="cookie-inventory-title"><h3>Popular activity storage</h3><span className="cookie-tag cookie-tag-optional">Optional</span></div><p>A random browser identifier and date-keyed duplicate markers are saved in local storage to support aggregated trend lists after consent. This is browser storage, not a cookie.</p><dl><div><dt>Purpose</dt><dd>Count broad search interest once per day</dd></div><div><dt>Duration</dt><dd>Until browser storage is cleared</dd></div><div><dt>Control</dt><dd>Decline optional consent or clear site data</dd></div></dl></div>
              </article>
            </div>
            <p className="cookie-inventory-footnote">The inventory reflects the storage currently described by TeachMatchs. Authentication cookies are managed by Supabase Auth. If a feature or storage purpose changes, this guide should be updated so its descriptions remain useful.</p>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="consent">
            <p className="cookie-policy-eyebrow">CONSENT / YOUR DECISION</p>
            <Chapter number="05" title="Your consent is a choice"><p className="cookie-chapter-deck">You can use TeachMatchs without allowing optional storage.</p></Chapter>
            <p>When TeachMatchs does not have a saved consent choice, the site presents a cookie notice with two options: keep to essential storage or allow all optional features. The notice links to this guide so you can review the purposes before deciding. Your selection is sent to a same-origin TeachMatchs endpoint, which checks the request and saves the consent value in the <code>cookie_consent</code> cookie.</p>
            <p>If you choose essential-only, the site keeps the storage needed to remember that choice and support account access. It does not enable the theme preference or community-trend activity described in this policy. If you allow optional features, those features may use the theme cookie and local storage for the trend identifier and duplicate markers.</p>
            <p>TeachMatchs does not treat simply visiting the site, scrolling, or leaving the notice unanswered as consent. The optional features remain off until you actively select the option to allow them. Your choice applies to the browser that made it; it does not automatically transfer to another browser or device.</p>
            <p>You can change your choice at any time in the Cookie settings panel below. Selecting essential-only removes the saved theme cookie and disables future optional trend recording from that browser. It does not erase trend records already sent to the service. To remove the browser’s locally stored trend identifier and daily markers, clear TeachMatchs site data in your browser settings as well.</p>
            <div className="cookie-policy-callout cookie-policy-callout-warm"><span aria-hidden="true">↻</span><p><strong>Your choice can change.</strong> You can revisit these controls whenever you want. If a selection cannot be saved, the settings panel will report the problem so you can try again.</p></div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="manage">
            <p className="cookie-policy-eyebrow">PREFERENCES / YOUR CONTROLS</p>
            <Chapter number="06" title="Manage your cookie preferences"><p className="cookie-chapter-deck">Use these controls to view or update the choice saved for this browser.</p></Chapter>
            <p>The settings panel reads the current consent and theme preferences from TeachMatchs. Essential storage is always active because the site needs to maintain account sessions and remember your consent decision. Optional features stay off unless you allow them. When optional features are enabled, you can also save a light or dark theme.</p>
            <p>Choose <strong>Use essential only</strong> to switch off optional features, or choose <strong>Allow optional cookies</strong> to enable them. The panel displays the saved consent status and reports whether your change was successful. If the request fails, your previous choice remains in effect; try again when the connection is available.</p>
            <CookieSettingsPanel />
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="browser-controls">
            <p className="cookie-policy-eyebrow">BROWSER CONTROLS / YOUR RULES</p>
            <Chapter number="07" title="Manage storage in your browser"><p className="cookie-chapter-deck">Your browser provides a separate way to inspect, remove, or block TeachMatchs site data.</p></Chapter>
            <p>Browser settings can remove TeachMatchs cookies and local storage independently of the controls on this page. Menu names vary across browsers and devices, but look under Settings for Privacy, Cookies, Site data, or Website permissions. On a phone or tablet, these options are usually in the browser app’s settings rather than the device’s general settings.</p>
            <div className="cookie-browser-steps">
              <div><b>01</b><strong>Open privacy settings</strong><p>Find your browser’s controls for cookies or website data.</p></div>
              <div><b>02</b><strong>Locate TeachMatchs</strong><p>Search for teachmatchs.com in the list of saved site data.</p></div>
              <div><b>03</b><strong>Review or clear data</strong><p>Remove stored data or adjust what your browser permits.</p></div>
            </div>
            <p>Clearing <code>cookie_consent</code> means TeachMatchs will ask for your choice again. Clearing authentication cookies may sign you out, so make sure you can access your account before removing them. Clearing local storage removes this browser’s trend identifier and date-keyed markers; it does not delete trend records already received by TeachMatchs. Blocking all cookies can interfere with sign-in, consent preferences, or other site features.</p>
            <div className="cookie-policy-bottom-links"><Link href="/privacy-center">Visit the Privacy Center <span aria-hidden="true">→</span></Link><Link href="/help/contact">Contact support <span aria-hidden="true">→</span></Link></div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="questions">
            <p className="cookie-policy-eyebrow">COMMON QUESTIONS / QUICK ANSWERS</p>
            <Chapter number="08" title="Questions people often ask"><p className="cookie-chapter-deck">Straightforward answers about consent, browser storage, and account sessions.</p></Chapter>
            <div className="cookie-faq-list">
              <article><h3>Can I use TeachMatchs if I decline optional features?</h3><p>Yes. Essential account and consent functions remain available. TeachMatchs does not require optional theme preferences or trend activity to search jobs, browse schools, or use the essential parts of the service.</p></article>
              <article><h3>Does TeachMatchs use cookies for advertising?</h3><p>No. TeachMatchs does not use advertising cookies. Optional trend records support the site’s community trend lists and are not enabled until you allow optional features.</p></article>
              <article><h3>Why can’t I read the theme cookie in browser JavaScript?</h3><p>The <code>teachmatch_theme</code> cookie is set as HttpOnly, which prevents JavaScript running in the page from reading its value. The page asks a same-origin TeachMatchs endpoint for the saved preference and applies the returned theme.</p></article>
              <article><h3>Is local storage the same as a cookie?</h3><p>No. Both can keep information in a browser, but they are separate storage mechanisms. TeachMatchs uses cookies for consent and theme preferences, and local storage for an optional random trend identifier and daily duplicate markers. Browser settings can clear both.</p></article>
              <article><h3>How long are my preferences kept?</h3><p>The TeachMatchs consent and theme cookies have a maximum age of one year. Browser local storage remains until it is cleared. Supabase Auth controls the duration and refresh of its own sign-in session.</p></article>
              <article><h3>What happens if I use a different device or browser?</h3><p>Cookie choices, theme preferences, and trend identifiers are stored per browser. They do not automatically follow you to another device, browser, or browser profile. You can make a new choice wherever you use TeachMatchs.</p></article>
              <article><h3>Does withdrawing consent remove information already recorded?</h3><p>Changing to essential-only stops future optional trend recording from that browser and removes its theme cookie. It does not by itself remove trend events already sent to the service. For questions about personal information or deletion requests, use the contact details in the Privacy Center.</p></article>
              <article><h3>What if I clear all TeachMatchs site data?</h3><p>You may be signed out, and the site will no longer remember your consent or theme choice. Local trend identifiers and daily markers will also be removed. The consent notice appears again on a later visit so you can choose afresh.</p></article>
            </div>
          </section>

          <section className="cookie-policy-section cookie-reading-section" id="changes">
            <p className="cookie-policy-eyebrow">POLICY UPDATES / KEEPING THIS CURRENT</p>
            <Chapter number="09" title="Keeping this guide current"><p className="cookie-chapter-deck">The explanation should reflect the features people can use today.</p></Chapter>
            <p>TeachMatchs may revise this guide when browser storage changes, when a feature is added or removed, or when a clearer explanation is needed. The review date at the beginning of the guide indicates when this copy was last checked. If the available choices or the purposes of optional storage change, the relevant sections and controls should be updated together.</p>
            <p>This page describes the current TeachMatchs consent and theme preferences and the optional browser storage used for search trends. It does not replace a full privacy notice for every category of personal information processed by the service. Supabase Auth manages the sign-in session through the TeachMatchs integration; the cookie settings endpoint manages the consent and theme cookies described here. Browser behavior and authentication session details can vary by browser and service configuration.</p>
            <p>If you have a question about a cookie, a browser setting, or the information described in this guide, contact TeachMatchs support. For broader privacy questions, visit the <Link href="/privacy-center">Privacy Center</Link>.</p>
            <div className="cookie-policy-contact-card"><div><span>QUESTIONS / SUPPORT</span><h3>We’re here to help.</h3><p>Ask us about a preference, a browser control, or how this guide describes a specific TeachMatchs feature.</p></div><Link href="/help/contact">Contact TeachMatchs support <span aria-hidden="true">→</span></Link></div>
          </section>

          <p className="cookie-policy-last-updated">TeachMatchs Cookie Policy <span>·</span> Last reviewed 8 December 2026 <span>·</span> Approximately 10 minutes to read</p>
        </article>
      </div>

      <footer className="cookie-reference-footer" aria-label="Cookie policy footer">
        <div className="cookie-reference-footer-grid">
          <section>
            <p className="cookie-reference-label">PRIVACY / STATUS</p>
            <h2>Your settings stay yours.</h2>
            <p>Essential storage supports account access. Optional features remain off until you choose to allow them.</p>
          </section>
          <section>
            <p className="cookie-reference-label">YOUR CHOICES</p>
            <p>Review the choice saved for this browser or change it whenever you need.</p>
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
        <div className="cookie-reference-footer-bottom"><span>TeachMatchs · Cookie policy · Reviewed 8 December 2026</span><span>Keep your choices close.</span></div>
      </footer>
    </main>
  );
}
