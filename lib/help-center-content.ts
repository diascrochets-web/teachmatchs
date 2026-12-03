export type HelpAudience = "job-seekers" | "employers";
export type HelpArticle = {
  slug: string;
  audience: HelpAudience;
  topic: string;
  kind: "article" | "guide";
  title: string;
  summary: string;
  sections: { heading: string; paragraphs: string[]; steps?: string[] }[];
  actionHref?: string;
  actionLabel?: string;
};

export const helpArticles: HelpArticle[] = [
  {
    slug: "create-teacher-account", audience: "job-seekers", topic: "Account and login", kind: "guide",
    title: "Create a teacher account", summary: "Register, choose your location, and add the teaching details schools need.",
    sections: [
      { heading: "Before you begin", paragraphs: ["Use an email address you can open. Have your Nigerian state, LGA, and town or area ready. You can add or update your teaching background after registration."] },
      { heading: "Create your account", paragraphs: ["TeachMatchs registration is a short, step-by-step process. Choose the teacher account type, enter your contact details, and select your state and LGA. Then add your teaching experience and subjects."] , steps: ["Choose “I’m a teacher”.", "Enter your name, email, and password, or continue with Google.", "Choose your state and Local Government Area, then enter your town or area.", "Add your teaching experience, subjects, and qualification if you have one.", "Confirm your email if asked, then sign in to finish your profile."] },
    ], actionHref: "/login?intent=register", actionLabel: "Create a teacher account",
  },
  {
    slug: "reset-teacher-password", audience: "job-seekers", topic: "Account and login", kind: "article",
    title: "Reset your TeachMatchs password", summary: "Request a secure reset link when you can’t sign in with your password.",
    sections: [
      { heading: "Request a reset email", paragraphs: ["On the sign-in page, choose “Forgot your password?”. Enter the email address used for your account. If an account matches, TeachMatchs sends a reset link."] , steps: ["Open the reset link from your email on the device where you want to continue.", "Choose a new password with at least 10 characters and confirm it.", "Return to sign in and use the new password."] },
      { heading: "If the link doesn’t work", paragraphs: ["Reset links can expire or be used only once. Request another link and check your spam folder. If you still can’t receive it, email delivery for account messages may not yet be configured for your account environment."] },
    ], actionHref: "/forgot-password", actionLabel: "Request a reset link",
  },
  {
    slug: "update-teacher-contact-details", audience: "job-seekers", topic: "Account and login", kind: "article",
    title: "Update your teacher contact details", summary: "Keep the phone number on your profile current and understand which account details you can change.",
    sections: [
      { heading: "Update your profile phone number", paragraphs: ["Sign in and open your teacher profile. Edit the phone number there, then save your changes. Check the number carefully so schools can reach you about an application."] },
      { heading: "Changing your sign-in email", paragraphs: ["The current account settings do not let you change the email address used to sign in. Keep access to that inbox so you can receive account messages. Do not create a duplicate account to work around this limitation."] },
    ], actionHref: "/dashboard/profile", actionLabel: "Open your teacher profile",
  },
  {
    slug: "teacher-phone-verification", audience: "job-seekers", topic: "Account and login", kind: "article",
    title: "Is phone number verification available?", summary: "Learn how TeachMatchs uses the phone number on your profile today.",
    sections: [
      { heading: "Phone numbers on profiles", paragraphs: ["TeachMatchs collects a phone number for your profile, but SMS one-time-code verification is not currently available. A phone number on a profile should not be treated as a verified identity."] },
      { heading: "If you receive an unexpected code", paragraphs: ["Do not share a one-time code with anyone. TeachMatchs will not ask you to send a code through a call or message."] },
    ], actionHref: "/dashboard/profile", actionLabel: "Review your profile",
  },
  {
    slug: "close-teacher-account", audience: "job-seekers", topic: "Account and login", kind: "article",
    title: "Close your TeachMatchs account", summary: "See the current account-closure options and where to review privacy information.",
    sections: [
      { heading: "Account closure is not self-service yet", paragraphs: ["TeachMatchs does not currently have a close-account button or an account deletion request form. The Privacy Center explains the data practices that are in place today."] },
      { heading: "Before creating another account", paragraphs: ["Keep using the account you already have. Creating a second account will not close or remove the first one."] },
    ], actionHref: "/privacy-center", actionLabel: "Open the Privacy Center",
  },
  {
    slug: "build-teacher-profile", audience: "job-seekers", topic: "Profile and CV", kind: "guide",
    title: "Build a profile schools can understand", summary: "Add a clear teaching background, Nigerian location, subjects, and qualifications.",
    sections: [
      { heading: "Complete the useful details", paragraphs: ["Your profile helps schools understand where you can work and what you teach. Keep your experience and qualifications accurate and use subject names schools will recognize."] , steps: ["Add your state, LGA, and town or neighborhood.", "List subjects, class levels, or both, separated by commas.", "Enter your years of teaching experience and highest qualification.", "Review your name and phone number before saving."] },
      { heading: "Keep it current", paragraphs: ["Update your profile when your location, experience, subjects, or qualification changes. Schools can review the profile and CV you include with an application."] },
    ], actionHref: "/dashboard/profile", actionLabel: "Open your profile",
  },
  {
    slug: "upload-teacher-cv", audience: "job-seekers", topic: "Profile and CV", kind: "article",
    title: "Upload or replace your CV", summary: "Keep a current CV ready to attach when you apply to a school.",
    sections: [
      { heading: "Add your CV", paragraphs: ["Sign in and open your profile. Use the CV upload area to select a recent file that clearly shows your teaching experience and contact details."] , steps: ["Check that your CV opens and the text is readable.", "Remove details you do not want to share with a prospective school.", "Upload the file from your teacher profile.", "Replace it when your experience or contact details change."] },
      { heading: "Who can see it?", paragraphs: ["Your CV is stored privately. When you apply, the school for that job can access the CV attached to your application."] },
    ], actionHref: "/dashboard/profile", actionLabel: "Manage your CV",
  },
  {
    slug: "search-teaching-jobs", audience: "job-seekers", topic: "Job search and alerts", kind: "guide",
    title: "Search teaching jobs by role and location", summary: "Find roles using a job title, subject, school, state, LGA, or town.",
    sections: [
      { heading: "Start with a focused search", paragraphs: ["Search by the role or subject you teach. Add a state, LGA, or town to narrow the results to places you can reach."] , steps: ["Open teaching jobs.", "Enter a role, subject, or school name.", "Enter a Nigerian state, LGA, or town in the location field.", "Sort the results by the available order and open a listing to review its details."] },
      { heading: "Check the listing before applying", paragraphs: ["Read the location, role requirements, employment type, salary when listed, and deadline. Advertised pay is not a confirmed offer; confirm the pay period and conditions with the school."] },
    ], actionHref: "/jobs", actionLabel: "Search teaching jobs",
  },
  {
    slug: "create-job-alert", audience: "job-seekers", topic: "Job search and alerts", kind: "article",
    title: "Create and manage job alerts", summary: "Get an email when a new role matches your subject and location preferences.",
    sections: [
      { heading: "Set your preferences", paragraphs: ["Sign in as a teacher, open Job alerts, and choose the subject and location you want to follow. Pick how often you want matching updates."] },
      { heading: "Manage an alert", paragraphs: ["You can review, pause, or remove alerts from the same page. Keep your email current so you can receive updates."] },
    ], actionHref: "/dashboard/alerts", actionLabel: "Manage job alerts",
  },
  {
    slug: "apply-to-teaching-job", audience: "job-seekers", topic: "Applications and interviews", kind: "guide",
    title: "Apply to a teaching job on TeachMatchs", summary: "Send a short note and your profile CV to the school from the job page.",
    sections: [
      { heading: "Before you apply", paragraphs: ["Sign in with a teacher account and check that your profile and CV are current. Read the school’s requirements and application deadline."] , steps: ["Open a published job listing.", "Select “Apply for this role”.", "Add an optional note about your fit for the role.", "Submit your application and check its status from Your applications."] },
      { heading: "Where does it go?", paragraphs: ["The application is submitted on TeachMatchs to the school shown on the listing. The school can review your application and CV in its hiring workspace."] },
    ], actionHref: "/jobs", actionLabel: "Browse teaching jobs",
  },
  {
    slug: "track-application", audience: "job-seekers", topic: "Applications and interviews", kind: "article",
    title: "Track an application and interview", summary: "See application updates and messages from a school in your account.",
    sections: [
      { heading: "Review your applications", paragraphs: ["Open Applications from your dashboard to see the status each school has set for your application. Statuses may include submitted, reviewing, interview, accepted, or declined."] },
      { heading: "Keep the conversation together", paragraphs: ["Open Messages to reply to a school about an application. Interview details are listed in your interview area and may also appear in notifications."] },
    ], actionHref: "/dashboard/applications", actionLabel: "View your applications",
  },
  {
    slug: "understand-school-verification", audience: "job-seekers", topic: "Schools and reviews", kind: "article",
    title: "What a verified school badge means", summary: "Understand what TeachMatchs reviews and what the badge cannot guarantee.",
    sections: [
      { heading: "What is reviewed", paragraphs: ["A school submits supporting identity or approval documents for an authorized TeachMatchs reviewer. The reviewer can approve the school or ask for changes."] },
      { heading: "What the badge means", paragraphs: ["The badge means supporting school identity documents were reviewed. It does not guarantee a particular job, salary, working condition, or future conduct. Read each job carefully and ask the school questions before accepting an offer."] },
    ], actionHref: "/schools", actionLabel: "Browse schools",
  },
  {
    slug: "report-school-review", audience: "job-seekers", topic: "Schools and reviews", kind: "article",
    title: "Read or report a school review", summary: "Find reviews based on TeachMatchs applications and flag a published review for moderation.",
    sections: [
      { heading: "Review a school", paragraphs: ["Open School reviews to read published reviews. Teachers who applied or interviewed through TeachMatchs can share an experience from their account."] },
      { heading: "Report a review", paragraphs: ["Sign in and choose “Report this review” on the published review. Add a brief reason so the moderation team can assess it. Review reporting is the reporting option currently available to users."] },
    ], actionHref: "/company-reviews", actionLabel: "Open school reviews",
  },
  {
    slug: "stay-safe-applying", audience: "job-seekers", topic: "Safety and privacy", kind: "article",
    title: "Stay safe while looking for teaching work", summary: "Spot common warning signs and keep your login and personal details private.",
    sections: [
      { heading: "Take time to check the role", paragraphs: ["Review the school, role, location, pay details, and hiring steps before sharing documents. Be cautious if anyone asks you to pay to apply, interview, or secure a job."] },
      { heading: "Protect your account", paragraphs: ["Do not share your password or one-time code. Share your CV and phone number only with people and services you trust. Never pay someone to secure a job application or interview."] },
      { heading: "Report a concern", paragraphs: ["You can report a published school review from the School reviews page. Other job or account reporting options are not available yet."] },
    ], actionHref: "/privacy-center", actionLabel: "Read the Privacy Center",
  },
  {
    slug: "suspicious-teachmatchs-message", audience: "job-seekers", topic: "Safety and privacy", kind: "article",
    title: "Recognise a suspicious call or message", summary: "Protect your money, password, and verification codes when someone contacts you about a job.",
    sections: [
      { heading: "Watch for payment requests", paragraphs: ["Be cautious if someone asks you to pay to apply, attend an interview, secure a job, or receive an offer. TeachMatchs does not charge teachers to apply through the platform."] },
      { heading: "Keep account codes private", paragraphs: ["Do not share your password or one-time code by phone, text, email, or chat. If a message seems suspicious, stop the conversation and verify the school through its TeachMatchs profile and job listing."] },
      { heading: "Report options", paragraphs: ["You can report a published school review. A general report form for calls, messages, or job listings is not available yet."] },
    ], actionHref: "/schools", actionLabel: "Browse school profiles",
  },
  {
    slug: "update-browser-for-teachmatchs", audience: "job-seekers", topic: "Account and login", kind: "article",
    title: "Troubleshoot a page that is not loading", summary: "Try a few basic browser steps if a TeachMatchs page appears incomplete or stops responding.",
    sections: [
      { heading: "Refresh and update", paragraphs: ["Reload the page once. If the problem continues, update your browser to a recent version and try again. TeachMatchs works best in a modern browser with JavaScript and cookies enabled."] },
      { heading: "Check your connection", paragraphs: ["Try a stable connection and turn off browser extensions that may block site scripts. If a page still looks broken, note the page address and what you were doing before you try again."] },
    ], actionHref: "/help/job-seekers", actionLabel: "Open teacher help",
  },
  {
    slug: "create-school-account", audience: "employers", topic: "School account and verification", kind: "guide",
    title: "Create a school account", summary: "Register your school, add its Nigerian location, and prepare for verification.",
    sections: [
      { heading: "Register the person managing hiring", paragraphs: ["A school account starts with the name and contact details of the person responsible for the account. Use an email address you can access."] , steps: ["Choose “I’m a school” during registration.", "Enter your name, email, and password, or continue with Google.", "Choose the school’s state and LGA, then add its town or area.", "Enter the school name and school type.", "Sign in and submit school documents for review."] },
      { heading: "One school per hiring account", paragraphs: ["Use an account managed by an authorized school representative. Keep access details private and coordinate with your team before creating another account for the same school."] },
    ], actionHref: "/register?type=school", actionLabel: "Create a school account",
  },
  {
    slug: "verify-school-account", audience: "employers", topic: "School account and verification", kind: "article",
    title: "Submit documents to verify your school", summary: "Send supporting school records through the private verification area.",
    sections: [
      { heading: "Prepare supporting records", paragraphs: ["The verification area accepts the supporting document types shown in the form, such as CAC or business registration, education or ministry approval, and identity records. Submit documents that match the school account."] },
      { heading: "Track the review", paragraphs: ["An authorized reviewer can approve the school or request changes with a note. You can prepare job drafts while a review is pending; publishing is available after approval."] },
      { heading: "Protect documents", paragraphs: ["Verification files are stored privately for the school and authorized reviewers. Do not upload unrelated personal information."] },
    ], actionHref: "/dashboard/verification", actionLabel: "Open school verification",
  },
  {
    slug: "verification-needs-changes", audience: "employers", topic: "School account and verification", kind: "article",
    title: "What to do when school verification needs changes", summary: "Review the decision note and prepare the supporting records requested by the reviewer.",
    sections: [
      { heading: "Read the reviewer’s note", paragraphs: ["Open school verification and check the latest status and note. It explains which record needs attention or what information is missing."] },
      { heading: "Submit clear, matching documents", paragraphs: ["Make sure each document is readable and matches the school name and details on your account. The verification page shows which document types it accepts. A school can prepare job drafts while review is pending; only approved schools can publish jobs."] },
      { heading: "If you still need help", paragraphs: ["TeachMatchs does not yet have a separate verification appeal form. Use the School Help Center to review the process and available options."] },
    ], actionHref: "/dashboard/verification", actionLabel: "Review verification status",
  },
  {
    slug: "write-clear-job-post", audience: "employers", topic: "Jobs and applicants", kind: "guide",
    title: "Write a clear teaching job post", summary: "Help teachers understand the role, location, pay, requirements, and next steps.",
    sections: [
      { heading: "Describe the work", paragraphs: ["Choose a specific role title, subject, school level, and employment type. Explain daily responsibilities and any essential qualifications."] , steps: ["Enter the role title and subject.", "Choose the school level and employment type.", "Select the school’s state and LGA and enter its town or area.", "Add a salary range in naira if you can share one.", "Write the role description, requirements, and application deadline."] },
      { heading: "Be direct about pay and process", paragraphs: ["If pay is listed, say whether it is monthly and clarify important conditions in the description. Explain what happens after a teacher applies, such as an interview or demo lesson."] },
    ], actionHref: "/dashboard/jobs/new", actionLabel: "Create a job post",
  },
  {
    slug: "publish-school-job", audience: "employers", topic: "Jobs and applicants", kind: "article",
    title: "Publish or edit a teaching job", summary: "Create a draft while verification is pending, then publish when the school is approved.",
    sections: [
      { heading: "Create a listing", paragraphs: ["Open Your jobs and choose to create a job. Complete the role, location, and description fields. Salary and application deadline are optional."] },
      { heading: "Verification controls publishing", paragraphs: ["An unverified school can save a job as a draft. Approved schools can publish their listings. Update or close a role when its details change or the vacancy is filled."] },
    ], actionHref: "/dashboard/jobs", actionLabel: "Manage school jobs",
  },
  {
    slug: "school-job-not-visible", audience: "employers", topic: "Jobs and applicants", kind: "article",
    title: "Why can’t teachers find your school’s vacancy?", summary: "Check the listing status, school approval, location, and job details.",
    sections: [
      { heading: "Check the job status", paragraphs: ["Only published jobs appear in teacher search. A draft is not visible to teachers. If your school verification is still pending, the job remains a draft until the school is approved."] },
      { heading: "Review the listing details", paragraphs: ["Confirm the job is still open and its role title, subject, school level, state, LGA, and town are accurate. Teachers may search with different words, so use a clear title and add common subject names in the description."] },
    ], actionHref: "/dashboard/jobs", actionLabel: "Check your job listings",
  },
  {
    slug: "school-job-posting-cost", audience: "employers", topic: "Jobs and applicants", kind: "article",
    title: "Is it free to post a teaching job?", summary: "Learn about current TeachMatchs school account and job-posting costs.",
    sections: [
      { heading: "School accounts and job posts", paragraphs: ["TeachMatchs currently offers school accounts and job posting without a charge. The site does not have a billing or invoice area at this time."] },
      { heading: "Be careful with payment requests", paragraphs: ["Do not send money to someone who claims a payment will verify your school or publish a vacancy. If pricing is introduced later, it should be shown in TeachMatchs before payment is requested."] },
    ], actionHref: "/dashboard/jobs/new", actionLabel: "Create a job draft",
  },
  {
    slug: "review-applicants", audience: "employers", topic: "Jobs and applicants", kind: "article",
    title: "Review applicants for a school job", summary: "Open an application, review its CV, and update its status for the teacher.",
    sections: [
      { heading: "Open your applicants", paragraphs: ["From the school dashboard, open Applications to see candidates for your jobs. Review each applicant’s profile, note, and CV for that role."] },
      { heading: "Move the application forward", paragraphs: ["Update the status to show whether you are reviewing, inviting the teacher to interview, accepting, or declining the application. The teacher can see the status in their account."] },
    ], actionHref: "/dashboard/applications", actionLabel: "Review applicants",
  },
  {
    slug: "message-candidate", audience: "employers", topic: "Messages and interviews", kind: "article",
    title: "Message a candidate or schedule an interview", summary: "Keep candidate conversations connected to the application.",
    sections: [
      { heading: "Send a message", paragraphs: ["Open the candidate’s application and use Messages to contact the teacher. Keep messages focused on the role and next steps."] },
      { heading: "Schedule a meeting", paragraphs: ["Use Interviews to set a time and provide an HTTPS meeting link with any useful notes. Both the school and teacher can see interview details in their accounts."] },
    ], actionHref: "/dashboard/messages", actionLabel: "Open messages",
  },
  {
    slug: "update-school-profile", audience: "employers", topic: "School profile", kind: "article",
    title: "Update your public school profile", summary: "Add a short school introduction and a secure website link for teachers.",
    sections: [
      { heading: "Keep public information accurate", paragraphs: ["Approved schools can edit their introduction and HTTPS website link from the school profile area. School identity details stay tied to the information reviewed during verification."] },
      { heading: "Use a secure website link", paragraphs: ["Enter the full HTTPS address for your school website. Check it carefully before saving so teachers reach the correct school page."] },
    ], actionHref: "/dashboard/school-profile", actionLabel: "Edit school profile",
  },
];

export const helpTopics: Record<HelpAudience, { title: string; description: string; topics: string[] }> = {
  "job-seekers": {
    title: "Help for teachers",
    description: "Answers about finding a teaching job, building your profile, applying, and staying safe.",
    topics: ["Applying for a job", "Job search and alerts", "Profile and CV", "Applications and interviews", "Account and login", "Schools and reviews", "Safety and privacy"],
  },
  employers: {
    title: "Help for schools",
    description: "Guidance for setting up a school account, verification, job posts, and hiring.",
    topics: ["School account and verification", "Jobs and applicants", "Messages and interviews", "School profile"],
  },
};

export const popularHelpSlugs = ["reset-teacher-password", "stay-safe-applying", "search-teaching-jobs", "verify-school-account", "write-clear-job-post"];
export const popularHelpSlugsByAudience: Record<HelpAudience, string[]> = {
  "job-seekers": ["update-teacher-contact-details", "suspicious-teachmatchs-message", "teacher-phone-verification", "update-browser-for-teachmatchs", "close-teacher-account"],
  employers: ["write-clear-job-post", "verification-needs-changes", "school-job-not-visible", "school-job-posting-cost", "publish-school-job"],
};

export function getHelpArticle(slug: string) {
  return helpArticles.find((article) => article.slug === slug);
}
