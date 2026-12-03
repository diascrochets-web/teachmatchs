"use client";

import { useEffect, useState } from "react";

type CookieSettings = { consent: "all" | "essential" | null; theme: "light" | "dark" | null };
const defaultSettings: CookieSettings = { consent: null, theme: null };

export function CookieSettingsPanel() {
  const [settings, setSettings] = useState(defaultSettings);
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function refreshSettings() {
    const response = await fetch("/api/cookie-settings", { cache: "no-store" });
    if (!response.ok) throw new Error("Couldn’t load cookie settings.");
    const next = await response.json() as CookieSettings;
    setSettings(next);
    if (next.theme) document.documentElement.dataset.theme = next.theme;
    return next;
  }

  useEffect(() => {
    void refreshSettings().catch(() => setMessage("Cookie settings are temporarily unavailable.")).finally(() => setReady(true));
  }, []);

  async function save(body: { consent?: "all" | "essential"; theme?: "light" | "dark" }) {
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/cookie-settings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error("Couldn’t save that choice. Please try again.");
      const next = await refreshSettings();
      if (body.theme) document.documentElement.dataset.theme = body.theme;
      if (body.consent === "essential") delete document.documentElement.dataset.theme;
      if (body.consent) window.dispatchEvent(new CustomEvent("teachmatch:cookie-consent", { detail: body.consent }));
      setMessage(body.theme ? `Your ${body.theme} theme is saved.` : body.consent === "all" ? "Optional cookies are enabled." : "Only essential cookies will be used.");
      return next;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Couldn’t save that choice.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="cookie-settings-panel" aria-labelledby="cookie-settings-title">
      <div className="cookie-settings-heading">
        <span className="cookie-settings-icon" aria-hidden="true">⚙</span>
        <div><p className="cookie-policy-eyebrow">Your controls</p><h2 id="cookie-settings-title">Cookie settings</h2></div>
        <span className="cookie-settings-status">{!ready ? "Loading" : settings.consent === "all" ? "Optional enabled" : settings.consent === "essential" ? "Essential only" : "Not set"}</span>
      </div>
      <div className="cookie-setting-row">
        <span className="cookie-setting-check" aria-hidden="true">✓</span>
        <div><strong>Essential</strong><p>Always on. Needed for account security and to remember your cookie choice.</p></div>
        <span className="cookie-always-on">Always on</span>
      </div>
      <div className="cookie-setting-row">
        <span className="cookie-setting-plus" aria-hidden="true">✳</span>
        <div><strong>Preferences and site activity</strong><p>Remembers light or dark theme and helps show popular searches, jobs, locations and schools.</p></div>
        <span className={`cookie-toggle ${settings.consent === "all" ? "is-on" : ""}`} aria-label={settings.consent === "all" ? "Optional cookies on" : "Optional cookies off"}><i /></span>
      </div>
      <div className="cookie-theme-control">
        <div><strong>Theme preference</strong><p>Choose how TeachMatchs looks on this browser.</p></div>
        <div className="cookie-theme-options" role="group" aria-label="Theme preference">
          <button type="button" className={settings.theme !== "dark" ? "is-selected" : ""} onClick={() => void save({ theme: "light" })} disabled={!ready || saving || settings.consent !== "all"}>Light</button>
          <button type="button" className={settings.theme === "dark" ? "is-selected" : ""} onClick={() => void save({ theme: "dark" })} disabled={!ready || saving || settings.consent !== "all"}>Dark</button>
        </div>
      </div>
      <div className="cookie-settings-actions">
        <button type="button" className="cookie-settings-secondary" onClick={() => void save({ consent: "essential" })} disabled={!ready || saving}>Use essential only</button>
        {settings.consent !== "all" && <button type="button" className="cookie-settings-primary" onClick={() => void save({ consent: "all" })} disabled={!ready || saving}>Allow optional cookies</button>}
      </div>
      {message && <p className="cookie-settings-message" role="status">{message}</p>}
    </section>
  );
}
