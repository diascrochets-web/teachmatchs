import TeachMatchsAboutReference from "@/components/teachmatchs-about-reference";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "About TeachMatchs",
  "Learn how TeachMatchs brings Nigerian teachers and schools together through clearer job listings and fairer hiring.",
  "/about",
);

export default function AboutPage() {
  return (
    <TeachMatchsAboutReference
      postJobUrl="/post-a-job/create"
      findJobsUrl="/jobs"
      signedIn
    />
  );
}
