"use client";

import Link from "next/link";
import { useActionState } from "react";
import { updatePassword, type PasswordUpdateState } from "@/app/reset-password/actions";
import { AuthPageFooter, AuthPageHeader } from "@/components/auth-page-chrome";

const initialState: PasswordUpdateState = {};

export default function ResetPasswordPage() {
  const [state, formAction, pending] = useActionState(updatePassword, initialState);

  return (
    <main className="auth-shell auth-login-shell">
      <section className="auth-panel auth-login-panel">
        <AuthPageHeader actionHref="/help" actionLabel="Help" />
        <p className="eyebrow">Account recovery</p>
        <h1 className="auth-title">Choose a new<br />password.</h1>
        <p className="auth-intro">Use at least 10 characters. This update is available after you open the reset link sent to your email.</p>
        <form action={formAction} className="auth-form">
          <div className="form-field"><label htmlFor="password">New password</label><input id="password" type="password" name="password" autoComplete="new-password" minLength={10} maxLength={128} required placeholder="At least 10 characters" /></div>
          <div className="form-field"><label htmlFor="password_confirmation">Confirm new password</label><input id="password_confirmation" type="password" name="password_confirmation" autoComplete="new-password" minLength={10} maxLength={128} required placeholder="Enter it again" /></div>
          {state.error && <p className="form-message form-error" role="alert">{state.error}</p>}
          {state.success && <p className="form-message form-success" role="status">{state.success} <Link href="/login">Log in</Link>.</p>}
          {!state.success && <button className="button button-primary auth-submit" type="submit" disabled={pending}>{pending ? "Updating password…" : "Update password"}<span aria-hidden="true">→</span></button>}
        </form>
        <p className="auth-switch">Need another link? <Link href="/forgot-password">Request a new reset email</Link></p>
        <AuthPageFooter />
      </section>
      <aside className="auth-aside"><span className="aside-kicker">TeachMatchs · Nigeria</span><div className="aside-copy"><span className="aside-spark">✳</span><p>Your account is yours.</p><span className="aside-caption">Choose a new password to continue.</span></div><span className="aside-footer">Find a place where your work makes a difference ↗</span></aside>
    </main>
  );
}
