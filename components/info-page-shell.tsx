import Link from "next/link";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/breadcrumbs";

export function InfoPageShell({ title, description, children, breadcrumbs }: { title: string; description: string; children: ReactNode; breadcrumbs?: BreadcrumbItem[] }) {
  return (
    <main className="info-page">
      <SiteHeader />
      <section className="info-page-content">
        <Breadcrumbs items={breadcrumbs ?? [{ label: "Home", href: "/" }, { label: title }]} />
        <p className="eyebrow">TeachMatchs</p>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
        <Link href="/" className="info-page-home">Back to home <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
