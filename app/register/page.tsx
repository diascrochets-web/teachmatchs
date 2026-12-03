import { redirect } from "next/navigation";
import RegistrationForm from "@/app/register/registration-form";

type RegisterPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const query = await searchParams;
  const accountType = query.type;
  const oauth = query.oauth;

  // Teachers start on the shared sign-in/sign-up screen. The details form
  // remains available as the post-auth onboarding step, and schools keep
  // their separate registration path.
  if (accountType !== "school" && oauth !== "google" && oauth !== "email") {
    redirect("/login?intent=register");
  }

  return <RegistrationForm />;
}
