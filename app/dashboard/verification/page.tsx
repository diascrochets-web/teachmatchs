import Link from "next/link";
import { redirect } from "next/navigation";
import { BrandWordmark } from "@/components/brand-wordmark";
import { SchoolVerificationUpload } from "@/components/school-verification-upload";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("School verification", "Submit and manage documents for your school’s TeachMatchs verification.", "/dashboard/verification", { noIndex: true });

const documentLabels: Record<string, string> = {
  cac: "CAC or business registration",
  ministry: "Ministry or education approval",
  identity: "School identity document",
  other: "Other supporting document",
};

export default async function SchoolVerificationPage() {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login?next=%2Fdashboard%2Fverification");

  const [{ data: profile }, { data: school }, { data: documents }] = await Promise.all([
    supabase.from("profiles").select("role").eq("id", userId).maybeSingle(),
    supabase.from("school_profiles").select("school_name, verification_status, verification_notes").eq("id", userId).maybeSingle(),
    supabase.from("school_verification_documents").select("id, document_type, original_filename, created_at").eq("school_id", userId).order("created_at", { ascending: false }),
  ]);
  if (profile?.role !== "school" || !school) redirect("/dashboard");

  const status = school.verification_status;
  const statusLabel = status === "approved" ? "Approved" : status === "rejected" ? "Changes needed" : documents?.length ? "In review" : "Documents needed";

  return <main className="dashboard-shell feature-page">
    <header className="dashboard-header"><Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav className="dashboard-nav"><Link href="/dashboard">Dashboard</Link><Link href="/dashboard/jobs">Your jobs</Link></nav></header>
    <section className="feature-heading"><p className="eyebrow">School account</p><h1>Verify your school.</h1><p>We review school documents to help teachers find genuine opportunities.</p></section>
    <section className="feature-card verification-status-card"><div><p className="eyebrow">{school.school_name}</p><h2>{statusLabel}</h2></div><span className={`job-status status-${status}`}>{statusLabel}</span>
      {status === "approved" ? <p>Your school is verified and can publish teaching roles.</p> : <><p>Upload a registration, education approval, or other school identity document. A reviewer will check the details before job posts can go live.</p>{school.verification_notes && <aside className="verification-review-note"><strong>Reviewer note</strong><p>{school.verification_notes}</p></aside>}</>}
    </section>
    {documents?.length ? <section className="feature-card"><h2>Documents submitted</h2><ul className="verification-document-list">{documents.map((document) => <li key={document.id}><span><strong>{documentLabels[document.document_type] ?? "Supporting document"}</strong><small>{document.original_filename}</small></span><time dateTime={document.created_at}>{new Date(document.created_at).toLocaleDateString("en-NG")}</time></li>)}</ul></section> : null}
    {status !== "approved" && <section className="feature-card"><h2>Submit a document</h2><p>Upload a clear copy with the school name visible. Don’t upload personal documents that are unrelated to school verification.</p><SchoolVerificationUpload /></section>}
    {status !== "approved" && <p className="feature-muted verification-draft-note">You can prepare job posts as drafts while your school is under review. <Link href="/dashboard/jobs/new">Create a draft role →</Link></p>}
  </main>;
}
