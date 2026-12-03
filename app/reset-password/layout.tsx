import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";

export const metadata = pageMetadata("Choose a new password", "Set a new password for your TeachMatchs account.", "/reset-password", { noIndex: true });

export default function ResetPasswordLayout({ children }: Readonly<{ children: ReactNode }>) { return children; }
