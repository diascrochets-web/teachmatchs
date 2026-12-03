import { InfoPageShell } from "@/components/info-page-shell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Terms of use", "Read the terms that apply when you use TeachMatchs services and create an account.", "/terms");

export default function TermsPage() {
  return (
    <InfoPageShell title="Terms of use" description="Our terms of use are being prepared and will be published here before they are required for account registration.">
      <p className="info-page-notice">The terms are not published yet.</p>
    </InfoPageShell>
  );
}
