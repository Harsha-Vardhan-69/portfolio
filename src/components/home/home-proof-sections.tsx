import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { cn } from '@/lib/utils'
import { impactMetrics, featuredCaseStudies, coreCapabilities, availabilityData } from '@/data/portfolio-info'

export function HomeProofSections() {
  return (
    <>
      <Section className="pt-0 pb-12 md:pb-16" aria-labelledby="impact-heading">
        <Container>
          <ScrollReveal y={26} scale={0.98} className="mb-8 text-center">
            <p
              id="impact-heading"
              className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400"
            >
              Evidence First
            </p>
          </ScrollReveal>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {impactMetrics.map((metric, index) => (
              <ScrollReveal key={metric.label} y={22} delay={index * 0.05} scale={0.96}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-sky-300/10 bg-white p-6 shadow-[0_18px_50px_-38px_rgba(0,0,0,0.8)] transition-colors duration-300 dark:bg-[#0b1725] dark:hover:border-primary-400/30 dark:hover:bg-[#0d1d2d] md:p-8">
                  <div className={`absolute inset-0 bg-gradient-to-br ${metric.surface} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} aria-hidden="true" />
                  <div className={`absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r ${metric.surface} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} aria-hidden="true" />

                  <div className="relative z-10 flex flex-col h-full">
                    <p className={`origin-left text-4xl font-bold transition-transform duration-500 group-hover:scale-105 md:text-5xl ${metric.accent}`}>{metric.value}</p>
                    <p className={cn("mt-5 text-xs font-bold uppercase tracking-[0.24em]", metric.accent)}>
                      Outcome
                    </p>
                    <p className="mt-4 text-lg font-bold text-gray-900 dark:text-gray-100 leading-tight group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors duration-300">{metric.label}</p>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300 flex-1">{metric.context}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-16">
        <Container>
          <SectionHeading
            title="Featured QA Wins"
            description="Representative work that shows depth across authentication, integration, and enterprise modernization."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCaseStudies.map((study, index) => (
              <ScrollReveal key={study.title} className="h-full" y={24} delay={index * 0.06} scale={0.96}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-sky-300/10 bg-white p-7 shadow-[0_18px_50px_-38px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 dark:bg-[#0b1725] dark:hover:border-primary-400/30 md:p-8">
                  <div className={`absolute inset-0 bg-gradient-to-br ${study.surface} opacity-80 transition-opacity duration-500 group-hover:opacity-100`} aria-hidden="true" />
                  <div className="flex items-center justify-between gap-3">
                    <span className={`relative z-10 inline-flex rounded-full border border-white/60 bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 ${study.accent}`}>
                      {study.eyebrow}
                    </span>
                    <span className={cn("relative z-10 text-xs font-bold uppercase tracking-[0.1em]", study.accent)}>Case Study</span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="mt-6 text-2xl font-bold text-gray-900 dark:text-gray-100">{study.title}</h3>
                    <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-300 flex-1">{study.summary}</p>
                  </div>

                  <div className="relative z-10 mt-8 border-l-2 border-primary-400/70 bg-slate-950/5 p-5 dark:bg-white/[0.04]">
                    <p className={`text-xs font-bold uppercase tracking-[0.2em] ${study.accent}`}>
                      Result
                    </p>
                    <p className="mt-3 text-base font-semibold leading-relaxed text-gray-900 dark:text-gray-100">
                      {study.outcome}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                    {study.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-gray-200/70 bg-white/75 px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal y={24} scale={0.98} className="mt-10 text-center">
            <Link
              href="/projects"
              className="premium-press inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-8 py-4 text-base md:px-5 md:py-3 md:text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300 dark:hover:bg-primary-900/50 focus-interactive"
            >
              Explore the full project library
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
              </svg>
            </Link>
          </ScrollReveal>
        </Container>
      </Section>

      <Section className="bg-slate-50 py-16 dark:bg-[#08131f]/70">
        <Container>
          <SectionHeading
            title="How I Add Value"
            description="The combination of QA depth, automation discipline, and delivery communication I bring to teams."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {coreCapabilities.map((capability, index) => (
              <ScrollReveal key={capability.title} y={24} delay={index * 0.06} scale={0.96}>
                <article className="group relative overflow-hidden rounded-2xl border border-sky-300/10 bg-white p-7 shadow-[0_18px_50px_-38px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 dark:bg-[#0b1725] dark:hover:border-primary-400/30">
                  <div className={`absolute inset-0 bg-gradient-to-br ${capability.surface} opacity-80 transition-opacity duration-500 group-hover:opacity-100`} aria-hidden="true" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="relative z-10">
                      <p className={`text-xs font-bold uppercase tracking-[0.2em] ${capability.accent}`}>
                        Capability {index + 1}
                      </p>
                      <h3 className="mt-3 text-2xl font-bold text-gray-900 dark:text-gray-100">{capability.title}</h3>
                    </div>
                    <div className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/70 bg-white/85 text-sm font-bold shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 ${capability.accent}`}>
                      {capability.badge}
                    </div>
                  </div>

                  <p className="relative z-10 mt-4 leading-relaxed text-gray-600 dark:text-gray-300">{capability.description}</p>

                  <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                    {capability.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-gray-200/70 bg-white/75 px-3 py-1 text-xs font-medium text-gray-700 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pt-16 pb-20" aria-labelledby="availability-heading">
        <Container>
          <ScrollReveal y={34} scale={0.96}>
            <div className="overflow-hidden rounded-2xl border border-sky-300/15 bg-white px-6 py-10 text-gray-900 shadow-[0_28px_70px_-42px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 hover:border-primary-400/40 md:px-10 dark:bg-[#0b1725] dark:text-white">
              <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.8fr] gap-10 items-center">
                <div>
                  <p
                    id="availability-heading"
                    className="text-xs font-bold uppercase tracking-[0.22em] text-primary-600 dark:text-primary-200"
                  >
                    {availabilityData.title}
                  </p>
                  <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight md:text-4xl">
                    {availabilityData.headline}
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-slate-300">
                    {availabilityData.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {availabilityData.skills.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-primary-100 bg-primary-50 dark:border-white/15 dark:bg-white/10 px-3 py-1 text-xs font-medium text-primary-700 dark:text-white/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border border-sky-300/10 bg-slate-50 p-6 dark:bg-white/[0.04]">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-200">{availabilityData.bestFitTitle}</p>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-gray-700 dark:text-slate-200">
                    {availabilityData.bestFitItems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href="/contact"
                      className="premium-press inline-flex items-center justify-center rounded-full bg-primary-600 text-white dark:bg-white px-5 py-3 text-sm font-semibold dark:text-slate-950 transition-colors hover:bg-primary-700 dark:hover:bg-slate-100 focus-interactive"
                    >
                      {availabilityData.ctaText}
                    </Link>
                    <Link
                      href="/resume"
                      className="premium-press inline-flex items-center justify-center rounded-full border border-gray-200 dark:border-white/20 px-5 py-3 text-sm font-semibold text-gray-800 dark:text-white transition-colors hover:bg-gray-50 dark:hover:bg-white/10 focus-interactive"
                    >
                      {availabilityData.resumeText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>
    </>
  )
}
