'use client'

import React, { useEffect, useRef, useState } from 'react'

/* ─────────────────────────────────────────────────────────────
   FILL THESE IN. Anything left in [brackets] shows highlighted
   on the page so you can't publish it by accident.
   ───────────────────────────────────────────────────────────── */
export const SITE = {
  price: 'shown before you submit',
  reviewTime: 'after your school is verified',
  duration: 'until the closing date',
  support: 'the employer Help Centre',
}

/* ─── Shared pieces ─── */

function Fill({ v }: { v: string }) {
  return v.startsWith('[') ? (
    <mark className="rounded border border-dashed border-[#0A1F4D] bg-white px-1 text-[#0A1F4D]">{v}</mark>
  ) : (
    <>{v}</>
  )
}

function Arrow() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-[3px] motion-reduce:transform-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function Cta({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <a data-post-job href={href} className={`group inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0A1F4D] ${dark ? 'bg-[#0A1F4D] text-[#FFFFFF] hover:bg-[#06143A]' : 'bg-[#DCE7FF] text-[#0A1F4D] hover:bg-[#C5D6FF]'}`}>
      {children}
      <Arrow />
    </a>
  )
}

/* ─── Top bar (from your Conference Promo Banner) ─── */

const RING = 'focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0A1F4D]/40'

export function PromoBanner({ href }: { href: string }) {
  return (
    <aside aria-label="Announcement Banner" className="sticky z-40 w-full border-b-2 border-[#D9E2F4] bg-[#F1F5FD] px-3 py-3 shadow-md sm:px-6" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
        <div className="hidden items-center lg:flex">
          <span className="whitespace-nowrap rounded-full bg-[#DCE7FF] px-3 py-1 text-sm font-medium text-[#0A1F4D]">Hiring help for schools</span>
        </div>
        <div className="flex items-center justify-center rounded-full bg-[#0A1F4D] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFFFFF] shadow-inner sm:px-5 sm:text-sm sm:tracking-widest">TeachMatchs</div>
        <nav aria-label="School account" className="flex items-center gap-2 sm:gap-3">
          <a href="/register?type=school" className={`whitespace-nowrap rounded-full border-2 border-[#0A1F4D] bg-white px-3 py-2 text-sm font-bold text-[#0A1F4D] transition-colors hover:bg-[#0A1F4D] hover:text-white sm:px-6 sm:text-base ${RING}`}>Create account</a>
          <a data-post-job href={href} className={`group flex items-center gap-2 whitespace-nowrap rounded-full bg-[#1B4FD1] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#1B4FD1]/40 transition-colors hover:bg-[#123A9E] sm:px-7 sm:text-base ${RING}`}>
            <span>Post a job</span>
            <Arrow />
          </a>
        </nav>
      </div>
    </aside>
  )
}

/* ─── Notification: a message only, with a close button ─── */

export function LoginNotice({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div role="status" className="pointer-events-none fixed inset-x-3 z-50 flex justify-center" style={{ top: 'calc(env(safe-area-inset-top, 0px) + 5rem)' }}>
      {open && (
        <div className="tm-pop pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-2xl border-2 border-[#DCE7FF] bg-[#0B1736] py-3 pl-4 pr-2 text-white shadow-2xl">
          <svg aria-hidden="true" className="h-6 w-6 shrink-0 text-[#DCE7FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <p className="min-w-0 flex-1 font-semibold">Create a school account to save and publish a job post.</p>
          <button type="button" onClick={onClose} aria-label="Close notification" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#DCE7FF]">×</button>
        </div>
      )}
    </div>
  )
}

/* ─── Curved marquee (from your Curved Infinite Card Marquee) ─── */

export interface RoleCard { id: string; title: string; mark: string; color: string; ink: string; image?: string }

const ROLES: RoleCard[] = [
  { id: 'math', title: 'Mathematics', mark: 'π', color: '#0A1F4D', ink: '#FFFFFF' },
  { id: 'eng', title: 'English', mark: 'Aa', color: '#1B4FD1', ink: '#FFFFFF' },
  { id: 'sci', title: 'Sciences', mark: 'H₂O', color: '#123A9E', ink: '#FFFFFF' },
  { id: 'pri', title: 'Primary', mark: '123', color: '#DCE7FF', ink: '#0A1F4D' },
  { id: 'ict', title: 'Computer Studies', mark: '</>', color: '#0A1F4D', ink: '#FFFFFF' },
  { id: 'early', title: 'Early Years', mark: 'abc', color: '#1B4FD1', ink: '#FFFFFF' },
  { id: 'art', title: 'Creative Arts', mark: '♫', color: '#123A9E', ink: '#FFFFFF' },
  { id: 'lead', title: 'School Leadership', mark: '★', color: '#DCE7FF', ink: '#0A1F4D' },
]

export function CurvedMarquee({ items = ROLES, speed = 75, cardWidth = 220, cardHeight = 290, cardGap = 28, archHeight = 70, maxRotation = 12 }: {
  items?: RoleCard[]; speed?: number; cardWidth?: number; cardHeight?: number; cardGap?: number; archHeight?: number; maxRotation?: number
}) {
  const box = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const [width, setWidth] = useState(1200)

  const stride = cardWidth + cardGap
  // Repeat the set until one half is wider than the screen, so wide monitors never show a gap
  const copies = items.length ? Math.max(1, Math.ceil(width / (items.length * stride))) : 0
  const set = Array.from({ length: copies }, () => items).flat()
  const all = [...set, ...set]
  const loop = set.length * stride

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(el.offsetWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0, x = 0, last = performance.now()
    const tick = (t: number) => {
      const still = mq.matches
      if (!still && loop) x = (x - (speed * Math.max(0, t - last)) / 1000) % loop
      last = t
      if (track.current) track.current.style.transform = `translateX(${still ? 0 : x}px)`
      const mid = width / 2
      cards.current.forEach((card, i) => {
        if (!card) return
        const n = Math.max(-1, Math.min(1, ((still ? 0 : x) + i * stride + cardWidth / 2 - mid) / mid))
        card.style.transform = still ? 'none' : `translateY(${n * n * archHeight}px) rotate(${n * maxRotation}deg)`
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [speed, loop, stride, width, cardWidth, archHeight, maxRotation])

  return (
    <div ref={box} role="region" aria-label="Teaching roles schools hire for" className="relative w-full overflow-hidden pb-28 pt-10">
      <div ref={track} className="flex will-change-transform" style={{ width: loop * 2 }}>
        {all.map((item, i) => (
          <div key={i} ref={(el) => { cards.current[i] = el }} aria-hidden={i >= items.length} className="shrink-0 select-none will-change-transform" style={{ width: cardWidth, height: cardHeight, marginRight: cardGap }}>
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl p-5 shadow-xl" style={{ background: item.color, color: item.ink }}>
              {item.image && <img src={item.image} alt="" className="absolute inset-0 h-full w-full object-cover brightness-50" />}
              <span className="relative text-xs font-semibold uppercase tracking-widest" style={item.image ? { color: '#fff' } : undefined}>Now hiring?</span>
              {!item.image && <span className="tm-display relative text-center text-7xl font-bold" aria-hidden="true">{item.mark}</span>}
              <span className="tm-display relative text-xl font-bold leading-tight" style={item.image ? { color: '#fff' } : undefined}>{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Content ─── */

const WHY = [
  ['Reach people who teach', 'Your advert sits with other teaching and school roles, so the people reading it are looking for work in education.'],
  ['One clear listing', 'Subject, class level, pay, location and closing date sit in one place. Candidates can tell quickly whether they fit.'],
  ['Better applications', 'A specific post helps unsuitable applicants rule themselves out, which saves your team reading time.'],
  ['Any school role', 'Class teachers, subject specialists, heads of department, school leaders and support staff.'],
]

const CHECKLIST = [
  ['School details', 'Registered name, address, website and a short description of your school.'],
  ['A contact person', 'Name, role, official email address and phone number.'],
  ['The vacancy', 'Job title, subject, class level and number of openings.'],
  ['Contract and start date', 'Full-time, part-time, temporary or supply, and when the person should start.'],
  ['Pay and benefits', 'Salary or range, pay period, and extras such as housing, meals or training.'],
  ['Requirements', 'Qualifications, teaching registration and years of experience.'],
  ['Hiring plan', 'Closing date, interview dates and who decides.'],
]

const STEPS = [
  ['Create your school account', 'Sign up with an official school email and add your school profile.'],
  ['Fill in the job form', 'Add the role, pay, requirements and how to apply. The next section explains each field.'],
  ['Preview your post', 'Read it as a teacher would. Check spelling, dates and salary.'],
  ['Pay and submit', 'price'],
  ['Review', 'review'],
  ['Go live and receive applications', 'live'],
]

const FIELDS = [
  ['Job title', 'The role and level, in words a teacher would search for.', 'Mathematics Teacher (Senior Secondary)'],
  ['Location', 'Town or area, and whether the role is on site, hybrid or online.', 'Ikeja, Lagos. On site'],
  ['Contract', 'Type, hours and start date.', 'Full-time, starts in September'],
  ['Salary', 'A figure or honest range, with the pay period.', '₦150,000 to ₦200,000 per month'],
  ['About the role', 'Classes taught, weekly periods and other duties.', 'SS1 to SS3, about 22 periods a week, one after-school club'],
  ['Requirements', 'Separate must-haves from nice-to-haves.', 'B.Sc. (Ed.) Mathematics or equivalent, 2 years teaching'],
  ['How to apply', 'Documents needed and the closing date.', 'CV and certificates by 15 January'],
]

const WRITING = [
  ['Title', 'Teacher needed urgently!!!', 'Primary 4 Class Teacher'],
  ['Opening line', 'We are a great school looking for a great person.', 'We are a co-educational primary school in Ikeja with classes of up to 25 pupils.'],
  ['Duties', 'Teaching and any other duties assigned.', 'Teach English, Maths and Basic Science, mark weekly work and meet parents each term.'],
  ['Salary', 'Attractive salary.', '₦120,000 to ₦150,000 per month, plus lunch.'],
]

const CONTRACTS = [
  ['Full-time', 'A permanent or yearly role across the whole school week.', 'Say whether there is a probation period and how long it lasts.'],
  ['Part-time', 'Fixed days or periods each week.', 'List the exact days so candidates can plan around them.'],
  ['Temporary or cover', 'Maternity, sick leave or a gap before a permanent hire.', 'Give the start and expected end date.'],
  ['Private tutor or after-school', 'Hourly or per-session work.', 'State the rate, session length and where it happens.'],
]

const HIRING = [
  ['Sort', 'Check each application against your must-haves. Use the same list for everyone.'],
  ['Shortlist', 'Pick the strongest few and tell them the next step and date.'],
  ['Interview', 'Ask every candidate the same core questions. Include a short demonstration lesson.'],
  ['Check', 'Verify certificates and identity, and speak to referees before you offer.'],
  ['Offer', 'Put role, pay, start date and probation in writing.'],
  ['Close', 'Mark the vacancy filled and let other applicants know.'],
]

const DO = ['Verify identity, certificates and teaching registration (such as TRCN in Nigeria)', 'Ask for at least two referees, including a recent employer', 'Run the background checks the law requires for people working with children', 'Keep applicants’ documents private and use them only for hiring', 'Welcome applications from anyone who meets the requirements']
const DONT = ['Ask applicants to pay any fee to apply, interview or start', 'Limit a role by gender, ethnicity, religion or marital status where the law does not allow it', 'Advertise a job that does not exist or collect CVs for later', 'Ask for bank details or original certificates in the application', 'Promise a salary or benefit you cannot pay']

const FAQ: [string, React.ReactNode][] = [
  ['How much does it cost to post a job?', <Fill v={SITE.price} />],
  ['How long will my post stay live?', <Fill v={SITE.duration} />],
  ['How soon will my post appear?', <>Posts are checked before they appear. Expected time: <Fill v={SITE.reviewTime} />.</>],
  ['Can I edit a post after submitting it?', <>Email <Fill v={SITE.support} /> with the job title and the change you need.</>],
  ['Why should I show the salary?', 'Teachers can decide early whether the role works for them, so you spend less time on candidates who would turn down the offer.'],
  ['How long should applications stay open?', 'Two to four weeks suits most roles. Allow longer for leadership posts or hard-to-fill subjects.'],
]

/* ─── Page ─── */

const STYLES = `.tm-root{font-family:Inter,system-ui,sans-serif}.tm-display{font-family:'Space Grotesk',Inter,system-ui,sans-serif}.tm-pop{animation:tm-pop .35s ease-out}@keyframes tm-pop{from{transform:translateY(24px)}}@media (prefers-reduced-motion:reduce){.tm-pop{animation:none}}`

function Head({ tag, title, intro, id, center = false }: { tag: string; title: string; intro?: string; id: string; center?: boolean }) {
  return (
    <header className={center ? 'mx-auto max-w-4xl text-center' : 'max-w-3xl'}>
      <span className="inline-block rounded-full bg-[#DCE7FF] px-4 py-1.5 text-sm font-semibold text-[#0A1F4D]">{tag}</span>
      <h2 id={id} className="tm-display mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">{title}</h2>
      {intro && <p className={`mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl ${center ? 'mx-auto' : ''}`}>{intro}</p>}
    </header>
  )
}

function Block({ id, className, children, wide = false }: { id: string; className: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative flex scroll-mt-16 flex-col justify-center px-4 py-24 sm:px-8 sm:py-36 lg:min-h-[960px] ${className}`}>
      <div className={`relative mx-auto w-full ${wide ? 'max-w-[90rem]' : 'max-w-7xl'}`}>{children}</div>
    </section>
  )
}

const BENTO = [
  'lg:col-span-7 bg-[#0A1F4D] text-[#FFFFFF]',
  'lg:col-span-5 bg-[#DCE7FF] text-[#0A1F4D]',
  'lg:col-span-5 bg-white text-[#0B1736]',
  'lg:col-span-7 bg-[#1240AB] text-[#FFFFFF]',
]

const CONTRACT_STYLE = [
  ['#0A1F4D', '#FFFFFF', '5/5'],
  ['#DCE7FF', '#0A1F4D', '3/5'],
  ['#1B4FD1', '#FFFFFF', '↻'],
  ['#123A9E', '#FFFFFF', '1:1'],
]

const FUNNEL = ['100%', '91%', '82%', '73%', '64%', '55%']

export default function TeachMatchsPostJob({ postJobUrl = '/post-a-job/create', showBanner = true, showLoginNotice = false, signedIn = false, publicLanding = false }: { postJobUrl?: string; showBanner?: boolean; showLoginNotice?: boolean; signedIn?: boolean; publicLanding?: boolean }) {
  const [done, setDone] = useState<boolean[]>(() => CHECKLIST.map(() => false))
  const [field, setField] = useState(0)
  const [notice, setNotice] = useState(false)
  const closeNotice = React.useCallback(() => setNotice(false), [])

  useEffect(() => {
    if (!showLoginNotice || signedIn) return
    const timer = window.setTimeout(() => setNotice(true), 600)
    return () => window.clearTimeout(timer)
  }, [showLoginNotice, signedIn])

  // Visitors who are not signed in get the notification instead of the job form
  const onPostJobClick = (e: React.MouseEvent) => {
    if (publicLanding || signedIn || !(e.target as HTMLElement).closest('a[data-post-job]')) return
    e.preventDefault()
    setNotice(true)
  }
  const ready = done.filter(Boolean).length

  const stepText = (t: string) =>
    t === 'price' ? <>Cost per post: <Fill v={SITE.price} />.</> :
    t === 'review' ? <>We check the post before it appears. Expected time: <Fill v={SITE.reviewTime} />.</> :
    t === 'live' ? <>Your post stays up for <Fill v={SITE.duration} />. Close it once you hire.</> : t

  return (
    <div onClick={publicLanding ? undefined : onPostJobClick} className="tm-root overflow-x-clip bg-[#FFFFFF] text-[#0B1736]">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      {showBanner && <PromoBanner href={postJobUrl} />}
      <LoginNotice open={notice} onClose={closeNotice} />

      {/* 1. Hero: oversized headline over the arch marquee */}
      <section aria-labelledby="hero-title" className="overflow-hidden pt-10 sm:pt-14">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <span className="inline-block rounded-full bg-[#DCE7FF] px-4 py-1.5 text-sm font-semibold">For schools</span>
          <h1 id="hero-title" className="tm-display mt-5 text-4xl font-bold leading-[1.2] tracking-tight sm:text-6xl lg:text-7xl">
            Post your teaching job on <span className="block text-[#1B4FD1]">TeachMatchs</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl">Everything your school needs to write a clear vacancy, receive applications and hire the right teacher.</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a data-post-job href={postJobUrl} className={`group inline-flex items-center gap-3 rounded-full bg-[#1B4FD1] px-10 py-5 text-xl font-bold text-white shadow-xl shadow-[#1B4FD1]/40 transition-colors hover:bg-[#123A9E] ${RING}`}>
              Post a job
              <Arrow />
            </a>
            <a href="/register?type=school" className={`rounded-full border-[3px] border-[#0A1F4D] bg-white px-10 py-[1.1rem] text-xl font-bold transition-colors hover:bg-[#0A1F4D] hover:text-white ${RING}`}>Create school account</a>
          </div>
          <a href="#how-it-works" className="mt-6 inline-block text-base font-semibold underline underline-offset-4">See how it works</a>
        </div>
        <CurvedMarquee cardWidth={240} cardHeight={310} cardGap={28} archHeight={80} />
      </section>

      {/* 2. Why: bento tiles */}
      <Block id="why" className="bg-[#F1F5FD]">
        <Head id="why-title" tag="Why TeachMatchs" title="Hire for the classroom, not the whole job market" />
        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          {WHY.map(([t, d], i) => (
            <article key={t} className={`relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[2rem] p-8 sm:p-10 ${BENTO[i]}`}>
              <h3 className="tm-display relative text-3xl font-bold sm:text-4xl">{t}</h3>
              <p className="relative mt-4 max-w-md text-lg leading-relaxed">{d}</p>
            </article>
          ))}
        </div>
      </Block>

      {/* 3. Checklist: sticky progress dial beside selectable tiles */}
      <Block id="checklist" className="bg-[#FFFFFF]">
        <div className="grid gap-14 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <div className="min-w-0 self-start lg:sticky lg:top-28">
            <Head id="checklist-title" tag="Before you start" title="Have these ready" intro="Tap each item as you gather it. With all seven in hand, you can fill the form in one sitting." />
            <div className="mt-12 flex h-64 w-64 items-center justify-center rounded-full transition-all" style={{ background: `conic-gradient(#0A1F4D ${(ready / CHECKLIST.length) * 360}deg, #F1F5FD 0deg)` }}>
              <div aria-live="polite" className="flex h-48 w-48 flex-col items-center justify-center rounded-full bg-[#FFFFFF]">
                <span className="tm-display text-6xl font-bold tabular-nums">{ready}/{CHECKLIST.length}</span>
                <span className="text-sm font-semibold uppercase tracking-widest">ready</span>
              </div>
            </div>
          </div>
          <ul className="min-w-0 space-y-4">
            {CHECKLIST.map(([t, d], i) => (
              <li key={t}>
                <label className={`flex cursor-pointer items-start gap-5 rounded-3xl border-2 p-6 transition-colors sm:p-7 ${done[i] ? 'border-[#0A1F4D] bg-[#DCE7FF]' : 'border-[#D9E2F4] bg-white hover:border-[#0A1F4D]'}`}>
                  <input id={`ready-${i}`} type="checkbox" checked={done[i]} onChange={() => setDone(done.map((v, j) => (j === i ? !v : v)))} className="mt-1.5 h-6 w-6 shrink-0 accent-[#0A1F4D]" />
                  <span className="min-w-0">
                    <span className="tm-display block text-2xl font-bold">{t}</span>
                    <span className="mt-1 block text-lg">{d}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </Block>

      {/* 4. Steps: zig-zag timeline */}
      <Block id="how-it-works" className="bg-[#0A1F4D] text-[#FFFFFF]">
        <Head center id="how-it-works-title" tag="How it works" title="From sign-up to first application" />
        <ol className="relative mx-auto mt-20 max-w-5xl space-y-8 md:space-y-0">
          <span aria-hidden="true" className="absolute bottom-0 left-1/2 top-0 hidden w-1 -translate-x-1/2 rounded bg-[#DCE7FF] md:block" />
          {STEPS.map(([t, d], i) => (
            <li key={t} className={`relative md:flex md:py-5 ${i % 2 ? 'md:justify-end' : 'md:justify-start'}`}>
              <span aria-hidden="true" className="tm-display absolute left-1/2 top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#0A1F4D] bg-[#DCE7FF] text-2xl font-bold text-[#0A1F4D] md:flex">{i + 1}</span>
              <div className={`rounded-[2rem] bg-[#FFFFFF] p-8 text-[#0B1736] md:w-[43%] ${i % 2 ? '' : 'md:text-right'}`}>
                <span className="text-sm font-bold uppercase tracking-widest">Step {i + 1}</span>
                <h3 className="tm-display mt-2 text-2xl font-bold sm:text-3xl">{t}</h3>
                <p className="mt-3 text-lg leading-relaxed">{stepText(d)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>

      {/* 5. Fields: pick a field, see it on a sample listing */}
      <Block id="fields" className="bg-[#DCE7FF] [&_header>span]:bg-[#0A1F4D] [&_header>span]:text-[#FFFFFF]">
        <Head id="fields-title" tag="The job form" title="What goes in each field" intro="Pick a field to see where it appears on a sample vacancy." />
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="min-w-0 space-y-3">
            {FIELDS.map(([f, help], i) => (
              <button key={f} type="button" aria-pressed={field === i} onClick={() => setField(i)} className={`block w-full rounded-2xl p-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0A1F4D] ${field === i ? 'bg-[#0A1F4D] text-[#FFFFFF]' : 'bg-white hover:bg-white'}`}>
                <span className="tm-display block text-xl font-bold">{f}</span>
                <span className="mt-1 block">{help}</span>
              </button>
            ))}
          </div>
          <div className="min-w-0 self-start rounded-[2rem] bg-white p-5 shadow-2xl sm:p-8 lg:sticky lg:top-28">
            <p className="mb-5 text-sm font-bold uppercase tracking-widest">Sample listing</p>
            <dl className="space-y-2">
              {FIELDS.map(([f, , ex], i) => (
                <div key={f} className={`rounded-xl border-2 px-4 py-3 transition-colors ${field === i ? 'border-[#0A1F4D] bg-[#F1F5FD]' : 'border-transparent'}`}>
                  <dt className="text-xs font-semibold uppercase tracking-wider">{f}</dt>
                  <dd className={i === 0 ? 'tm-display mt-1 text-2xl font-bold sm:text-3xl' : 'mt-1 text-lg'}>{ex}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Block>

      {/* 6. Writing: marked-up draft against the rewrite */}
      <Block id="writing" className="bg-[#1240AB] text-[#FFFFFF]">
        <Head center id="writing-title" tag="Writing the advert" title="Say what a teacher needs to know" intro="Specific beats impressive. Compare the same advert written two ways." />
        <div className="mx-auto mt-20 grid max-w-6xl items-start gap-10 md:grid-cols-2">
          <article className="rounded-md bg-[#EEF2FA] p-8 text-[#465275] shadow-2xl sm:p-12">
            <h3 className="tm-display inline-block rounded border-4 border-[#0A1F4D] px-4 py-1 text-2xl font-bold uppercase text-[#0A1F4D]">Vague</h3>
            {WRITING.map(([k, weak]) => (
              <div key={k} className="mt-8 border-b border-[#C3CFEA] pb-5">
                <p className="text-xs font-bold uppercase tracking-widest">{k}</p>
                <p className="mt-2 text-xl line-through decoration-[#0A1F4D] decoration-2">{weak}</p>
              </div>
            ))}
          </article>
          <article className="rounded-md bg-white p-8 text-[#0B1736] shadow-2xl sm:p-12 md:mt-16">
            <h3 className="tm-display inline-block rounded border-4 border-[#1240AB] px-4 py-1 text-2xl font-bold uppercase text-[#1240AB]">Clear</h3>
            {WRITING.map(([k, , strong]) => (
              <div key={k} className="mt-8 border-b border-[#EEF2FA] pb-5">
                <p className="text-xs font-bold uppercase tracking-widest">{k}</p>
                <p className="mt-2 text-xl font-medium">{strong}</p>
              </div>
            ))}
          </article>
        </div>
      </Block>

      {/* 7. Contracts: tall colour columns */}
      <Block id="pay" wide className="bg-[#FFFFFF]">
        <Head center id="pay-title" tag="Contracts and pay" title="Be open about the terms" intro="Choose the contract type that matches the work, and state the pay, how often it is paid and what comes with it." />
        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTRACTS.map(([t, d, tip], i) => {
            const [bg, ink, mark] = CONTRACT_STYLE[i]
            return (
              <article key={t} className={`flex min-h-[520px] flex-col rounded-3xl px-8 pb-10 pt-14 text-center ${i % 2 ? 'lg:mt-14' : ''}`} style={{ background: bg, color: ink }}>
                <span aria-hidden="true" className="tm-display text-7xl font-bold">{mark}</span>
                <h3 className="tm-display mt-10 text-3xl font-bold leading-tight">{t}</h3>
                <p className="mt-4 text-lg">{d}</p>
                <p className="mt-auto border-t border-current pt-5 font-semibold">{tip}</p>
              </article>
            )
          })}
        </div>
      </Block>

      {/* 8. Applicants: narrowing funnel */}
      <Block id="applicants" className="bg-[#F1F5FD]">
        <Head center id="applicants-title" tag="After you post" title="Turn applications into a hire" intro="Each stage narrows the field until you have the right person." />
        <ol className="mt-20 flex flex-col items-center gap-3">
          {HIRING.map(([t, d], i) => (
            <li key={t} className={`flex w-full flex-col items-center gap-2 rounded-3xl px-6 py-7 text-center md:w-[var(--w)] md:rounded-full md:px-14 lg:flex-row lg:gap-6 lg:text-left ${i === HIRING.length - 1 ? 'bg-[#DCE7FF] text-[#0A1F4D]' : i % 2 ? 'bg-white' : 'bg-[#0A1F4D] text-[#FFFFFF]'}`} style={{ '--w': FUNNEL[i] } as React.CSSProperties}>
              <h3 className="tm-display shrink-0 text-3xl font-bold lg:w-44">{t}</h3>
              <p className="min-w-0 text-lg leading-snug">{d}</p>
            </li>
          ))}
        </ol>
      </Block>

      {/* 9. Rules: full-bleed split screen */}
      <section id="rules" aria-labelledby="rules-title">
        <div className="bg-[#0B1736] px-4 py-24 text-[#FFFFFF] sm:py-32">
          <Head center id="rules-title" tag="Safety and fairness" title="Protect pupils and applicants" intro="Every school that posts should follow these." />
        </div>
        <div className="grid lg:grid-cols-2">
          {([['Do', DO, '✓', '#1240AB'], ['Don’t', DONT, '✕', '#0A1F4D']] as const).map(([h, list, icon, c]) => (
            <div key={h} className="px-6 py-20 text-white sm:px-16 sm:py-28" style={{ background: c }}>
              <div className="mx-auto max-w-xl">
                <h3 className="tm-display text-7xl font-bold sm:text-8xl">{h}</h3>
                <ul className="mt-12">
                  {list.map((x) => (
                    <li key={x} className="flex gap-5 border-t border-white py-6 text-xl leading-snug">
                      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg font-bold" style={{ color: c }}>{icon}</span>
                      <span className="min-w-0">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. FAQ + closing arch */}
      <Block id="faq" className="bg-[#FFFFFF]">
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div className="min-w-0 self-start lg:sticky lg:top-28">
            <Head id="faq-title" tag="Questions" title="What schools ask" />
          </div>
          <div className="min-w-0 space-y-4">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group rounded-3xl border-2 border-[#D9E2F4] bg-white p-6 open:border-[#0A1F4D] sm:p-8">
                <summary className="tm-display flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold sm:text-2xl">
                  {q}<span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCE7FF] text-2xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-lg leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="mt-28 rounded-3xl bg-[#0A1F4D] px-6 py-24 text-center text-[#FFFFFF]">
          <h3 className="tm-display mx-auto max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">Your next teacher could apply this week</h3>
          <p className="mx-auto mt-6 max-w-xl text-xl">Gather your details, write a clear advert and post it. Need help? <Fill v={SITE.support} /></p>
          <div className="mt-10"><Cta href={postJobUrl}>Post a job</Cta></div>
        </div>
      </Block>
    </div>
  )
}
