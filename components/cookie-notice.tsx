"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Consent = "all" | "essential" | null;

export function CookieNotice() {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<Consent>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void fetch("/api/cookie-settings", { cache: "no-store" })
      .then((response) => response.json())
      .then((settings: { consent?: Consent; theme?: "light" | "dark" | null }) => {
        if (!active) return;
        setConsent(settings.consent ?? null);
        if (settings.theme === "light" || settings.theme === "dark") document.documentElement.dataset.theme = settings.theme;
        setReady(true);
      })
      .catch(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    function handleConsent(event: Event) {
      const value = (event as CustomEvent<Consent>).detail;
      if (value === "all" || value === "essential") setConsent(value);
    }
    window.addEventListener("teachmatch:cookie-consent", handleConsent);
    return () => window.removeEventListener("teachmatch:cookie-consent", handleConsent);
  }, []);

  async function chooseConsent(value: Exclude<Consent, null>) {
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/cookie-settings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ consent: value }),
      });
      if (!response.ok) throw new Error("Couldn’t save your choice.");
      setConsent(value);
      if (value === "essential") delete document.documentElement.dataset.theme;
      window.dispatchEvent(new CustomEvent("teachmatch:cookie-consent", { detail: value }));
    } catch {
      setError("We couldn’t save your cookie choice. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (!ready || consent) return null;

  return (
    <aside className="cookie-notice" aria-label="Cookie choices" aria-live="polite">
      <div className="cookie-notice-icon" aria-hidden="true">⌑</div>
      <div className="cookie-notice-copy">
        <strong>Your choices matter</strong>
        <p>Essential cookies keep TeachMatchs working. Optional cookies remember your theme and help us understand popular searches.</p>
        {error && <p className="cookie-notice-error" role="alert">{error}</p>}
        <Link href="/cookies#manage">See cookie details and settings</Link>
      </div>
      <div className="cookie-notice-actions">
        <button className="cookie-choice-secondary" type="button" onClick={() => void chooseConsent("essential")} disabled={saving}>
          Essential only
        </button>
        <button className="cookie-choice-primary" type="button" onClick={() => void chooseConsent("all")} disabled={saving}>
          {saving ? "Saving…" : "Accept all"}
        </button>
      </div>
    </aside>
  );
}
