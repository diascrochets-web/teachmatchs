import Link from "next/link";
import { redirect } from "next/navigation";
import { BrandWordmark } from "@/components/brand-wordmark";
import { ResumeUploadForm } from "@/components/resume-upload-form";
import { TeacherProfileForm } from "@/components/teacher-profile-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Teacher profile", "Build and update your teaching profile and CV details.", "/dashboard/profile", { noIndex: true });
import { createClient } from "@/lib/supabase/server";

export default async function TeacherProfilePage() {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login");
  const [{ data: profile }, { data: teacher }, { data: resume }] = await Promise.all([
    supabase.from("profiles").select("full_name, email, phone, role").eq("id", userId).maybeSingle(),
    supabase.from("teacher_profiles").select("state, lga, city, qualification, years_experience, subjects").eq("id", userId).maybeSingle(),
    supabase.from("teacher_resumes").select("original_filename, updated_at").eq("teacher_id", userId).maybeSingle(),
  ]);
  if (profile?.role !== "teacher" || !teacher) redirect("/dashboard");
  return <main className="dashboard-shell feature-page">
    <header className="dashboard-header"><Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav className="dashboard-nav"><Link href="/dashboard">Dashboard</Link><Link href="/dashboard/applications">Applications</Link></nav></header>
    <section className="feature-heading"><p className="eyebrow">Teacher account</p><h1>Your profile and CV</h1><p>Keep your teaching experience ready for schools when you apply.</p></section>
    <section className="feature-card"><h2>Profile</h2><p className="feature-muted">Update the details schools use to understand your teaching background. Your role and account permissions cannot be changed here.</p><TeacherProfileForm profile={{ full_name: profile.full_name, email: profile.email, phone: profile.phone }} teacher={teacher} /></section>
    <section className="feature-card"><h2>CV</h2><p>Attach a current CV to your applications. Schools can access it only after you apply to one of their jobs.</p><ResumeUploadForm currentFilename={resume?.original_filename} />{resume?.updated_at && <small className="feature-muted">Last updated {new Date(resume.updated_at).toLocaleDateString("en-NG")}</small>}</section>
  </main>;
}
