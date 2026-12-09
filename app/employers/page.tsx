import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { BrandWordmark } from "@/components/brand-wordmark";

export const metadata = pageMetadata("Hire teachers for your school", "Post a teaching job, review applicants, and connect with teachers for your school in Nigeria.", "/employers");

const steps = [
  { number: "01", title: "Create your school account", description: "Tell us who manages hiring at your school and where you are based." },
  { number: "02", title: "Verify your school", description: "Submit a school registration or education approval document for a private review." },
  { number: "03", title: "Publish the role", description: "Add the subject, level, location, pay range, and expectations. Verified schools can publish." },
  { number: "04", title: "Review and meet candidates", description: "Manage applications, message teachers, and schedule interviews from your dashboard." },
];

export default function EmployersPage() {
  return <main className="employer-page">
    <header className="employer-header"><Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav><Link href="/jobs">Find teaching jobs</Link><Link href="/register?type=school">Create school account</Link><Link className="button button-primary" href="/post-a-job">Start hiring</Link></nav></header>
    <section className="employer-hero"><div className="employer-hero-copy"><p className="eyebrow">For Nigerian schools</p><h1>Meet the teacher your school needs.</h1><p>Reach educators across Nigeria, share clear role details, and manage every application in one place.</p><div className="employer-hero-actions"><Link className="button button-primary" href="/post-a-job">Post a teaching job <span aria-hidden="true">→</span></Link><Link className="employer-text-link" href="/help">How school verification works</Link></div><small>Free school accounts · Verified schools can publish roles</small></div><aside className="employer-hero-card"><span className="employer-card-icon">T</span><p className="eyebrow">A clearer way to hire</p><h2>Good teaching starts with a good match.</h2><p>Show teachers what the role involves, what the school offers, and who they will meet.</p></aside></section>
    <section className="employer-benefits"><div><span>01</span><h2>Reach teachers</h2><p>Make your opening searchable by subject, school level, and Nigerian location.</p></div><div><span>02</span><h2>Share the full picture</h2><p>Include responsibilities, requirements, schedule, and a salary range where you can.</p></div><div><span>03</span><h2>Keep hiring together</h2><p>Review candidates, send messages, and manage interview details from your account.</p></div></section>
    <section className="employer-process"><div className="employer-section-heading"><p className="eyebrow">Four clear steps</p><h2>From school account to classroom.</h2></div><div className="employer-steps">{steps.map((step) => <article key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>
    <section className="employer-cta"><div><p className="eyebrow">Ready when your school is</p><h2>Start with a free school account.</h2><p>Prepare job drafts while your school verification is being reviewed.</p></div><Link className="button button-primary" href="/register?type=school">Get started <span aria-hidden="true">→</span></Link></section>
    <footer className="employer-footer"><Link className="brand" href="/" aria-label="TeachMatchs home"><BrandWordmark /></Link><nav><Link href="/jobs">Teaching jobs</Link><Link href="/schools">Schools</Link><Link href="/help">Help center</Link><Link href="/terms">Terms</Link><Link href="/privacy-center">Privacy</Link></nav><span>© 2026 TeachMatchs · Made for Nigeria</span></footer>
  </main>;
}
