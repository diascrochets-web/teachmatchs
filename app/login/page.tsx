"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { AuthPageFooter, AuthPageHeader } from "@/components/auth-page-chrome";
import { GoogleAuthButton } from "@/components/google-auth-button";
import { createClient } from "@/lib/supabase/client";

type LoginStep = "choose" | "email" | "code";

const LOGIN_QUOTES = [
  "Great teachers build brighter futures.",
  "Find your next classroom in Nigeria.",
  "Teach where your talents make a difference.",
];
const SCHOOL_LOGIN_QUOTES = [
  "Great schools make room for great teachers.",
  "Build the team that shapes brighter futures.",
  "Meet the teacher your school needs.",
];
const LOGIN_BACKGROUNDS = [
  "/login-backgrounds/pink.webp",
  "/login-backgrounds/blue.webp",
  "/login-backgrounds/green.webp",
  "/login-backgrounds/periwinkle.webp",
];

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<LoginStep>("choose");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [resendIn, setResendIn] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [backgroundIndex, setBackgroundIndex] = useState(0);
  const [registrationMode, setRegistrationMode] = useState(false);
  const [schoolMode, setSchoolMode] = useState(false);
  const activeQuotes = schoolMode ? SCHOOL_LOGIN_QUOTES : LOGIN_QUOTES;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setRegistrationMode(params.get("intent") === "register");
    setSchoolMode(params.get("type") === "school");
  }, []);

  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = window.setTimeout(() => setResendIn((seconds) => Math.max(0, seconds - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [resendIn]);

  useEffect(() => {
    if (step !== "choose") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setQuoteIndex((index) => (index + 1) % LOGIN_QUOTES.length);
    }, 4300);
    return () => window.clearInterval(timer);
  }, [step]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setBackgroundIndex((index) => (index + 1) % LOGIN_BACKGROUNDS.length);
    }, 4300);
    return () => window.clearInterval(timer);
  }, []);

  async function sendCode() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOtp({
        email: email.trim().toLowerCase(),
        options: { shouldCreateUser: registrationMode },
      });
      if (authError) throw authError;
      setStep("code");
      setResendIn(60);
      setNotice("We sent a sign-in code to your email. Enter it below to continue.");
    } catch {
      setError("We couldn’t send a sign-in code. Check the address or use the sign-in method you chose when you joined.");
    } finally {
      setBusy(false);
    }
  }

  async function requestCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await sendCode();
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(),
        token: code.trim(),
        type: "email",
      });
      if (authError) throw authError;
      if (registrationMode) {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("We couldn’t confirm your account. Please try again.");
        const { data: profile, error: profileError } = await supabase.from("profiles").select("id").eq("id", user.id).maybeSingle();
        if (profileError) throw profileError;
        router.replace(profile ? "/dashboard" : "/register?oauth=email&type=teacher");
      } else if (schoolMode) {
        const { data: { user } } = await supabase.auth.getUser();
        const { data: profile } = user
          ? await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle()
          : { data: null };
        if (profile?.role !== "school") {
          await supabase.auth.signOut();
          throw new Error("This email is not linked to a school account. Create a school account or use teacher sign-in.");
        }
        const requestedNext = new URLSearchParams(window.location.search).get("next");
        router.replace(requestedNext === "/dashboard/jobs/new" ? requestedNext : "/dashboard");
      } else {
        router.replace("/dashboard");
      }
      router.refresh();
    } catch (verificationError) {
      const message = verificationError instanceof Error ? verificationError.message : "";
      setError(message.startsWith("This email is not linked to a school account")
        ? message
        : "That code didn’t work. Check it and try again, or request a new one.");
    } finally {
      setBusy(false);
    }
  }

  function changeEmail() {
    setStep("email");
    setCode("");
    setError("");
    setNotice("");
  }

  return (
    <main className="auth-shell auth-login-shell">
      <div className="auth-login-backgrounds" aria-hidden="true">
        {LOGIN_BACKGROUNDS.map((background, index) => (
          <div
            key={background}
            className={`auth-login-background ${index === backgroundIndex ? "is-active" : ""}`}
            style={{ backgroundImage: `url("${background}")` }}
          />
        ))}
      </div>
      <section className="auth-panel auth-login-panel">
        <AuthPageHeader />
        <div className="auth-login-content">
          {step === "choose" ? (
            <>
              {schoolMode && <div className="school-auth-heading"><p className="eyebrow">SCHOOL ACCOUNT</p><h1>Sign in to hire.</h1><p>Manage your school profile, post teaching roles, and meet applicants.</p></div>}
              <div className="auth-login-quote" aria-live="polite">
                <p key={quoteIndex}>“{activeQuotes[quoteIndex]}”</p>
                <div className="auth-login-quote-dots" aria-hidden="true">
                  {activeQuotes.map((quote, index) => <span key={quote} className={index === quoteIndex ? "is-active" : ""} />)}
                </div>
              </div>
              <GoogleAuthButton next={schoolMode ? "/register?oauth=google&type=school" : "/register?oauth=google&type=teacher"} />
              <button className="auth-email-button" type="button" onClick={() => { setStep("email"); setError(""); }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m4.5 7 7.5 6 7.5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Continue with email
              </button>
              <p className="auth-login-legal">
                By clicking any of the “Continue” options below, you understand and agree to TeachMatchs’ <Link href="/terms">Terms of Use</Link>. You also acknowledge our <Link href="/cookies">Cookie Policy</Link> and <Link href="/privacy-center">Privacy Policy</Link>. You may receive marketing messages from TeachMatchs and can opt out at any time using the unsubscribe link in our messages or as described in our terms.
              </p>
              {schoolMode ? <p className="auth-switch">New to TeachMatchs as a school? <Link href="/register?type=school">Create a school account</Link></p> : <p className="auth-switch">Hiring for a school? <Link href="/login?type=school">School sign in</Link></p>}
            </>
          ) : step === "email" ? (
            <>
              <button className="auth-back-to-methods" type="button" onClick={() => { setStep("choose"); setError(""); }}>
                <span aria-hidden="true">←</span> Back
              </button>
              <form onSubmit={requestCode} className="auth-form">
                <div className="form-field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" type="email" name="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
                </div>
                {error && <p className="form-message form-error" role="alert">{error}</p>}
                <button className="button button-primary auth-submit" type="submit" disabled={busy}>
                  {busy ? "Please wait…" : "Continue"}<span aria-hidden="true">→</span>
                </button>
              </form>
              {schoolMode && <p className="auth-switch">New to TeachMatchs as a school? <Link href="/register?type=school">Create a school account</Link></p>}
            </>
          ) : (
            <>
              <h1 className="auth-title">Check your email</h1>
              <p className="auth-intro">Enter the 6-digit code we sent to <strong>{email}</strong>.</p>
              {notice && <p className="login-code-notice" role="status">{notice}</p>}
              <form onSubmit={verifyCode} className="auth-form">
                <div className="form-field">
                  <label htmlFor="email-code">Sign-in code</label>
                  <input id="email-code" name="token" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Enter 6-digit code" aria-describedby="email-code-hint" />
                  <small id="email-code-hint" className="login-code-hint">Check your spam folder if it isn’t in your inbox.</small>
                </div>
                {error && <p className="form-message form-error" role="alert">{error}</p>}
                <button className="button button-primary auth-submit" type="submit" disabled={busy || code.length !== 6}>
                  {busy ? "Signing in…" : "Continue"}<span aria-hidden="true">→</span>
                </button>
              </form>
              <div className="auth-login-options">
                <button type="button" onClick={changeEmail}>Use a different email</button>
                <button type="button" disabled={busy || resendIn > 0} onClick={() => void sendCode()}>
                  {resendIn > 0 ? `Resend code in ${resendIn}s` : "Resend code"}
                </button>
              </div>
              {schoolMode && <p className="auth-switch">New to TeachMatchs as a school? <Link href="/register?type=school">Create a school account</Link></p>}
            </>
          )}
        </div>
        <AuthPageFooter />
      </section>
    </main>
  );
}
