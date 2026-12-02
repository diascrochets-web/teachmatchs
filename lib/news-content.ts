export type NewsSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type NewsPost = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  publishedAt: string;
  sections: NewsSection[];
};

export const newsPosts: NewsPost[] = [
  {
    slug: "how-school-verification-works",
    category: "Product update",
    title: "How school verification works on TeachMatchs",
    summary: "A plain-language look at the documents schools submit, what reviewers check, and what an approved badge means.",
    publishedAt: "2026-11-22",
    sections: [
      { heading: "Schools submit supporting documents", paragraphs: ["A school account can submit a CAC or business registration document, ministry or education approval, school identity document, or another supporting record. Documents are uploaded to private storage and can be accessed by that school and authorized TeachMatchs reviewers."] },
      { heading: "A reviewer checks the school record", paragraphs: ["A reviewer can approve the school or request changes with a note. Schools can prepare job drafts while a review is pending. Only approved schools can publish roles on TeachMatchs."] },
      { heading: "What the verified badge tells you", paragraphs: ["The badge means TeachMatchs reviewed supporting school identity documents. It does not guarantee a particular job, salary, working condition, or future conduct. Read the job details carefully and ask the school questions that matter to you before accepting an offer."] },
    ],
  },
  {
    slug: "what-a-clear-teaching-job-post-includes",
    category: "Hiring guide",
    title: "What a clear teaching job post should include",
    summary: "A practical checklist for schools writing a vacancy teachers can assess without guesswork.",
    publishedAt: "2026-11-22",
    sections: [
      { heading: "Name the actual work", paragraphs: ["Use a specific role title and state the subject, class level, and employment type. Describe the usual responsibilities and who the teacher will work with. If one person will teach several subjects or classes, say so clearly."] },
      { heading: "Make location and pay understandable", paragraphs: ["Include the state, LGA, and town or area where the work happens. If a salary range is available, state the amount and pay period in naira. Explain any important pay conditions in the job description rather than leaving candidates to infer them."] },
      { heading: "Explain how candidates will be considered", paragraphs: ["List the qualifications or experience the role needs, the application deadline, and the next step after someone applies. Tell candidates whether the school expects an interview, a demo lesson, or requested documents. Ask only for information relevant to hiring and protect applicants’ private details."] },
    ],
  },
];

export function getNewsPost(slug: string) {
  return newsPosts.find((post) => post.slug === slug);
}
