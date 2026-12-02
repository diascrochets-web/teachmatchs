# TeachMatchs Website Layers

This is the working design map for a Nigerian teaching jobs platform. It follows the guide's structure: layer purpose, route, sections and actions, and who arrives there. Public-facing writing will be original and written for Nigerian teachers, schools, and job seekers.

## Design system

- Use a clean sans-serif family throughout, consistent with the supplied guide and the existing site.
- Use TeachMatchs blue for job-seeker navigation and primary actions, scarlet for selected campaign moments, and warm orange for employer actions.
- Use clear page titles, short explanations, readable cards, and tables only where they make comparisons easier.
- Keep the homepage video and white hero text. Keep trending data grounded in actual TeachMatchs activity; never seed fake searches, jobs, locations, or schools.
- Each feature should have a clear route, an empty state, and a mobile layout. Auth-only pages should say how to sign in when accessed anonymously.

## Layer 1 — Homepage and global navigation

**Route:** `/`

**Purpose:** Help a visitor search for a teaching role, understand TeachMatchs quickly, and find the next useful part of the site.

| Section / part | What it is and what a visitor can do |
| --- | --- |
| Global header | Return home, browse jobs or school reviews, open the navigation menu, start a teacher account, or go to the school hiring path. |
| Hero and search | Search by role, subject, school, city, state, or LGA. Keep the supplied background video and white headline treatment. |
| Popular searches | Show only search terms that real visitors have used. Selecting one opens the matching results. |
| What's trending | Show live trending searches, jobs, locations, and schools once visitor activity exists. |
| Sign-in and CV prompts | Let returning teachers sign in and new teachers create or upload a CV through onboarding. |
| Employer entry | Start school registration or resume a school's job-posting flow. |
| Cookie and privacy notice | Explain essential preferences simply and link to the Privacy Center. |
| Footer | Link to jobs, schools, reviews, help, privacy, and legal information. |

**Who lands here:** Anyone entering through the domain, app, search engine, or a shared link.

## Layer 2 — Job search results and job details

**Routes:** `/jobs`, `/jobs/[jobId]`

**Purpose:** Help teachers discover relevant, current, verified teaching roles and understand the application path before applying.

| Section / part | What it is and what a visitor can do |
| --- | --- |
| Search form | Search by role, subject, school, and Nigerian location. Preserve the query in the URL for sharing. |
| Result list | Show the real count and compare role, school verification, city/LGA/state, subject, school level, employment type, salary when provided, and post date. |
| Search controls | Keep the page simple with sorting and pagination. Do not add a filter sidebar. |
| Job details | Read role description, school requirements, monthly pay, location, post date, and application deadline. Explain that applications are sent to the school through TeachMatchs. |
| Save a job | Let teachers save a role to their account; ask visitors to sign in before saving. |
| Job alerts | Invite teachers to create an account and set a subject/location email alert from their dashboard. |

**Who lands here:** Job seekers from homepage search, shared roles, alerts, and search engines.

## Layer 3 — School and company pages

**Routes:** `/schools`, `/schools/[schoolId]`, `/company-reviews`

**Purpose:** Help teachers research a school before applying and give verified applicants a place to share honest experiences.

| Section / part | What it is and what a visitor can do |
| --- | --- |
| School directory | Search approved school profiles by name, state, LGA, town, and school type. Do not seed placeholder schools. |
| School page | See the approved status, location, school type, open roles, and published review summary. |
| Reviews | Read only moderated reviews linked to verified applications, with reporting controls. |
| Write a review | Allow eligible teachers to review a school after an application or interview through TeachMatchs. |

**Who lands here:** Teachers comparing employers, reviewers, and schools managing their public presence.

## Layer 4 — Salary and pay information

**Route:** `/salaries` (searchable by role/subject and city/LGA/state)

**Purpose:** Help teachers compare pay expectations and prepare for salary discussions using clearly labelled TeachMatchs data.

| Section / part | What it is and what a visitor can do |
| --- | --- |
| Salary search | Search a teaching role, subject, city, LGA, or state. |
| Salary results | Calculate ranges only from published, school-verified job listings that disclose monthly pay. Require at least five matching listings for the same subject, school level, and state; show smaller samples without estimating a range. |
| Pay guidance | Explain gross versus take-home pay, allowances, pay frequency, workload, probation, and contract questions. |
| Data notes | Show listing counts and update date. Clearly state that these are advertised amounts, not confirmed offers, and that TeachMatchs does not yet have teacher-reported salary data. |

**Who lands here:** Teachers comparing offers and schools setting transparent salary ranges.

## Layer 5 — Career advice and learning library

**Routes:** `/career-advice`, `/career-advice/[slug]`

**Purpose:** Publish original, practical guidance for finding a teaching role and growing a teaching career in Nigeria.

| Section / part | What it is and what a visitor can do |
| --- | --- |
| Advice index | Browse by CVs, applications, interviews, credentials, classroom practice, career changes, and pay. |
| Article pages | Read structured guides with a clear summary, steps, examples, related roles, and next actions. |
| Templates | Use original CV, cover-letter, interview, and lesson-planning examples. |
| Learning sessions | Find future webinars or local career events when TeachMatchs schedules them. |

**Initial original article set:** The first ten guides are published in the career library: becoming a teacher in Nigeria; understanding TRCN registration; building a teaching CV; writing a school application letter; preparing for a teaching interview; creating a demo lesson; finding teaching jobs by state and LGA; comparing school offers; returning to teaching after a break; and moving from classroom teaching into school leadership. The index supports keyword search and topic browsing; each guide includes practical sections and a next action, with related reading where available. TRCN guidance links directly to official registration and examination resources and reminds readers to verify current requirements. Templates and scheduled learning sessions can be added as original TeachMatchs resources when ready.

**Who lands here:** New teachers, students, career changers, and experienced teachers looking for their next role.

## Layer 6 — Signed-in teacher account

**Routes:** `/dashboard/*`

**Purpose:** Give teachers a private place to manage their profile, applications, saved jobs, alerts, messages, and interviews.

| Section / part | What it is and what a teacher can do |
| --- | --- |
| Create account and sign in | Join with supported email, Google, and phone methods; complete teacher onboarding before using account tools. |
| Teacher profile and CV | Edit name, phone, Nigeria state/LGA/town, qualification, experience, and subjects; upload a private CV. Database permissions limit profile edits to a user’s own approved fields. |
| My jobs | Track saved jobs and application status. |
| Alerts and recommendations | Review matching roles and manage notification preferences. |
| Messages and interviews | Communicate with schools and manage interview schedules. |
| Account and privacy settings | Update contact details, password, visibility, and data preferences. |

**Current account flow:** Teacher registration is a four-step process (account type, details, Nigeria location, and teaching background). Profile and CV editing is available from the dashboard. Email/password recovery now has a request-link and update-password flow through Supabase Auth. Email changes, phone OTP sign-in, data export, and account deletion need separate verified flows before launch; they are not represented as working controls yet.

**Who lands here:** Registered teachers.

## Layer 7 — Employer and school hiring tools

**Routes:** `/employers`, `/dashboard/jobs/*`, `/dashboard/applications`, `/dashboard/verification/*`

**Purpose:** Let verified schools publish roles, review applicants, communicate, and manage hiring safely.

| Section / part | What it is and what a school can do |
| --- | --- |
| Employer landing page | Explain free school accounts, verification, and the hiring process at `/employers`. |
| School registration and verification | Submit private CAC, ministry, identity, or supporting files; authorized reviewers can open a temporary private link and approve or request changes. |
| Post a job | Enter role, subject, level, location, pay, and requirements; unverified schools can save drafts while publishing remains gated. |
| Applicants | Review applicants, view CVs for applicants, message candidates, and move applications through the hiring stages. |
| Messages and interviews | Contact candidates and schedule video meetings. |
| School page and analytics | Approved schools can publish an introduction and secure website link; the dashboard summarizes roles created, live roles, and applications. |

**Verification controls:** Document storage is private and limited to the school that uploaded the file and authorized reviewers. School verification status changes are restricted to admins; public job publishing remains available only to approved schools. Schools can edit only their public description and HTTPS website link. School identity fields remain tied to the reviewed documents.

**Who lands here:** School owners, administrators, recruiters, and hiring teams.

## Layer 8 — TeachMatchs information and newsroom

**Routes:** `/about`, `/news`, `/careers`

**Purpose:** Explain TeachMatchs' mission, team, product updates, and work opportunities.

| Section / part | What it is and what a visitor can do |
| --- | --- |
| About TeachMatchs | Understand the service, who it serves, and how school verification works. |
| Updates and research | Read original product explainers and hiring guidance. Any future market data must show its source, date, and method; do not imply the current articles are independent market research. |
| Careers | See TeachMatchs roles when available. The current empty state says no roles are open and does not collect unsolicited CVs. |

**Initial newsroom articles:** “How school verification works on TeachMatchs” explains submitted documents, review outcomes, and the limits of the verified badge. “What a clear teaching job post should include” gives schools a checklist covering the role, Nigerian location, pay details, and selection steps. Both are original product guidance dated 22 November 2026; they contain no market-size or salary statistics.

**Who lands here:** Teachers, schools, journalists, partners, and job applicants.

**Current content:** The About page explains the teacher and school use cases and the limits of the verification badge. The newsroom currently has two original product/hiring explainers, not market research. The Careers page reports that there are no open TeachMatchs positions and does not collect CVs.

## Layer 9 — Help, safety, and legal information

**Routes:** `/help`, `/help/job-seekers`, `/help/employers`, `/help/article/[slug]`, `/help/contact`, `/privacy-center`, `/terms`

**Purpose:** Answer questions, support account recovery, explain safety practices, and publish transparent policies.

| Section / part | What it is and what a visitor can do |
| --- | --- |
| Help Center home | Search original TeachMatchs help articles, preview popular answers, and choose teacher or school help. |
| Teacher help | Browse topics and step-by-step guides for accounts, job search, CVs, applications, alerts, messages, and interviews. |
| School help | Browse topics and guides for verification, job posts, applicants, messages, interviews, and school profiles. |
| Help articles | Read feature-specific instructions with direct links to the matching TeachMatchs page. |
| Contact topics | Route users to account recovery, messages, profiles, applications, job search, or school help. |
| Safety guidance | Recognize recruitment scams, protect personal information, and report published school reviews. |
| Privacy and terms | Read data practices, user choices, service terms, and contact paths. |

**Current content and launch gaps:** The help experience includes searchable original articles, teacher and school directories, a guide tab, and contact-topic routing. The routing page points to existing product features; a general support request form and verified support contact are not configured. Signed-in users can report published school reviews; job, account, and school reporting flows are not available yet. Complete privacy policy and final terms still need an operational owner and verified contact details before launch. The Privacy Center explains the site's trend activity accurately and identifies that account/CV/application coverage is not yet a full policy.

**Who lands here:** Anyone with an account, privacy question, or safety concern.

## Layer 10 — Nigeria, languages, and devices

**Applies across the site.**

**Purpose:** Make every layer work for teachers and schools across Nigeria and on common devices and connections.

| Section / part | What it is and what a visitor can do |
| --- | --- |
| Nigeria locations | Search all 36 states and the FCT, LGAs, towns, and streets where supported by location data. |
| Localized content | Use Nigerian naira, Nigerian English, local school levels, and state-aware information. |
| Language | Keep English first and add other languages only when complete translations and support are ready. |
| Mobile web | Search, register, apply, and manage jobs on mobile with low-friction, accessible controls. |
| External applications | Clearly explain when an application continues on a school's own site. |

**Who lands here:** People using TeachMatchs in any Nigerian state, device, or supported language.

**Current coverage and launch gaps:** Registration, teacher profiles, and school job posts use the 36 states, FCT, and LGA data. Town/neighborhood entry works without Google; Google Places suggestions are optional and require a restricted `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`. This directory does not contain authoritative street coverage, so the UI asks users to enter their local area manually when suggestions are unavailable. The homepage hero video now waits until playback is allowed and skips downloading for reduced-motion and data-saver connections; its background color remains as a fallback. Key journeys have mobile CSS, and pay/date presentation uses Nigerian formatting. Job applications currently submit on TeachMatchs to the school shown in the listing; external application links are not supported. English (Nigeria) is the supported interface language. Validate the location dataset and test key flows on real mobile devices before launch.

## Typical journeys

- **Teacher:** homepage → search → job detail → school profile → sign up → complete CV → apply → track application.
- **New teacher:** career advice → register → add location and teaching details → save a search → receive matching roles.
- **School:** employer landing → register → verify school → post role → review applicants → message → interview.
- **Researcher:** salary or career advice → read data notes and sources → explore related school and job pages.
