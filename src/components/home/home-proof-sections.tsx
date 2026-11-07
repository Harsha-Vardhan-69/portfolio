import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { impactMetrics, featuredCaseStudies, coreCapabilities, availabilityData } from '@/data/portfolio-info'

function ArrowIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  )
}

export function HomeProofSections() {
  return (
    <>
      <Section className="border-y border-[var(--color-border)] py-16 md:py-24" aria-labelledby="impact-heading">
        <Container>
          <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
            <ScrollReveal y={18} className="max-w-sm">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">A few useful numbers</p>
              <h2 id="impact-heading" className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-[-0.04em] text-[var(--color-text)] md:text-5xl">Proof, without the performance.</h2>
            </ScrollReveal>
            <div className="grid flex-1 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:max-w-3xl">
              {impactMetrics.slice(0, 4).map((metric, index) => (
                <ScrollReveal key={metric.label} y={14} delay={index * 0.04} className="p-5 md:p-7">
                  <p className={`font-mono text-4xl font-semibold tracking-[-0.06em] ${metric.accent}`}>{metric.value}</p>
                  <p className="mt-3 text-sm font-semibold leading-snug text-[var(--color-text)]">{metric.label}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">{metric.context}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-24 md:py-36" aria-labelledby="case-studies-heading">
        <Container>
          <ScrollReveal y={18} className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">Featured work</p>
              <h2 id="case-studies-heading" className="mt-4 font-serif text-5xl font-semibold tracking-[-0.05em] text-[var(--color-text)] md:text-6xl">The work speaks first.</h2>
            </div>
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-primary)] focus-interactive">All projects <ArrowIcon /></Link>
          </ScrollReveal>

          <div className="space-y-20">
            {featuredCaseStudies.slice(0, 3).map((study, index) => (
              <ScrollReveal key={study.title} y={18} delay={index * 0.04}>
                <article className="grid gap-8 lg:grid-cols-[0.18fr_0.82fr] lg:gap-12">
                  <div className="flex items-start justify-between border-t border-[var(--color-border)] pt-4 lg:block">
                    <p className="font-mono text-sm text-[var(--color-primary)]">0{index + 1}</p>
                    <p className="mt-0 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[var(--color-text-muted)] lg:mt-8">{study.eyebrow}</p>
                  </div>
                  <div className="grid gap-8 border-t-2 border-[var(--color-text)] pt-5 md:grid-cols-[1.2fr_0.8fr]">
                    <div>
                      <h3 className="max-w-xl font-serif text-3xl font-semibold leading-tight tracking-[-0.04em] text-[var(--color-text)] md:text-4xl">{study.title}</h3>
                      <p className="mt-5 max-w-xl leading-relaxed text-[var(--color-text-muted)]">{study.summary}</p>
                    </div>
                    <div className="self-end">
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[var(--color-accent)]">Outcome</p>
                      <p className="mt-3 text-base font-semibold leading-relaxed text-[var(--color-text)]">{study.outcome}</p>
                      <p className="mt-5 text-xs leading-relaxed text-[var(--color-text-muted)]">{study.tools.join(' / ')}</p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-[var(--color-surface)] py-20 md:py-28" aria-labelledby="capabilities-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-24">
            <ScrollReveal y={18}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">How I work</p>
              <h2 id="capabilities-heading" className="mt-4 max-w-sm font-serif text-4xl font-semibold leading-tight tracking-[-0.04em] text-[var(--color-text)] md:text-5xl">Quietly thorough. Firm on risk.</h2>
            </ScrollReveal>
            <div className="grid gap-8 sm:grid-cols-2">
              {coreCapabilities.map((capability, index) => (
                <ScrollReveal key={capability.title} y={16} delay={index * 0.04}>
                  <article className="border-t border-[var(--color-border)] pt-4">
                    <p className="font-mono text-xs text-[var(--color-primary)]">0{index + 1}</p>
                    <h3 className="mt-5 text-lg font-semibold text-[var(--color-text)]">{capability.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">{capability.description}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-20 md:py-28" aria-labelledby="availability-heading">
        <Container>
          <ScrollReveal y={18}>
            <div className="grid gap-10 border-t border-[var(--color-border)] pt-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
              <div>
                <p id="availability-heading" className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">{availabilityData.title}</p>
                <h2 className="mt-4 max-w-2xl font-serif text-4xl font-semibold leading-tight tracking-[-0.04em] text-[var(--color-text)] md:text-5xl">{availabilityData.headline}</h2>
                <p className="mt-5 max-w-xl leading-relaxed text-[var(--color-text-muted)]">{availabilityData.description}</p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">{availabilityData.bestFitTitle}</p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--color-text)]">
                  {availabilityData.bestFitItems.map((item) => <li key={item} className="border-b border-[var(--color-border)] pb-3">{item}</li>)}
                </ul>
                <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-primary)] focus-interactive">{availabilityData.ctaText} <ArrowIcon /></Link>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>
    </>
  )
}
