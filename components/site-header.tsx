import Link from "next/link";
import { BrandWordmark } from "@/components/brand-wordmark";

export function SiteHeader() {
  return (
    <header className="public-site-header">
      <Link className="brand site-logo-link" href="/" aria-label="TeachMatchs home">
        <BrandWordmark />
      </Link>
    </header>
  );
}
