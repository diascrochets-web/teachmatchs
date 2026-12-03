import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";

export const metadata = pageMetadata("Sign in", "Sign in to TeachMatchs to find teaching jobs, manage applications, or continue hiring for your school.", "/login", { noIndex: true });

export default function LoginLayout({ children }: Readonly<{ children: ReactNode }>) { return children; }
