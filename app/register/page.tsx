"use client";

import Link from "next/link";
import Image from "next/image";
import { AuthPageHeader } from "@/components/auth-page-chrome";
import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { registerAccount, type RegistrationState } from "@/app/register/actions";
import { NigeriaLocationFields } from "@/components/nigeria-location-fields";
import { GoogleAuthButton } from "@/components/google-auth-button";
import { createClient } from "@/lib/supabase/client";

const initialState: RegistrationState = {};
const steps = ["Account and method", "Your details", "Your location", "Your profile"];

export default function RegisterPage() {
  const [accountType, setAccountType] = useState("teacher");
  const [currentStep, setCurrentStep] = useState(1);
  const [googleSignup, setGoogleSignup] = useState(false);
  const [googleName, setGoogleName] = useState("");
  const [googleEmail, setGoogleEmail] = useState("");
  const [showWelcome, setShowWelcome] = useState(true);
  const [state, formAction, pending] = useActionState(registerAccount, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const welcomeTimer = window.setTimeout(() => setShowWelcome(false), 3000);
    const requestedType = new URLSearchParams(window.location.search).get("type");
    if (requestedType === "school" || requestedType === "teacher") setAccountType(requestedType);
    const isGoogleSignup = new URLSearchParams(window.location.search).get("oauth") === "google";
    if (isGoogleSignup) {
      setGoogleSignup(true);
      if (requestedType === "school" || requestedType === "teacher") setCurrentStep(2);
      void createClient().auth.getUser().then(({ data: { user } }) => {
        if (user) {
          setGoogleName(user.user_metadata?.full_name ?? user.user_metadata?.name ?? "");
          setGoogleEmail(user.email ?? "");
        }
      });
    }
    return () => window.clearTimeout(welcomeTimer);
  }, []);

  function validateCurrentStep() {
    const stepElement = formRef.current?.querySelector<HTMLElement>(`[data-register-step="${currentStep}"]`);
    if (!stepElement) return true;
    const controls = Array.from(stepElement.querySelectorAll("input, select, textarea"));
    for (const element of controls) {
      const control = element as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (control.disabled || (control instanceof HTMLInputElement && control.type === "hidden")) continue;
      if (!control.checkValidity()) {
        control.reportValidity();
        return false;
      }
    }
    return true;
  }

  function continueStep() {
    if (!validateCurrentStep()) return;
    setCurrentStep((step) => Math.min(steps.length, step + 1));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!validateCurrentStep()) event.preventDefault();
  }

  return (
    <main className="auth-shell auth-register-shell">
      {showWelcome && <section className="auth-welcome-splash" role="status" aria-label="TeachMatchs sign-up is loading">
        <div className="auth-welcome-art-frame">
          <Image className="auth-welcome-art-image" src="/teachmatchs-welcome-art.png" alt="" width={780} height={1688} priority />
        </div>
      </section>}
      <section className="auth-panel register-panel" aria-hidden={showWelcome} inert={showWelcome}>
        <AuthPageHeader />
        <p className="eyebrow">Join Nigeria&apos;s teaching community</p>
        <h1 className="auth-title register-title">Sign up for TeachMatchs</h1>
        <p className="auth-intro">Choose how you&apos;ll use TeachMatchs and create your account.</p>

        {currentStep > 1 && <div className="register-progress" aria-label={`Step ${currentStep} of ${steps.length}: ${steps[currentStep - 1]}`}>
          <div className="register-progress-top"><span>STEP {currentStep} OF {steps.length}</span><span>{steps[currentStep - 1]}</span></div>
          <div className="register-progress-track" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={currentStep}>
            {steps.map((step, index) => <span key={step} className={index < currentStep ? "is-complete" : ""} />)}
          </div>
        </div>}

        <form ref={formRef} action={formAction} onSubmit={handleSubmit} className="auth-form register-form" noValidate>
          <input type="hidden" name="account_type" value={accountType} />

          <section className="register-step" data-register-step="1" hidden={currentStep !== 1} aria-labelledby="register-step-one-title">
            <div className="register-step-heading"><h2 id="register-step-one-title">I&apos;m joining as a</h2></div>
            <div className="account-choice" role="group" aria-label="Choose account type">
              <button className={accountType === "teacher" ? "choice-card is-selected" : "choice-card"} type="button" onClick={() => setAccountType("teacher")} aria-pressed={accountType === "teacher"}>
                <span className="choice-icon teacher-choice">T</span><span><b>I&apos;m a teacher</b><small>Find teaching jobs</small></span><span className="choice-radio" aria-hidden="true" />
              </button>
              <button className={accountType === "school" ? "choice-card is-selected" : "choice-card"} type="button" onClick={() => setAccountType("school")} aria-pressed={accountType === "school"}>
                <span className="choice-icon school-choice">S</span><span><b>I&apos;m a school</b><small>Find great teachers</small></span><span className="choice-radio" aria-hidden="true" />
              </button>
            </div>
            <GoogleAuthButton className="signup-method-button" next={`/register?oauth=google&type=${accountType}`} label="Continue with Google" />
            <div className="auth-divider"><span>or</span></div>
            <button className="signup-email-button" type="button" onClick={() => setCurrentStep(2)}><span className="signup-email-icon" aria-hidden="true">✉</span><span>Continue with Email</span></button>
          </section>

          <section className="register-step" data-register-step="2" hidden={currentStep !== 2} aria-labelledby="register-step-two-title">
            <div className="register-step-heading"><h2 id="register-step-two-title">Let&apos;s set up your account.</h2><p>Use an email address you can access.</p></div>
            <div className="form-field"><label htmlFor="full_name">{accountType === "school" ? "Your name" : "Full name"}</label><input key={`name-${googleName}`} id="full_name" name="full_name" autoComplete="name" required defaultValue={googleName} placeholder="Your name" /></div>
            <div className="form-field"><label htmlFor="email">Email address</label><input key={`email-${googleEmail}`} id="email" type="email" name="email" autoComplete="email" required defaultValue={googleEmail} placeholder="you@example.com" /></div>
            <div className="form-field"><label htmlFor="phone">Phone number <span>(optional)</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="080 0000 0000" /></div>
            {!googleSignup && <div className="form-field"><label htmlFor="password">Create password</label><input id="password" type="password" name="password" autoComplete="new-password" minLength={10} required placeholder="At least 10 characters" /></div>}
          </section>

          <section className="register-step" data-register-step="3" hidden={currentStep !== 3} aria-labelledby="register-step-three-title">
            <div className="register-step-heading"><h2 id="register-step-three-title">Where are you based?</h2><p>Choose your state and LGA, then add your town.</p></div>
            <NigeriaLocationFields />
          </section>

          <section className="register-step" data-register-step="4" hidden={currentStep !== 4} aria-labelledby="register-step-four-title">
            <div className="register-step-heading"><h2 id="register-step-four-title">A few details to get started.</h2><p>{accountType === "school" ? "Tell teachers a little about your school." : "Help schools understand the work you do."}</p></div>
            {accountType === "school" ? (
              <>
                <div className="form-field"><label htmlFor="school_name">School name</label><input id="school_name" name="school_name" autoComplete="organization" required placeholder="Your school's name" /></div>
                <div className="form-field"><label htmlFor="school_type">School type</label><select id="school_type" name="school_type" required defaultValue=""><option value="" disabled>Select type</option><option value="primary">Primary</option><option value="secondary">Secondary</option><option value="both">Primary and secondary</option><option value="other">Other</option></select></div>
                <p className="verification-note"><span>✓</span> Schools are reviewed before posting jobs. We&apos;ll ask for your school documents after registration.</p>
              </>
            ) : (
              <>
                <div className="form-field"><label htmlFor="years_experience">Teaching experience</label><select id="years_experience" name="years_experience" defaultValue="0"><option value="0">New teacher</option><option value="1">1 year</option><option value="2">2 years</option><option value="3">3 years</option><option value="5">4–6 years</option><option value="7">7+ years</option></select></div>
                <div className="form-field"><label htmlFor="subjects">Subjects or class levels <span>(separate with commas)</span></label><input id="subjects" name="subjects" placeholder="Mathematics, JSS, Primary" /></div>
                <div className="form-field"><label htmlFor="qualification">Highest qualification <span>(optional)</span></label><input id="qualification" name="qualification" placeholder="e.g. B.Ed Mathematics" /></div>
              </>
            )}
          </section>

          {state.error && <p className="form-message form-error" role="alert">{state.error}</p>}
          {state.success && <p className="form-message form-success" role="status">{state.success}</p>}
          {currentStep > 1 && <div className="register-navigation">
            {currentStep > 1 ? <button className="register-back" type="button" onClick={() => setCurrentStep((step) => Math.max(1, step - 1))}>← Back</button> : <span />}
            {currentStep < steps.length ? (
              <button className="button button-primary auth-submit register-next" type="button" onClick={continueStep}>Continue <span aria-hidden="true">→</span></button>
            ) : (
              <button className="button button-primary auth-submit register-next" type="submit" disabled={pending}>{pending ? "Creating your account…" : "Create account"}<span aria-hidden="true">→</span></button>
            )}
          </div>}
          <p className="form-terms">By continuing, you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy-center">Privacy Policy</a>.</p>
        </form>

        <p className="auth-switch">Already have an account? <Link href="/login">Log in</Link></p>
      </section>
      <aside className="auth-aside">
        <span className="aside-kicker">TeachMatchs · Nigeria</span>
        <div className="aside-copy"><span className="aside-spark">✳</span><p>Every great classroom starts with the right people.</p><span className="aside-caption">A place for teachers and schools to meet.</span></div>
        <span className="aside-footer">Your next chapter starts here ↗</span>
      </aside>
    </main>
  );
}
