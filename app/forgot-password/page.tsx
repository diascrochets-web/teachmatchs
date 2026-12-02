"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, type PasswordResetRequestState } from "@/app/forgot-password/actions";
import { AuthPageFooter, AuthPageHeader } from "@/components/auth-page-chrome";

const initialState: PasswordResetRequestState = {};

export default function ForgotPasswordPage() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, initialState);

  return (
    <main className="auth-shell auth-login-shell">
      <section className="auth-panel auth-login-panel">
        <AuthPageHeader actionHref="/login" actionLabel="Log in" />
        <p className="eyebrow">Account recovery</p>
        <h1 className="auth-title">Reset your<br />password.</h1>
        <p className="auth-intro">Enter the email address for your TeachMatchs account. We’ll send a reset link if an account matches. If a link expired or was already used, request another here.</p>
        <form action={formAction} className="auth-form">
          <div className="form-field"><label htmlFor="email">Email address</label><input id="email" type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></div>
          {state.error && <p className="form-message form-error" role="alert">{state.error}</p>}
          {state.success && <p className="form-message form-success" role="status">{state.success}</p>}
          <button className="button button-primary auth-submit" type="submit" disabled={pending}>{pending ? "Sending link…" : "Send reset link"}<span aria-hidden="true">→</span></button>
        </form>
        <p className="auth-switch">Remember your password? <Link href="/login">Log in</Link></p>
        <AuthPageFooter />
      </section>
      <aside className="auth-aside"><span className="aside-kicker">TeachMatchs · Nigeria</span><div className="aside-copy"><span className="aside-spark">✳</span><p>Your next chapter starts here.</p><span className="aside-caption">We’ll help you get back to your account.</span></div><span className="aside-footer">Find a place where your work makes a difference ↗</span></aside>
    </main>
  );
}
