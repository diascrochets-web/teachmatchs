import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";

export const metadata = pageMetadata("Create an account", "Create a free TeachMatchs account to build a teacher profile or help your school find qualified teachers.", "/register", { noIndex: true });

export default function RegisterLayout({ children }: Readonly<{ children: ReactNode }>) { return children; }
