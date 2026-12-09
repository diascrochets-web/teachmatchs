import { redirect } from "next/navigation";

export default async function NewJobPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  redirect(error ? `/post-a-job/create?error=${encodeURIComponent(error)}` : "/post-a-job/create");
}
