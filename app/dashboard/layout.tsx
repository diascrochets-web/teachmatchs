import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | TeachMatchs" },
  description: "Manage your TeachMatchs profile, applications, alerts, and school hiring activity.",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
