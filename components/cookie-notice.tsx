"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const preferenceKey = "teachmatchs-cookie-notice-dismissed";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(window.localStorage.getItem(preferenceKey) !== "yes");
  }, []);

  function dismiss() {
    window.localStorage.setItem(preferenceKey, "yes");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-notice" aria-label="Cookie and privacy notice">
      <div>
        <strong>Your privacy matters.</strong>
        <p>TeachMatchs uses essential browser storage to keep sign-in secure and remember this notice.</p>
        <Link href="/privacy-center">Read the Privacy Center</Link>
      </div>
      <button type="button" onClick={dismiss}>Got it</button>
    </aside>
  );
}
