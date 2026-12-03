import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";

export const metadata = pageMetadata("Reset your password", "Request a secure TeachMatchs password reset link.", "/forgot-password", { noIndex: true });

export default function ForgotPasswordLayout({ children }: Readonly<{ children: ReactNode }>) { return children; }
