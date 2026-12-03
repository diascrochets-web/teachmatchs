import Link from "next/link";
import { redirect } from "next/navigation";
import { BrandWordmark } from "@/components/brand-wordmark";
import { updateSchoolVerification } from "@/app/dashboard/verification/actions";
import { createClient } from "@/lib/supabase/server";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Verification review", "Review and update a school verification request.", "/dashboard/verification/review", { noIndex: true });

const documentLabels: Record<string, string> = {
  cac: "CAC or business registration",
  ministry: "Ministry or education approval",
  identity: "School identity document",
  other: "Other supporting document",
};

export default async function SchoolVerificationReviewPage({ searchParams }: { searchParams: Promise<{ updated?: string; error?: string }> }) {
  const query = await searchParams;
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("is_admin").eq("id", userId).maybeSingle();
  if (!profile?.is_admin) redirect("/dashboard");

  const { data: schools, error } = await supabase.from("school_profiles")
    .select("id, school_name, school_type, state, lga, city, verification_status, verification_notes")
    .neq("verification_status", "approved")
    .order("created_at", { ascending: true });
  const schoolIds = (schools ?? []).map((school) => school.id);
  const { data: documents } = schoolIds.length
    ? await supabase.from("school_verification_documents").select("id, school_id, document_type, original_filename, object_path, created_at").in("school_id", schoolIds).order("created_at", { ascending: false })
    : { data: [] };

  const signedFiles = await Promise.all((documents ?? []).map(async (document) => {
    const { data } = await supabase.storage.from("school-verification").createSignedUrl(document.object_path, 300);
    return [document.id, data?.signedUrl ?? ""] as const;
  }));
  const signedUrlById = new Map(signedFiles);
  const documentsBySchool = new Map<string, typeof documents>();
  for (const document of documents ?? []) {
    const list = documentsBySchool.get(document.school_id) ?? [];
    list.push(document);
    documentsBySchool.set(document.school_id, list);
  }

  return <main className="dashboard-shell feature-page">
    <header className="dashboard-header"><Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav className="dashboard-nav"><Link href="/dashboard">Dashboard</Link></nav></header>
    <section className="feature-heading"><p className="eyebrow">TeachMatchs admin</p><h1>School verification.</h1><p>Review submitted school records before enabling public job posts.</p></section>
    {query.updated && <p className="form-success" role="status">School verification was updated.</p>}
    {query.error && <p className="form-error" role="alert">{query.error === "documents" ? "A school must submit at least one document before it can be approved." : query.error === "details" ? "Add a reviewer note of at least 8 characters when requesting changes." : "We couldn’t update this school. Please try again."}</p>}
    {error ? <section className="feature-card"><p className="form-error">We couldn’t load the verification queue.</p></section> : schools?.length ? <div className="feature-list">{schools.map((school) => <article className="feature-card verification-review-card" key={school.id}>
      <div className="feature-row"><div><p className="eyebrow">{school.verification_status === "rejected" ? "Resubmitted / changes requested" : "Awaiting review"}</p><h2>{school.school_name}</h2><p>{school.school_type} · {[school.city, school.lga, school.state].filter(Boolean).join(", ")}</p></div><span className={`job-status status-${school.verification_status}`}>{school.verification_status}</span></div>
      <div className="verification-review-documents"><h3>Submitted documents</h3>{documentsBySchool.get(school.id)?.length ? <ul>{documentsBySchool.get(school.id)?.map((document) => <li key={document.id}><span>{documentLabels[document.document_type] ?? "Supporting document"} · {document.original_filename}</span>{signedUrlById.get(document.id) ? <a href={signedUrlById.get(document.id)} target="_blank" rel="noreferrer">Open privately ↗</a> : <small>File unavailable</small>}</li>)}</ul> : <p>No documents submitted yet.</p>}</div>
      <form className="verification-review-form" action={updateSchoolVerification}><input type="hidden" name="school_id" value={school.id} /><label className="form-field"><span>Decision</span><select name="status" defaultValue={school.verification_status}><option value="pending">Keep in review</option><option value="approved">Approve school</option><option value="rejected">Request changes</option></select></label><label className="form-field"><span>Note for school <small>(required when requesting changes)</small></span><textarea name="verification_notes" maxLength={1000} rows={3} defaultValue={school.verification_notes ?? ""} placeholder="Explain which detail needs attention." /></label><button className="button button-primary" type="submit">Save review</button></form>
    </article>)}</div> : <section className="feature-card"><h2>Nothing to review</h2><p>Schools that submit documents will appear here.</p></section>}
  </main>;
}
