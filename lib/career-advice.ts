export type CareerArticleSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  example?: string;
  note?: string;
};

export type CareerArticle = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  readMinutes: number;
  intro: string;
  sections: CareerArticleSection[];
  action: { label: string; href: string };
  sources?: { label: string; href: string }[];
};

export const careerArticles: CareerArticle[] = [
  {
    slug: "becoming-a-teacher-in-nigeria",
    title: "Becoming a teacher in Nigeria: a practical first plan",
    category: "Starting out",
    summary: "Map your subject strengths, qualifications, registration path, and first classroom experience before you apply.",
    readMinutes: 5,
    intro: "A teaching career can begin through different routes, and the right next step depends on what you studied, the age group you want to teach, and the kind of school you are targeting. Start by checking the requirements for the roles you want instead of paying for a course or certificate because someone promised it will guarantee a job.",
    sections: [
      { heading: "Choose the learners and subjects you want to support", paragraphs: ["Write down the classes or age groups you enjoy working with: early years, primary, junior secondary, senior secondary, or a specialist area. Then list the subjects you can teach confidently and the evidence behind that confidence, such as coursework, teaching practice, tutoring, youth work, or classroom experience.", "This first list helps you search for roles that match your preparation and notice any gaps before an interview."] },
      { heading: "Check your qualification and professional path", paragraphs: ["Gather your certificates, transcripts, teaching-practice records, and any professional registration details. Compare them with the requirements in actual job adverts and confirm professional registration questions through the Teachers Registration Council of Nigeria (TRCN). Requirements can depend on your qualification and situation, so use the Council’s current guidance for your own case."] , note: "TRCN says teachers working in Nigerian schools must be registered. Check current eligibility and process details directly with the Council before making a decision." },
      { heading: "Build evidence of how you teach", bullets: ["Prepare one short lesson plan for a subject and class level you want to teach.", "Keep examples of assessment questions, learner activities, or feedback you created, removing pupils’ names and private details.", "Ask a mentor or supervisor to review your explanation of lesson goals, classroom routines, and how you support different learners."] },
      { heading: "Make your first application focused", paragraphs: ["Create a clear CV and a short application letter tailored to the vacancy. Use the school’s own role description to choose which experience to highlight. If you are new to formal teaching, include relevant tutoring, volunteering, teaching practice, coaching, or mentoring accurately and explain what you learned.", "Keep copies of each application and note the role, school, date, and follow-up. That simple record makes it easier to prepare when a school responds."] },
    ],
    action: { label: "Browse teaching jobs", href: "/jobs" },
    sources: [{ label: "TRCN registration guidance", href: "https://trcn.gov.ng/qualified-in-nigeria" }],
  },
  {
    slug: "understanding-trcn-registration",
    title: "Understanding TRCN registration and the PQE",
    category: "Credentials",
    summary: "A careful checklist for finding your registration route and confirming current requirements with TRCN.",
    readMinutes: 5,
    intro: "The Teachers Registration Council of Nigeria regulates professional registration for teachers. The route and documents can differ by qualification and by whether you are applying for the first time, returning to the register, or presenting a qualification earned outside Nigeria. Use this guide to organise your questions; use TRCN’s official instructions for decisions and payments.",
    sections: [
      { heading: "Start with the Council’s route for your situation", paragraphs: ["Use the current TRCN registration pages to identify the route that matches your qualification. Do not assume that a colleague’s category or past checklist applies to you. If your qualification, registration history, or training country is unusual, ask TRCN how it should be assessed before you submit documents.", "The Council describes the Professional Qualifying Examination (PQE) as part of its registration process. Check the latest candidate guide for eligibility, examination windows, and what to do after results."] },
      { heading: "Prepare a document folder", bullets: ["Collect clear copies of certificates and transcripts requested for your route.", "Check that your name is consistent across your documents, or ask the relevant institution about correcting or explaining a difference.", "Keep identity documents and any required photographs ready, but upload them only through the official portal or channel TRCN specifies.", "Save application references, receipts, and official messages in one secure place."] },
      { heading: "Confirm fees and payment instructions", paragraphs: ["Fees can depend on category and the current process. Use the fee information shown by TRCN at the time you apply. Pay only through a channel the Council identifies, keep the receipt, and contact TRCN if a payment request does not match the official instructions.", "Avoid agents who promise a guaranteed pass, a licence without review, or a special shortcut. Do not share passwords or one-time codes with anyone claiming to process your registration."] },
      { heading: "Track your application and keep your status accurate", paragraphs: ["Follow the application status through the official channel and respond to requests using the stated method. On your CV, state your status precisely: for example, registration number held, application submitted, or PQE preparation in progress. Do not describe a pending application as a licence already issued."] , note: "This article is a preparation aid, not a substitute for current TRCN instructions. Requirements, fees, and examination schedules may change." },
    ],
    action: { label: "Explore teaching jobs", href: "/jobs" },
    sources: [
      { label: "TRCN registration routes", href: "https://trcn.gov.ng/registration" },
      { label: "TRCN guidance for teachers qualified in Nigeria", href: "https://trcn.gov.ng/qualified-in-nigeria" },
      { label: "TRCN Professional Qualifying Examination guide", href: "https://public.trcn.gov.ng/status/knowledge-base/pqe-exam-guide" },
    ],
  },
  {
    slug: "build-a-teaching-cv",
    title: "How to build a teaching CV schools can scan quickly",
    category: "CVs and applications",
    summary: "Put the most relevant teaching evidence first and make your CV easy for a school to review.",
    readMinutes: 6,
    intro: "A useful teaching CV answers three questions quickly: what can you teach, which learners have you worked with, and what evidence shows how you teach? Keep the layout simple, use clear headings, and adapt the first half of the document to each vacancy.",
    sections: [
      { heading: "Use a clear order", bullets: ["Name and professional contact details.", "A short profile naming your subject strengths, preferred school level, and experience.", "Teaching experience, teaching practice, tutoring, or other relevant work, with dates and responsibilities.", "Education, professional qualifications, and accurate TRCN status where relevant.", "Teaching skills, languages, digital tools, and referees if the school requests them."] },
      { heading: "Describe actions and evidence", paragraphs: ["Begin each experience bullet with an action: planned, taught, assessed, adapted, coordinated, or supported. Then add the class level, subject, or teaching context. Avoid claims such as “improved every learner’s results” unless you can explain how you measured that outcome and what your role was."] , example: "Instead of “Responsible for Mathematics,” try: “Planned and taught Mathematics lessons for JSS learners; used short exit questions to identify topics needing another explanation.”" },
      { heading: "Tailor without exaggerating", paragraphs: ["Read the vacancy and move the closest matching experience higher. If the school asks for literacy support, show the reading activities you have actually led. If you have not used a tool or taught a level, do not add it just to match a keyword; explain related experience you can support with examples.", "Use consistent dates and check that school names, qualifications, and contact information are correct. Remove personal details that are not needed for the application."] },
      { heading: "Final check before sending", bullets: ["Save a clean PDF with a professional filename such as Amina_Okafor_Teaching_CV.pdf.", "Open the saved file on a phone to check that text is readable and pages are in order.", "Make sure the email address and phone number are current.", "Keep a copy of the exact CV you sent for each role."] },
    ],
    action: { label: "Create a teacher profile", href: "/login?intent=register" },
  },
  {
    slug: "write-a-school-application-letter",
    title: "Write a school application letter that connects your experience to the role",
    category: "CVs and applications",
    summary: "A short, adaptable structure for introducing yourself, matching the vacancy, and asking for the next step.",
    readMinutes: 5,
    intro: "A good application letter makes the connection between a school’s vacancy and your own evidence. It does not repeat every line of your CV. Keep it specific, respectful, and short enough for a hiring team to scan.",
    sections: [
      { heading: "Use this four-part structure", bullets: ["Opening: name the role and where you found it.", "Fit: connect the school’s stated needs to your subject, class level, and relevant experience.", "Evidence: give one concrete example of how you plan, teach, assess, or support learners.", "Close: mention the attached CV and invite the school to contact you."] },
      { heading: "A template you can adapt", example: "Dear Hiring Team,\n\nI am applying for the [Role Title] position at [School Name]. I teach [subject/class level] and have experience in [relevant setting or teaching practice].\n\nIn my recent work, I [specific teaching action]. This helped me [accurate, supportable outcome or lesson learned]. I am interested in this role because [specific connection to the vacancy or school].\n\nMy CV is attached for your review. I would welcome the opportunity to discuss how my experience fits the position.\n\nYours sincerely,\n[Full name]\n[Phone] · [Email]" },
      { heading: "Make the letter yours", paragraphs: ["Replace every bracketed field and remove any sentence that is not true for you. If you have limited experience, use teaching practice, tutoring, mentoring, or another relevant example and name it accurately. Avoid a generic “I can teach any subject” claim; schools need to understand your actual strengths.", "Address the letter to a named person only when you have confirmed the correct name and title. Otherwise, “Dear Hiring Team” is clear and professional."] },
      { heading: "Before you send it", bullets: ["Use the exact job title from the advert.", "Check the school name and recipient address.", "Attach the requested documents and make sure they open.", "Use a brief, clear email subject if applying by email, such as “Application: Primary Mathematics Teacher”."] },
    ],
    action: { label: "Browse open teaching roles", href: "/jobs" },
  },
  {
    slug: "prepare-for-a-teaching-interview",
    title: "Prepare for a teaching interview with examples, not memorised speeches",
    category: "Interviews and teaching",
    summary: "Plan concise examples for lesson delivery, learner support, classroom routines, and communication with families.",
    readMinutes: 6,
    intro: "Interviewers want to understand how you make teaching decisions. Prepare a few real examples and explain your reasoning. A clear, honest answer is more useful than a polished speech that does not show how you work.",
    sections: [
      { heading: "Read the role and learn about the school", paragraphs: ["Review the job description, class level, subject, and any stated school priorities. Write down what you can confirm from the school’s own materials and what you still need to ask. Do not assume every school follows the same curriculum, timetable, or teaching style."] },
      { heading: "Prepare five examples", bullets: ["A lesson that helped learners understand a difficult idea.", "A time you checked understanding and changed your approach.", "A classroom routine or response that supported a safe learning environment.", "A way you worked with a colleague, parent, or caregiver.", "A challenge you learned from and what you changed afterward."] },
      { heading: "Use a simple answer frame", paragraphs: ["Briefly describe the situation, what you needed to do, the action you took, and what happened next. Include what you would repeat or improve. Keep pupil information private and remove names or identifying details from your examples."] , example: "“The class was unsure how to compare fractions. I used paper fraction strips, asked learners to explain which pieces were equal, then gave a short exit question. The responses showed I needed to revisit equivalent fractions, so I started the next lesson with another visual example.”" },
      { heading: "Ask questions that help you decide", bullets: ["Which classes and subjects would this role cover?", "What preparation time, materials, or mentoring are available?", "How does the school communicate expectations and feedback to teachers?", "What are the next steps and expected timeline after the interview?"] },
    ],
    action: { label: "Find teaching jobs", href: "/jobs" },
  },
  {
    slug: "plan-a-teaching-demo-lesson",
    title: "Plan a teaching demo lesson with a clear learning goal",
    category: "Interviews and teaching",
    summary: "Build a short demonstration around one teachable outcome, learner participation, and a quick check for understanding.",
    readMinutes: 6,
    intro: "A demo lesson is a chance to show how you help learners think, practise, and explain. Follow the school’s instructions first: confirm the time, class level, topic, available materials, and whether learners will participate.",
    sections: [
      { heading: "Choose one outcome", paragraphs: ["Write one sentence describing what learners should be able to do by the end. Narrow the topic to fit the allotted time. If the requested topic is broad, select a useful part and explain how it fits the larger unit."] },
      { heading: "Use a simple lesson sequence", bullets: ["Connect to prior learning with one short question or example.", "Explain or model the new idea in small steps.", "Give learners a chance to practise or discuss.", "Check understanding with a response from more than one learner.", "Close by summarising the learning and naming the next step."] },
      { heading: "Prepare for participation and access", paragraphs: ["Plan a question learners can answer in different ways: speaking, writing, pointing, sorting, or working with a partner. Bring only the materials you can set up quickly. If technology is optional, have a low-tech alternative ready.", "For example, a short primary lesson on fractions could use folded paper strips. Learners compare equal parts, explain their choices, and finish by identifying a fraction in a new example."] },
      { heading: "Reflect after the lesson", paragraphs: ["If asked for feedback, describe what learners appeared to understand, what evidence you noticed, and what you would adjust next. A thoughtful reflection shows that you use evidence to plan your teaching."] },
    ],
    action: { label: "Build your teacher profile", href: "/login?intent=register" },
  },
  {
    slug: "find-teaching-jobs-by-state-and-lga",
    title: "Find teaching jobs by state, LGA, and town",
    category: "Finding work",
    summary: "Use a location search strategy that starts specific, then broadens carefully when you need more options.",
    readMinutes: 4,
    intro: "A location can appear in different ways across Nigerian job adverts: a town, an LGA, a state, or a nearby landmark. Search in stages so you do not miss a role because the advert uses a different place name than you expected.",
    sections: [
      { heading: "Start with your preferred area", paragraphs: ["Search your town or city first, alongside the subject or role you want. Review the full location on each job page and check the school’s profile before applying."] },
      { heading: "Broaden one step at a time", bullets: ["Try the LGA if the town search returns few results.", "Try the state if you can commute or relocate within it.", "Search nearby towns only if the travel or relocation plan is realistic for you.", "Keep your subject or school level in the search so a broader location still returns relevant work."] },
      { heading: "Check the practical details", paragraphs: ["Before applying, consider transport, start time, timetable, housing arrangements if mentioned, and whether the location description is complete. Ask the school for clarification before accepting an interview or offer if the exact campus is not clear.", "Save promising roles and create a job alert for the subjects and locations you are willing to consider. Review each alert before applying; search matches are suggestions, not a promise that every role fits."] },
    ],
    action: { label: "Search jobs by location", href: "/jobs" },
  },
  {
    slug: "compare-teaching-job-offers",
    title: "Compare teaching job offers beyond the headline salary",
    category: "Pay and decisions",
    summary: "Use one checklist for pay, duties, hours, contract terms, support, and the school’s location.",
    readMinutes: 5,
    intro: "Two roles with the same advertised monthly amount can involve different hours, responsibilities, travel, and support. Compare the full terms in writing and ask for clarification before you accept.",
    sections: [
      { heading: "Put the important terms side by side", bullets: ["Monthly pay and whether the figure is gross or take-home.", "Payment date, probation period, contract length, and notice terms.", "Teaching periods, preparation expectations, extra duties, and school hours.", "Class size, available materials, mentoring, and professional development.", "Transport time and cost, campus location, and any stated allowances or benefits."] },
      { heading: "Ask clear follow-up questions", paragraphs: ["If the advert gives a range, ask how the school determines the starting point. If an allowance is mentioned, ask whether it is included in the figure or paid separately and what conditions apply. Request the written offer and review it carefully before making commitments."] },
      { heading: "Compare your real weekly routine", paragraphs: ["Estimate commute time, arrival expectations, preparation, marking, and duties outside lessons. Consider whether the support and schedule fit your responsibilities and goals. Do not compare only on one number if the roles differ in hours or obligations."] , note: "Salary information on TeachMatchs comes from school-advertised monthly figures. It is not a confirmed offer or a take-home estimate." },
    ],
    action: { label: "Read the teacher salary guide", href: "/salaries" },
  },
  {
    slug: "returning-to-teaching-after-a-break",
    title: "Returning to teaching after a career break",
    category: "Career changes",
    summary: "Refresh your credentials, explain your experience honestly, and choose a practical route back into a classroom.",
    readMinutes: 5,
    intro: "A break from teaching does not erase the skills you built before it. Plan your return by checking current professional requirements, refreshing classroom practice, and presenting your recent experience with confidence and accuracy.",
    sections: [
      { heading: "Check what has changed", paragraphs: ["Review the current curriculum expectations, school technology, safeguarding procedures, and professional registration status relevant to your role. If you need to confirm your TRCN status or a return route, use the Council’s current guidance rather than relying on an old document or a social media post."] },
      { heading: "Refresh your classroom evidence", bullets: ["Prepare a recent lesson plan and assessment example.", "Practise explaining how you would respond when learners need different levels of support.", "Update digital skills that are relevant to your target schools.", "Reconnect with a trusted former colleague, mentor, or professional learning group."] },
      { heading: "Explain the break simply", paragraphs: ["You do not need to disclose private details. State the period accurately, describe what you are ready to do now, and point to relevant skills or learning you maintained. Then return the conversation to the role and how you can contribute."] , example: "“I stepped away from classroom work from [year] to [year]. I’m now ready to return to [school level/subject], and I’ve refreshed my lesson planning and assessment practice through [specific recent activity].”" },
      { heading: "Choose a manageable next step", paragraphs: ["Apply to roles that match your current strengths and practical needs. You might start with a familiar subject or age group, then build from there. Ask about induction, mentoring, timetable, and expectations so you can make a well-informed return."] },
    ],
    action: { label: "Explore current teaching roles", href: "/jobs" },
    sources: [{ label: "TRCN registration guidance", href: "https://trcn.gov.ng/registration" }],
  },
  {
    slug: "move-from-classroom-to-school-leadership",
    title: "Move from classroom teaching into school leadership",
    category: "Career growth",
    summary: "Build evidence of mentoring, planning, collaboration, and learner support before applying for leadership roles.",
    readMinutes: 5,
    intro: "Leadership paths differ between schools. Some teachers take on subject coordination or mentoring before moving into formal management; others build experience through curriculum, pastoral, or assessment responsibilities. Focus on the work you can demonstrate and the role’s actual expectations.",
    sections: [
      { heading: "Build evidence through useful responsibilities", bullets: ["Support a subject or year-group plan and explain how you reviewed it.", "Mentor a colleague or student teacher with clear goals and feedback.", "Coordinate a small improvement project and record what changed.", "Contribute to assessment moderation, family communication, or learner support with appropriate privacy."] },
      { heading: "Learn the wider work of a school", paragraphs: ["Leadership may involve staff development, scheduling, family communication, learner wellbeing, budgets, safeguarding, or quality review. Ask experienced leaders what the work looks like at your target school level and seek training that matches the responsibilities you hope to take on."] },
      { heading: "Present outcomes without overstating them", paragraphs: ["Describe the problem, your responsibility, the people you worked with, and what evidence showed progress. Be clear about what you led versus what the team achieved. Protect confidential pupil, family, and staff information in every example."] },
      { heading: "Plan your next step", paragraphs: ["Choose one responsibility you can take on well, ask for feedback, and keep a short record of the outcome. When you apply for a leadership role, connect that evidence to the duties in the advert and be ready to discuss what you would learn next."] },
    ],
    action: { label: "Find your next teaching role", href: "/jobs" },
  },
];

export const careerCategories = ["Starting out", "Credentials", "CVs and applications", "Interviews and teaching", "Finding work", "Pay and decisions", "Career changes", "Career growth"];

export function getCareerArticle(slug: string) {
  return careerArticles.find((article) => article.slug === slug);
}
