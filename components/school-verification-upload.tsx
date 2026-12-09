"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const acceptedTypes = ["application/pdf", "image/jpeg", "image/png"];
const labels: Record<string, string> = {
  cac: "CAC or business registration",
  ministry: "Ministry or education approval",
  identity: "School identity document",
  other: "Other supporting document",
};

export function SchoolVerificationUpload() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function upload(formData: FormData) {
    const file = formData.get("document");
    const documentType = String(formData.get("document_type") ?? "");
    if (!(file instanceof File) || !file.size) return setMessage("Choose a document to upload.");
    if (!acceptedTypes.includes(file.type) || file.size > 10 * 1024 * 1024) return setMessage("Choose a PDF, JPG, or PNG up to 10 MB.");
    if (!(documentType in labels)) return setMessage("Choose what kind of document you are uploading.");

    setBusy(true);
    setMessage("");
    setSuccess(false);
    const supabase = createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      setBusy(false);
      return setMessage("Your account session is unavailable. Please return to the homepage.");
    }

    const extension = file.type === "application/pdf" ? "pdf" : file.type === "image/png" ? "png" : "jpg";
    const path = `${user.id}/${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("school-verification").upload(path, file, { contentType: file.type, upsert: false });
    if (uploadError) {
      setBusy(false);
      return setMessage("We couldn’t upload that file. Check the file type and try again.");
    }

    const { error: recordError } = await supabase.from("school_verification_documents").insert({
      school_id: user.id,
      document_type: documentType,
      object_path: path,
      original_filename: file.name.slice(0, 255),
      mime_type: file.type,
      file_size: file.size,
    });
    if (recordError) {
      await supabase.storage.from("school-verification").remove([path]);
      setBusy(false);
      return setMessage("The document uploaded, but we couldn’t submit its details. Please try again.");
    }

    setBusy(false);
    setSuccess(true);
    setMessage("Document received. TeachMatchs will review it before your school can publish jobs.");
    window.location.reload();
  }

  return <form action={upload} className="feature-form school-verification-upload">
    <label className="form-field" htmlFor="verification-type"><span>Document type</span><select id="verification-type" name="document_type" required defaultValue=""><option value="" disabled>Choose a document type</option>{Object.entries(labels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    <label className="form-field" htmlFor="verification-file"><span>Choose file</span><input id="verification-file" name="document" type="file" accept=".pdf,.jpg,.jpeg,.png" required /></label>
    <button className="button button-primary" type="submit" disabled={busy}>{busy ? "Uploading…" : "Submit document"}</button>
    {message && <p className={`form-message ${success ? "form-success" : "form-error"}`} role={success ? "status" : "alert"}>{message}</p>}
    <small>PDF, JPG, or PNG up to 10 MB. These files are private and visible only to your school account and TeachMatchs reviewers.</small>
  </form>;
}
