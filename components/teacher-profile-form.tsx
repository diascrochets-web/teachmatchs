"use client";

import { useActionState } from "react";
import { updateTeacherProfile, type TeacherProfileState } from "@/app/dashboard/profile/actions";
import { NigeriaLocationFields } from "@/components/nigeria-location-fields";

const initialState: TeacherProfileState = {};

type Props = {
  profile: { full_name: string; email: string; phone: string | null };
  teacher: {
    state: string;
    lga: string | null;
    city: string;
    qualification: string | null;
    years_experience: number;
    subjects: string[];
  };
};

export function TeacherProfileForm({ profile, teacher }: Props) {
  const [state, formAction, pending] = useActionState(updateTeacherProfile, initialState);

  return <form action={formAction} className="teacher-profile-form">
    <div className="form-field"><label htmlFor="teacher-full-name">Full name</label><input id="teacher-full-name" name="full_name" autoComplete="name" required minLength={2} maxLength={100} defaultValue={profile.full_name} /></div>
    <div className="form-field"><label htmlFor="teacher-email">Email address</label><input id="teacher-email" type="email" value={profile.email} readOnly /><small>Email changes require a verified address and are managed separately.</small></div>
    <div className="form-field"><label htmlFor="teacher-phone">Phone number <span>(optional)</span></label><input id="teacher-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} defaultValue={profile.phone ?? ""} placeholder="080 0000 0000" /></div>
    <NigeriaLocationFields initialState={teacher.state} initialLga={teacher.lga ?? ""} initialCity={teacher.city} />
    <div className="form-field"><label htmlFor="teacher-qualification">Highest qualification</label><input id="teacher-qualification" name="qualification" maxLength={160} defaultValue={teacher.qualification ?? ""} placeholder="e.g. B.Ed Mathematics" /></div>
    <div className="form-field"><label htmlFor="teacher-experience">Years of teaching experience</label><input id="teacher-experience" name="years_experience" type="number" min={0} max={60} step={1} required defaultValue={teacher.years_experience} /></div>
    <div className="form-field"><label htmlFor="teacher-subjects">Subjects or class levels <span>(separate with commas)</span></label><input id="teacher-subjects" name="subjects" maxLength={1200} defaultValue={teacher.subjects?.join(", ") ?? ""} placeholder="Mathematics, JSS, Primary" /></div>
    {state.error && <p className="form-message form-error" role="alert">{state.error}</p>}
    {state.success && <p className="form-message form-success" role="status">{state.success}</p>}
    <button className="button button-primary" type="submit" disabled={pending}>{pending ? "Saving…" : "Save profile"}</button>
  </form>;
}
