import { pageMetadata } from "@/lib/seo";
import TeachMatchsPostJobReference from "@/components/teachmatchs-post-job-reference";

export const metadata = pageMetadata(
  "Post a teaching job",
  "Learn how TeachMatchs helps Nigerian schools write clear teaching vacancies and meet qualified educators.",
  "/post-a-job",
);

const schoolContinue = "/post-a-job/create";

export default function PostAJobPage() {
  return (
    <TeachMatchsPostJobReference
      postJobUrl={schoolContinue}
      showLoginNotice={false}
      publicLanding
    />
  );
}
