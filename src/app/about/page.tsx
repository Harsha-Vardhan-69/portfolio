import Link from 'next/link'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { SiteLogo } from '@/components/layout/site-logo'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

import {
  aboutAccomplishments as accomplishments,
  aboutFocusAreas as focusAreas,
  aboutHighlights as highlights,
  aboutSkills as skills,
  aboutTimeline as timeline,
} from '@/data/portfolio-info'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Harsha Vardhan Vallabhaneni, a QA Engineer focused on automation, API testing, insurance-domain workflows, and enterprise quality delivery.',
  openGraph: {
    title: 'About | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'Background, skills, certifications, and career journey in QA automation, API testing, and enterprise software quality.',
  },
  twitter: {
    title: 'About | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'Background, skills, certifications, and career journey in QA automation, API testing, and enterprise software quality.',
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen" id="main-content">
      <Section className="relative overflow-visible pt-10 pb-20 md:pt-16 md:pb-28">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center relative z-10">
            <div className="space-y-10">
              <div className="space-y-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                  QA Snapshot
                </p>
                <h1 className="text-5xl font-bold tracking-[-0.055em] text-slate-950 dark:text-slate-100 md:text-7xl lg:leading-[0.95]">
                  Quality Engineer 
                </h1>
              </div>

              <div className="space-y-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300 max-w-2xl">
                <p>
                  I am a Software QA Engineer working in the insurance domain at Cognizant since September 2023, with hands-on experience across policy lifecycle workflows, vendor integration APIs, and authentication systems.
                </p>
                <p>
                  My work spans manual testing, API validation, backend data checks, and Selenium automation using Selenium WebDriver, Java, TestNG, SOAP UI, and SQL.
                </p>
                <p>
                  I focus on end-to-end validation, reliable regression coverage, defect lifecycle management, and clear release-readiness communication during Agile delivery cycles.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {highlights.map((item, index) => (
                  <ScrollReveal key={item.label} delay={index * 0.05} y={26} scale={0.96}>
                    <article className="flex min-h-[140px] flex-col justify-center rounded-2xl border border-sky-300/10 bg-white p-8 shadow-[0_18px_50px_-38px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 dark:bg-[#0b1725] dark:hover:border-primary-400/30">
                      <p className="text-4xl font-bold text-primary-600 dark:text-primary-400">{item.value}</p>
                      <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-300 leading-relaxed">
                        {item.label}
                      </p>
                    </article>
                  </ScrollReveal>
                ))}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row pt-4">
                <Link
                  href="/projects"
                  className="premium-press inline-flex items-center justify-center rounded-full bg-primary-600 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-primary-700 hover:scale-105 shadow-glow focus-interactive"
                >
                  View case studies
                </Link>
                <Link
                  href="/contact"
                  className="premium-press inline-flex items-center justify-center rounded-full bg-white dark:bg-gray-900 border-2 border-primary-600 px-8 py-4 text-sm font-bold text-primary-700 transition-all duration-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:scale-105 focus-interactive"
                >
                  Contact me
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <ScrollReveal className="w-full max-w-2xl" y={36}>
            <div className="overflow-hidden rounded-2xl border border-sky-300/15 bg-white p-6 shadow-[0_24px_70px_-42px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 dark:bg-[#0b1725] dark:hover:border-primary-400/30">
                  <div className="grid gap-6">
                    <div className="rounded-2xl bg-gray-50 p-6 transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/15 dark:bg-gray-800/40 dark:hover:ring-primary-400/20">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                            Current Role
                          </p>
                          <p className="mt-3 text-xl font-bold text-gray-900 dark:text-gray-100">Programmer Analyst</p>
                        </div>
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white dark:bg-gray-900 p-2 shadow-sm">
                          <SiteLogo size={36} priority className="h-full w-full object-contain" />
                        </div>
                      </div>

                      <div className="mt-6 space-y-4 text-sm">
                        <div>
                          <p className="font-bold text-gray-900 dark:text-gray-100">Cognizant Technology Solutions</p>
                          <p className="mt-1 text-gray-600 dark:text-gray-300 leading-relaxed">
                            Supporting The Hanover Insurance Group on workflow quality, API validation, and release confidence.
                          </p>
                          <ul className="mt-4 space-y-2">
                            {timeline[0].achievements.slice(0, 3).map((item, idx) => (
                              <li key={idx} className="text-xs text-gray-500 dark:text-gray-300 flex items-start gap-2">
                                <span className="mt-1.5 h-1 w-1 rounded-full bg-primary-500 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl bg-white dark:bg-gray-900 p-4 shadow-sm">
                          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                            Delivery Focus
                          </p>
                          <p className="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">
                            Enterprise insurance platforms with a mix of UI, API, and backend validation across agile release cycles.
                          </p>
                        </div>

                      </div>
                    </div>

                    <div className="space-y-5 rounded-2xl bg-gray-50 p-6 transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/15 dark:bg-gray-800/40 dark:hover:ring-primary-400/20">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                          Core Strengths
                        </p>
                        <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight">What I bring to QA teams</h2>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {highlights.slice(0, 4).map((item) => (
                          <div key={item.label} className="rounded-xl bg-white dark:bg-gray-900 p-4 shadow-sm">
                            <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{item.value}</p>
                            <p className="mt-1 text-xs font-bold uppercase tracking-tight text-gray-500 dark:text-gray-300 leading-normal">
                              {item.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                          Focus Areas
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {focusAreas.map((item) => (
                            <span
                              key={item}
                              className="rounded-lg bg-white dark:bg-gray-900 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-300 shadow-sm"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50 py-16 dark:bg-[#08131f]/70">
        <Container>
          <SectionHeading
            title="Skills and Expertise"
            description="Core technical areas and proficiency levels."
            titleClassName="text-3xl md:text-4xl"
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {skills.map((category, index) => (
              <ScrollReveal key={category.category} delay={index * 0.06} y={34} scale={0.92}>
                <div className="rounded-2xl bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                  <h3 className="mb-6 text-xl font-bold text-gray-900 dark:text-gray-100 leading-tight">
                    {category.category}
                  </h3>
                  <div className="space-y-4">
                    {category.items.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-2 flex justify-between">
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                            {skill.name}
                          </span>
                          <span className="text-xs font-bold text-gray-500 dark:text-gray-300">{skill.level}%</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800">
                          <div
                            className="h-2 rounded-full bg-primary-600 dark:bg-primary-500"
                            style={{ width: `${skill.level}%` }}
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-16">
        <Container>
          <SectionHeading
            title="Career Journey"
            description="Key milestones across roles and teams."
            titleClassName="text-3xl md:text-4xl"
            className="mb-12"
          />

          <div className="mx-auto max-w-4xl space-y-8">
            {timeline.map((item, index) => (
              <ScrollReveal key={item.year} delay={index * 0.08} y={36} scale={0.93}>
                <div className="rounded-2xl bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="rounded-lg bg-primary-50 dark:bg-primary-900/30 px-3 py-1 text-xs font-bold text-primary-700 dark:text-primary-300">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 leading-tight">{item.title}</h3>
                  </div>
                  <p className="mb-4 text-primary-600 dark:text-primary-400 font-bold uppercase tracking-wider text-xs">{item.company}</p>
                  <p className="mb-6 text-gray-600 dark:text-gray-300 leading-relaxed">{item.description}</p>
                  <ul className="space-y-3">
                    {item.achievements.map((achievement) => (
                      <li key={achievement} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-500" aria-hidden="true"></span>
                        <span className="leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50 py-16 dark:bg-[#08131f]/70">
        <Container>
          <SectionHeading
            title="Accomplishments"
            description="Resume-backed recognition and delivery outcomes from recent QA work."
            titleClassName="text-3xl md:text-4xl"
            className="mb-12"
          />

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            {accomplishments.map((cert, index) => (
              <ScrollReveal key={cert} delay={index * 0.06} y={28} scale={0.94}>
                <div className="flex items-start gap-4 rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-soft">
                  <ScrollReveal delay={0.04}>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                      <span className="text-[10px] font-bold uppercase tracking-wider">QA</span>
                    </div>
                  </ScrollReveal>
                  <span className="font-bold text-gray-900 dark:text-gray-100 leading-relaxed">{cert}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  )
}
