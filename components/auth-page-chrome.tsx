import Link from "next/link";
import Image from "next/image";

export function AuthPageHeader({ actionHref, actionLabel }: { actionHref?: string; actionLabel?: string } = {}) {
  return <header className="auth-page-header">
    <Link className="brand auth-brand" href="/" aria-label="TeachMatchs home">
      <Image className="auth-main-logo" src="/teachmatchs-main-logo.png" alt="TeachMatchs" width={120} height={105} priority />
    </Link>
    {actionHref && actionLabel ? <Link className="auth-header-action" href={actionHref}>{actionLabel}</Link> : null}
  </header>;
}

export function AuthPageFooter() {
  return <footer className="auth-page-footer">
    <nav aria-label="Account help and policies">
      <Link href="/help">Help</Link>
      <Link href="/terms">Terms</Link>
      <Link href="/privacy-center">Privacy</Link>
      <Link href="/cookies">Cookies</Link>
    </nav>
    <span>© {new Date().getFullYear()} TeachMatchs</span>
  </footer>;
}
