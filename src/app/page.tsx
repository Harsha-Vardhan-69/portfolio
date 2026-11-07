import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { HomeHeroSummary } from '@/components/home/home-hero-summary'
import { HomeProofSections } from '@/components/home/home-proof-sections'
import {
  IconUser,
  IconRocket,
  IconResume,
  IconContact,
} from '@/components/ui/icons'

import { homeHero, navigationCards, homeCTA } from '@/data/portfolio-info'

const iconMap: Record<string, React.ReactNode> = {
  User: <IconUser />,
  Rocket: <IconRocket />,
  Resume: <IconResume />,
  Contact: <IconContact />,
}

export default function Home() {
  return (
    <main className="min-h-screen" id="main-content" role="main">
      <Section className="relative overflow-visible pt-10 pb-20 md:pt-16 md:pb-28" aria-labelledby="hero-heading">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <ScrollReveal y={24} scale={0.98} className="space-y-8">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary-700 dark:text-primary-300">
                QA Engineering Portfolio
              </p>
              <h1
                id="hero-heading"
                className="max-w-4xl text-5xl font-bold tracking-[-0.055em] text-slate-950 dark:text-slate-100 md:text-7xl lg:text-[5.25rem] lg:leading-[0.95]"
              >
                {homeHero.title}
                <span className="block text-primary-700 dark:text-primary-300">{homeHero.subtitle}</span>
              </h1>

              <HomeHeroSummary />

              <div
                className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center"
                role="group"
                aria-label="Primary actions"
              >
                <Link
                  href="/contact"
                  className="premium-press w-full rounded-xl bg-primary-600 px-7 py-4 text-center text-base font-bold text-white shadow-glow transition-all duration-300 hover:bg-primary-700 hover:shadow-glow-lg focus-interactive sm:w-auto"
                  aria-label="Contact Harsha for software testing services"
                >
                  Get In Touch
                </Link>
                <Link
                  href="/resume"
                  className="premium-press w-full rounded-xl border border-sky-300/50 bg-white/70 px-7 py-4 text-center text-base font-bold text-primary-700 transition-all duration-300 hover:border-primary-500 hover:bg-primary-50 focus-interactive dark:border-sky-300/20 dark:bg-white/5 dark:text-primary-300 dark:hover:bg-primary-400/10 sm:w-auto"
                  aria-label="View Harsha's resume"
                >
                  View Resume
                </Link>
              </div>

              <div className="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="h-px w-10 bg-primary-500/70" aria-hidden="true" />
                Automation, API validation, and release confidence
              </div>
            </ScrollReveal>

            <ScrollReveal y={24} scale={0.98} delay={0.08} className="relative">
              <div className="absolute -inset-3 rounded-[1.5rem] bg-primary-400/10 blur-2xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-2xl border border-sky-300/15 bg-[#0b1a29]/90 p-6 shadow-[0_24px_70px_-32px_rgba(0,0,0,0.9)] md:p-8">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(125,211,252,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.06)_1px,transparent_1px)] bg-[size:28px_28px]" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center justify-between border-b border-sky-300/10 pb-5">
                    <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-primary-300">Release signal</p>
                    <span className="flex items-center gap-2 text-xs font-semibold text-sky-100"><span className="h-2 w-2 rounded-full bg-primary-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />Active</span>
                  </div>
                  <div className="space-y-5 py-7">
                    {['Automation coverage', 'API contract confidence', 'Release readiness'].map((signal, index) => (
                      <div key={signal} className="grid grid-cols-[1fr_auto] items-center gap-4">
                        <span className="text-sm font-semibold text-slate-200">{signal}</span>
                        <span className="font-mono text-xs text-primary-300">0{index + 1}</span>
                        <div className="col-span-2 h-px bg-sky-100/10"><div className={`h-px bg-primary-400 ${index === 0 ? 'w-[88%]' : index === 1 ? 'w-[74%]' : 'w-[92%]'}`} /></div>
                      </div>
                    ))}
                  </div>
                  <p className="border-t border-sky-300/10 pt-5 text-sm leading-relaxed text-slate-400">Quality work is clear, repeatable, and ready for the next release.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      <HomeProofSections />

      <Section className="py-20 md:py-32" aria-labelledby="explore-heading">
        <Container>
          <ScrollReveal y={30} scale={0.98} className="text-center mb-16">
            <h2
              id="explore-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6 font-serif"
            >
              Explore The Full Portfolio
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Go deeper into my background, projects, resume, and the best way to get in touch.
            </p>
          </ScrollReveal>

          <nav
            className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
            role="navigation"
            aria-labelledby="explore-heading"
          >
            {navigationCards.map((card, index) => {
              return (
                <ScrollReveal 
                  key={card.href} 
                  className="group h-full"
                  y={26} 
                  delay={index * 0.05} 
                  scale={0.96}
                >
                  <Link
                    href={card.href}
                    className="block h-full focus-interactive rounded-[2rem]"
                    aria-label={`Navigate to ${card.title}: ${card.description}`}
                  >
                    <div className="relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[2rem] bg-white p-7 shadow-soft transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-xl group-hover:ring-2 group-hover:ring-primary-500/20 dark:bg-gray-900 dark:group-hover:ring-primary-400/25">
                      <div className={`absolute inset-0 bg-gradient-to-br ${card.surface} opacity-70 transition-opacity duration-500 group-hover:opacity-100`} aria-hidden="true"></div>
                      <div
                        className={`absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gradient-to-br ${card.color} opacity-15 blur-3xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-25`}
                        aria-hidden="true"
                      />

                      <div className="relative z-10 flex h-full flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className={`text-xs font-bold uppercase tracking-[0.24em] ${card.accent}`}>
                              {card.eyebrow}
                            </p>
                          </div>
                          <div className={`rounded-2xl border border-white/60 bg-white/80 p-3 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 ${card.accent}`}>
                            <div
                              className="transform transition-transform duration-300 group-hover:scale-110"
                              aria-hidden="true"
                            >
                              {iconMap[card.icon]}
                            </div>
                          </div>
                        </div>

                        <div className="mt-7 flex-grow space-y-3">
                          <h3 className="font-bold text-xl text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300 leading-tight">
                            {card.title}
                          </h3>
                          <p className="max-w-[18ch] text-sm text-gray-600 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                            {card.description}
                          </p>
                        </div>

                        <div className="mt-7 flex items-center justify-between border-t border-gray-200/70 pt-5 text-sm dark:border-white/10">
                          <span className={`font-semibold ${card.accent}`}>Explore section</span>
                          <div
                            className="transform transition-all duration-300 group-hover:translate-x-1"
                            aria-hidden="true"
                          >
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-600 shadow-glow">
                              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </nav>
        </Container>
      </Section>
      <Section className="py-24 bg-gray-50 dark:bg-gray-900/50 text-center relative overflow-hidden" aria-labelledby="cta-heading">
        <Container>
          <ScrollReveal y={24} scale={0.97} className="relative z-10">
            <h2
              id="cta-heading"
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6 font-serif"
            >
              {homeCTA.title}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              {homeCTA.description}
            </p>
            <Link
              href="/contact"
              className="premium-press inline-flex items-center justify-center rounded-full bg-primary-600 px-10 py-5 text-lg font-bold text-white transition-all duration-300 hover:bg-primary-700 hover:scale-105 shadow-glow hover:shadow-glow-lg focus-interactive"
              aria-label="Get in touch to discuss QA services"
            >
              {homeCTA.buttonText}
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </ScrollReveal>
        </Container>
      </Section>

    </main>
  )
}
