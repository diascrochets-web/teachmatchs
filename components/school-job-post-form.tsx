"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { createJob } from "@/app/jobs/actions";
import { NigeriaLocationFields } from "@/components/nigeria-location-fields";

type Preview = Record<string, string>;

function formatSalary(minimum?: string, maximum?: string) {
  if (!minimum && !maximum) return "Salary not listed";
  const money = (amount: string) => `₦${Number(amount).toLocaleString("en-NG")}`;
  if (minimum && maximum) return `${money(minimum)} – ${money(maximum)} / month`;
  return `${minimum ? `From ${money(minimum)}` : `Up to ${money(maximum!)}`} / month`;
}

const PENDING_JOB_DRAFT_KEY = "teachmatchs:pending-school-job";

export function SchoolJobPostForm({ schoolName, isApproved, errorMessage, publicAccess = false }: { schoolName: string; isApproved: boolean; errorMessage?: string; publicAccess?: boolean }) {
  const [preview, setPreview] = useState<Preview>({});
  const formRef = useRef<HTMLFormElement>(null);
  const updatePreview = (event: ChangeEvent<HTMLFormElement>) => {
    const target = event.target;
    if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) {
      if (target.name) setPreview((current) => ({ ...current, [target.name]: target.value }));
    }
  };

  useEffect(() => {
    if (publicAccess || !formRef.current) return;
    let saved: Preview;
    try {
      const rawDraft = window.sessionStorage.getItem(PENDING_JOB_DRAFT_KEY);
      if (!rawDraft) return;
      saved = JSON.parse(rawDraft) as Preview;
      window.sessionStorage.removeItem(PENDING_JOB_DRAFT_KEY);
    } catch {
      window.sessionStorage.removeItem(PENDING_JOB_DRAFT_KEY);
      return;
    }

    const form = formRef.current;
    const stateField = form.elements.namedItem("state");
    if (stateField instanceof HTMLSelectElement && saved.state) {
      stateField.value = saved.state;
      stateField.dispatchEvent(new Event("change", { bubbles: true }));
    }

    window.setTimeout(() => {
      if (!formRef.current) return;
      for (const [name, value] of Object.entries(saved)) {
        if (name === "city") {
          const cityField = formRef.current.querySelector<HTMLInputElement>("#city");
          if (cityField) {
            cityField.value = value;
            cityField.dispatchEvent(new Event("input", { bubbles: true }));
          }
          continue;
        }
        const field = formRef.current.elements.namedItem(name);
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
          field.value = value;
          field.dispatchEvent(new Event("input", { bubbles: true }));
          field.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
      setPreview(saved);
    }, 80);
  }, [publicAccess]);

  function continueToSchoolSignIn(event: FormEvent<HTMLFormElement>) {
    if (!publicAccess) return;
    event.preventDefault();
    savePendingDraft();
    window.location.assign("/login?type=school&next=%2Fdashboard%2Fjobs%2Fnew");
  }

  function savePendingDraft() {
    if (!formRef.current) return;
    const draft = Object.fromEntries(new FormData(formRef.current).entries());
    window.sessionStorage.setItem(PENDING_JOB_DRAFT_KEY, JSON.stringify(draft));
  }

  const location = [preview.city, preview.lga, preview.state].filter(Boolean).join(", ") || "Your school location";
  const level = preview.school_level === "both" ? "Primary & secondary" : preview.school_level ? `${preview.school_level[0].toUpperCase()}${preview.school_level.slice(1)}` : "School level";
  const type = preview.employment_type ? preview.employment_type.replace("-", " ").replace(/^\w/, (letter) => letter.toUpperCase()) : "Employment type";

  return (
    <div className="school-post-workspace">
      <form ref={formRef} action={createJob} className="school-post-form" onChange={updatePreview} onSubmit={continueToSchoolSignIn}>
        {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}

        <section className="school-form-section" aria-labelledby="school-role-title">
          <div className="school-form-section-heading"><span>01</span><div><h2 id="school-role-title">The role</h2><p>Start with the name teachers will search for.</p></div></div>
          <div className="school-form-fields">
            <div className="form-field school-form-field-wide"><label htmlFor="title">Job title</label><input id="title" name="title" minLength={4} maxLength={120} placeholder="e.g. Primary 4 Class Teacher" required /><small>Use the subject and level where helpful. Avoid internal abbreviations.</small></div>
            <div className="school-form-row">
              <div className="form-field"><label htmlFor="subject">Subject or area</label><input id="subject" name="subject" maxLength={80} placeholder="e.g. Mathematics" required /></div>
              <div className="form-field"><label htmlFor="school_level">School level</label><select id="school_level" name="school_level" defaultValue="" required><option value="" disabled>Choose a level</option><option value="primary">Primary</option><option value="secondary">Secondary</option><option value="both">Primary and secondary</option></select></div>
            </div>
          </div>
        </section>

        <section className="school-form-section" aria-labelledby="school-location-title">
          <div className="school-form-section-heading"><span>02</span><div><h2 id="school-location-title">Where and when</h2><p>Help teachers understand the location and work arrangement.</p></div></div>
          <div className="school-form-fields">
            <NigeriaLocationFields />
            <div className="school-form-row">
              <div className="form-field"><label htmlFor="employment_type">Employment type</label><select id="employment_type" name="employment_type" defaultValue="full-time"><option value="full-time">Full-time</option><option value="part-time">Part-time</option><option value="contract">Contract</option></select></div>
              <div className="form-field"><label htmlFor="application_deadline">Application deadline <span>(optional)</span></label><input id="application_deadline" name="application_deadline" type="date" /></div>
            </div>
          </div>
        </section>

        <section className="school-form-section" aria-labelledby="school-pay-title">
          <div className="school-form-section-heading"><span>03</span><div><h2 id="school-pay-title">Pay and expectations</h2><p>Sharing a monthly range helps applicants decide whether the role fits.</p></div></div>
          <fieldset className="school-salary-fields"><legend>Monthly salary in naira <span>(optional)</span></legend><div className="school-form-row"><div className="form-field"><label htmlFor="salary_min">Minimum</label><input id="salary_min" name="salary_min" type="number" min="0" step="1000" placeholder="150000" inputMode="numeric" /></div><div className="form-field"><label htmlFor="salary_max">Maximum</label><input id="salary_max" name="salary_max" type="number" min="0" step="1000" placeholder="220000" inputMode="numeric" /></div></div><p className="school-form-hint">Enter the monthly range in naira. Leave both fields blank if the school discusses pay during the interview.</p></fieldset>
        </section>

        <section className="school-form-section" aria-labelledby="school-description-title">
          <div className="school-form-section-heading"><span>04</span><div><h2 id="school-description-title">Describe the opportunity</h2><p>Give a clear picture of the work, the team, and what a good applicant brings.</p></div></div>
          <div className="school-form-fields">
            <div className="form-field"><label htmlFor="description">About the role</label><textarea id="description" name="description" minLength={30} maxLength={5000} rows={7} placeholder="What will the teacher do day to day? Include the classes, timetable, school environment, and anything that makes this role special." required /><small>At least 30 characters. Keep it specific and welcoming.</small></div>
            <div className="form-field"><label htmlFor="requirements">What you’re looking for <span>(optional)</span></label><textarea id="requirements" name="requirements" maxLength={3000} rows={5} placeholder="Qualifications, experience, teaching registration, or approach you value. Separate essential requirements from nice-to-haves." /></div>
          </div>
        </section>

        <div className="school-form-submit-area">
          <p>{publicAccess ? <>You can prepare the post first. We’ll ask you to sign in with a school account before saving. Please do not include pupils’ personal information.</> : <>By posting, you confirm this role is open at <strong>{schoolName}</strong>. Please do not include pupils’ personal information.</>}</p>
          <button className="school-form-submit" type="submit">{publicAccess ? "Continue to school sign in" : isApproved ? "Post teaching job" : "Save as draft"}<span aria-hidden="true">→</span></button>
          {publicAccess && <button className="school-public-register" type="button" onClick={() => { savePendingDraft(); window.location.assign("/register?type=school"); }}>Create a school account</button>}
          <p className="school-form-submit-note">{publicAccess ? "Your draft details will be saved in this browser while you sign in or create a school account." : isApproved ? "Your post will be available to teachers once it is submitted." : "Your school is still being verified, so this post will be saved as a draft."}</p>
        </div>
      </form>

      <aside className="school-post-preview-column" aria-label="Job post preview and writing tips">
        <section className="school-live-preview" aria-live="polite">
          <div className="school-preview-topline"><span>TEACHER VIEW</span><span className="school-preview-live"><i /> Live preview</span></div>
          <article className="school-preview-card">
            <p className="school-preview-school">{schoolName}</p>
            <h2>{preview.title || "Your job title will appear here"}</h2>
            <p className="school-preview-place">{location}</p>
            <div className="school-preview-tags"><span>{preview.subject || "Subject"}</span><span>{level}</span><span>{type}</span></div>
            <p className="school-preview-salary">{formatSalary(preview.salary_min, preview.salary_max)}</p>
            <p className="school-preview-copy">{preview.description || "A clear description helps teachers understand the classes, responsibilities, and school environment."}</p>
            <span className="school-preview-apply">Apply for this role <span aria-hidden="true">→</span></span>
          </article>
          <p className="school-preview-caption">This preview updates as you fill in the form. Empty details use examples to show where they will appear.</p>
        </section>

        <section className="school-post-checklist">
          <p className="school-side-eyebrow">BEFORE YOU POST</p><h2>Make the details count.</h2>
          <ul><li><span>✓</span><span>Use a clear title and level</span></li><li><span>✓</span><span>Include the correct school location</span></li><li><span>✓</span><span>Describe the day-to-day work</span></li><li><span>✓</span><span>Check salary and closing date</span></li></ul>
          <Link href="/help/employers">See employer help <span aria-hidden="true">→</span></Link>
        </section>
      </aside>
    </div>
  );
}
