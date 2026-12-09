'use client'

import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import { CurvedMarquee, LoginNotice, PromoBanner } from './teachmatchs-post-job-reference'

/* FILL THESE IN. Anything left in [brackets] shows highlighted on the page. */
export const ABOUT = {
  year: '2026',
  city: 'Nigeria',
  email: 'our Help Centre',
}

function Fill({ v }: { v: string }) {
  return v.startsWith('[') ? <mark className="rounded border border-dashed border-[#0A1F4D] bg-white px-1 text-[#0A1F4D]">{v}</mark> : <>{v}</>
}

/* Headline */
function Title({ id, children, light = false, as: As = 'h2' }: { id: string; children: string; light?: boolean; as?: 'h1' | 'h2' }) {
  return (
    <As id={id} className={`tm-display ab-title text-[clamp(2.5rem,6.5vw,5rem)] font-bold leading-[1.08] ${light ? 'text-white' : 'text-[#0A1F4D]'}`}>
      {children}
    </As>
  )
}

/* Wavy moving ribbon */
function Ribbon({ words, fill = '#1B4FD1', ink = '#FFFFFF', reverse = false }: { words: string[]; fill?: string; ink?: string; reverse?: boolean }) {
  const id = 'wave' + useId().replace(/:/g, '')
  const text = useRef<SVGTextElement>(null)
  const run = useRef<SVGTextPathElement>(null)
  const phrase = words.map((w) => `${w.toUpperCase()} • `).join('')
  const REPEAT = 8
  // gentle S-curves from well left of the view to well right of it
  const d = 'M-240 90 Q -120 30 0 90 T 240 90 T 480 90 T 720 90 T 960 90 T 1200 90 T 1440 90 T 1680 90'

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0, offset = 0, last = performance.now()
    const tick = (t: number) => {
      const unit = (text.current?.getComputedTextLength() ?? 0) / REPEAT
      if (unit && !still.matches) offset = (offset + (Math.max(0, t - last) / 1000) * 60) % unit
      last = t
      run.current?.setAttribute('startOffset', String(reverse ? offset - unit : -offset))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reverse])

  return (
    <div className="relative flex w-full justify-center overflow-hidden" aria-label={words.join(', ')} role="img">
      <svg viewBox="0 0 1440 180" className="h-auto w-full min-w-[960px] shrink-0" aria-hidden="true">
        <path id={id} d={d} fill="none" stroke={fill} strokeWidth="64" />
        <text ref={text} fill={ink} fontSize="21" letterSpacing="2" className="tm-display font-bold" dominantBaseline="central">
          <textPath ref={run} href={`#${id}`}>{phrase.repeat(REPEAT)}</textPath>
        </text>
      </svg>
    </div>
  )
}

const PROBLEM = [
  { who: 'For schools', head: 'The right teacher is hard to find', bg: '#1B4FD1', points: ['Adverts get lost among jobs that have nothing to do with education', 'Many applications do not match the subject or class level', 'A vacant class cannot wait for a long search'] },
  { who: 'For teachers', head: 'Good jobs are hard to judge', bg: '#0A1F4D', points: ['Adverts often leave out pay, class level or start date', 'Roles are scattered across chats, notice boards and websites', 'It is hard to tell which openings are real'] },
]

const VALUES = [
  ['Clear', 'Every job should say what it is, where it is and what it pays.'],
  ['Fair', 'People are judged on whether they can do the job.'],
  ['Safe', 'Children come first, so checks matter before anyone is hired.'],
  ['Free to apply', 'Nobody should ask a teacher to pay for an interview or an offer.'],
  ['Respectful', 'Applicants deserve an answer, including when it is no.'],
  ['Simple', 'Posting a job or applying for one should not need a manual.'],
]

const PATHS = {
  schools: [['Create your account', 'Sign up with your work email and add your school.'], ['Post the job', 'Describe the role, class level, pay and closing date.'], ['Review applications', 'Compare each applicant with your must-haves.'], ['Hire', 'Interview, check references and make a written offer.']],
  teachers: [['Create your profile', 'Add your subjects, class levels, experience and location.'], ['Find jobs', 'Look for openings that fit what you teach and where.'], ['Apply', 'Send your CV and certificates for the roles you want.'], ['Start teaching', 'Attend the interview, accept the offer and meet your class.']],
}

export default function TeachMatchsAbout({ postJobUrl = '/post-a-job', findJobsUrl = '/jobs', signedIn = false }: { postJobUrl?: string; findJobsUrl?: string; signedIn?: boolean }) {
  const [notice, setNotice] = useState(false)
  const [who, setWho] = useState<'schools' | 'teachers'>('schools')
  const close = useCallback(() => setNotice(false), [])
  const onClick = (e: React.MouseEvent) => {
    if (signedIn || !(e.target as HTMLElement).closest(`a[href="${postJobUrl}"]`)) return
    e.preventDefault()
    setNotice(true)
  }

  return (
    <div onClick={onClick} className="tm-root overflow-x-clip bg-[#FFFFFF] text-[#0B1736]">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <PromoBanner href={postJobUrl} />
      <LoginNotice open={notice} onClose={close} />

      {/* 1. Our story: centred headline over a wavy ribbon */}
      <section id="story" aria-labelledby="story-title" className="scroll-mt-16 pt-20 text-center sm:pt-32">
        <div className="mx-auto max-w-4xl px-5">
          <Title as="h1" id="story-title">Our story</Title>
          <p className="tm-display font-bold mt-8 text-2xl leading-tight text-[#1B4FD1] sm:text-4xl">Helping schools and teachers find each other</p>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed sm:text-2xl">
            TeachMatchs started in <Fill v={ABOUT.year} /> in <Fill v={ABOUT.city} /> with a simple problem. Schools needed good teachers, good teachers needed the right schools, and the two kept missing each other. So we set out to build one place made for teaching jobs, where a school can say exactly what it needs and a teacher can see exactly what is on offer.
          </p>
        </div>
        <div className="mt-14 sm:mt-20"><Ribbon words={['Teaching jobs', 'Clear adverts', 'Fair hiring', 'Safer schools']} /></div>
      </section>

      {/* 2. The problem: two facing halves */}
      <section id="problem" aria-labelledby="problem-title" className="scroll-mt-16 px-5 py-24 sm:py-32">
        <div className="text-center"><Title id="problem-title">Why we exist</Title></div>
        <div className="relative mx-auto mt-16 grid max-w-6xl gap-6 lg:grid-cols-2 lg:gap-0">
          {PROBLEM.map((p, i) => (
            <article key={p.who} className={`p-8 text-white sm:p-14 ${i === 0 ? 'rounded-[2.5rem] lg:rounded-r-none' : 'rounded-[2.5rem] lg:mt-16 lg:rounded-l-none'}`} style={{ background: p.bg }}>
              <span className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#0B1736]">{p.who}</span>
              <h3 className="tm-display mt-6 text-3xl font-bold leading-tight sm:text-4xl">{p.head}</h3>
              <ul className="mt-8 space-y-5">
                {p.points.map((x) => (
                  <li key={x} className="flex gap-4 border-t-2 border-white pt-5 text-lg"><span aria-hidden="true" className="font-bold">→</span><span className="min-w-0">{x}</span></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Mission and vision: two panels */}
      <section id="mission" aria-labelledby="mission-title" className="scroll-mt-16 bg-[#0A1F4D] px-5 py-24 text-white sm:py-32">
        <div className="text-center"><Title light id="mission-title">Where we're going</Title></div>
        <div className="mx-auto mt-16 grid max-w-6xl gap-6 lg:grid-cols-2">
          {[['Our mission', 'Make it quick and fair for every school to hire a teacher who fits.', 'bg-white text-[#0A1F4D]'], ['Our vision', 'A good teacher in front of every class, and a good school behind every teacher.', 'bg-[#1B4FD1] text-white']].map(([h, t, c]) => (
            <div key={h} className={`flex min-h-[360px] flex-col justify-between rounded-3xl p-10 sm:p-14 ${c}`}>
              <h3 className="tm-display text-lg font-bold uppercase tracking-widest">{h}</h3>
              <p className="tm-display mt-10 text-3xl font-bold leading-snug sm:text-4xl">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Values: ruled grid */}
      <section id="values" aria-labelledby="values-title" className="scroll-mt-16 px-5 py-24 sm:py-32">
        <div className="text-center">
          <Title id="values-title">What we stand for</Title>
          <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl">Six rules we want every school and teacher on TeachMatchs to share.</p>
        </div>
        <ul className="mx-auto mt-16 grid max-w-6xl gap-px overflow-hidden rounded-3xl border border-[#D9E2F4] bg-[#D9E2F4] sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map(([h, t], i) => (
            <li key={h} className="min-h-[240px] bg-white p-10 transition-colors hover:bg-[#F1F5FD]">
              <span className="tm-display text-base font-bold tabular-nums text-[#1B4FD1]">0{i + 1}</span>
              <h3 className="tm-display mt-8 text-3xl font-bold text-[#0A1F4D]">{h}</h3>
              <p className="mt-4 text-lg leading-relaxed text-[#465275]">{t}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. How matching works: switch between two journeys */}
      <section id="how" aria-labelledby="how-title" className="scroll-mt-16 bg-[#F1F5FD] px-5 py-24 sm:py-32">
        <div className="text-center">
          <Title id="how-title">How we match</Title>
          <div role="group" aria-label="Choose who you are" className="mt-10 inline-flex rounded-full border border-[#C3CFEA] bg-white p-1">
            {(['schools', 'teachers'] as const).map((k) => (
              <button key={k} type="button" aria-pressed={who === k} onClick={() => setWho(k)} className={`rounded-full px-6 py-3 text-lg font-bold focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#1B4FD1] sm:px-10 ${who === k ? 'bg-[#1B4FD1] text-white' : 'text-[#0B1736]'}`}>
                {k === 'schools' ? 'Schools' : 'Teachers'}
              </button>
            ))}
          </div>
        </div>
        <ol className="relative mx-auto mt-16 grid max-w-6xl gap-8 lg:grid-cols-4 lg:gap-5">
          <span aria-hidden="true" className="absolute left-[12%] right-[12%] top-10 hidden border-t-4 border-dashed border-[#0A1F4D] lg:block" />
          {PATHS[who].map(([h, t], i) => (
            <li key={h} className="relative flex flex-col items-center text-center">
              <span className="tm-display font-bold flex h-20 w-20 items-center justify-center rounded-full bg-[#1B4FD1] text-2xl text-white">{i + 1}</span>
              <div className="mt-5 w-full flex-1 rounded-3xl bg-white p-7">
                <h3 className="tm-display text-2xl font-bold">{h}</h3>
                <p className="mt-3 text-lg leading-snug">{t}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. Who we serve: your curved card marquee */}
      <section id="serve" aria-labelledby="serve-title" className="scroll-mt-16 overflow-hidden pt-24 sm:pt-32">
        <div className="px-5 text-center">
          <Title id="serve-title">Who we serve</Title>
          <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl">Nursery, primary and secondary schools, and the teachers, leaders and support staff who run their classrooms.</p>
        </div>
        <CurvedMarquee cardWidth={260} cardHeight={340} />
      </section>

      {/* 7. Join us: double ribbon and two doors */}
      <section id="join" aria-labelledby="join-title" className="scroll-mt-16 bg-[#0A1F4D] pb-24 text-white sm:pb-32">
        <div className="bg-[#FFFFFF]"><Ribbon words={['Post a job', 'Find a school', 'Meet your match']} fill="#0A1F4D" reverse /></div>
        <div className="px-5 pt-20 text-center">
          <Title light id="join-title">Join us</Title>
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            {[['I run a school', 'Tell us who you need.', 'Post a job', postJobUrl, 'bg-[#1B4FD1] text-white'], ['I am a teacher', 'Find a school that fits you.', 'Find jobs', findJobsUrl, 'bg-white text-[#0A1F4D]']].map(([h, t, cta, href, btn], i) => (
              <div key={h} className={`flex flex-col items-center rounded-3xl px-8 py-16 ${i ? 'bg-[#1B4FD1] text-white' : 'bg-white text-[#0A1F4D]'}`}>
                <h3 className="tm-display font-bold text-3xl sm:text-4xl">{h}</h3>
                <p className="mt-4 text-xl">{t}</p>
                <a href={href} className={`mt-8 rounded-full px-10 py-4 text-lg font-bold focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#0A1F4D] ${btn}`}>{cta} →</a>
              </div>
            ))}
          </div>
          <p className="mt-14 text-lg">Questions? Visit <a className="underline underline-offset-4" href="/help">the Help Centre</a>.</p>
        </div>
      </section>
    </div>
  )
}

const STYLES = `.tm-root{font-family:Inter,system-ui,sans-serif}.tm-display{font-family:'Space Grotesk',Inter,system-ui,sans-serif}.ab-title{letter-spacing:-.02em;text-wrap:balance}.tm-pop{animation:tm-pop .35s ease-out}@keyframes tm-pop{from{transform:translateY(-24px)}}@media (prefers-reduced-motion:reduce){.tm-pop{animation:none}}`
