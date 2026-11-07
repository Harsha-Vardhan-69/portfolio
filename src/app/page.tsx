import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { HomeHeroSummary } from '@/components/home/home-hero-summary'
import { HomeProofSections } from '@/components/home/home-proof-sections'
import { homeHero, homeCTA } from '@/data/portfolio-info'

function ArrowIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen" data-world="color-chord" id="main-content" role="main">
      <Section className="overflow-visible pb-20 pt-10 md:pb-32 md:pt-20" aria-labelledby="hero-heading">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.65fr)] lg:items-end lg:gap-24">
            <ScrollReveal y={22} className="relative">
              <h1 id="hero-heading" className="max-w-5xl font-serif text-6xl font-semibold leading-[0.88] tracking-[-0.06em] text-[var(--color-text)] md:text-8xl lg:text-[8.5rem]">
                {homeHero.title}
                <span className="block text-[var(--color-primary)]">{homeHero.subtitle}</span>
              </h1>
              <div className="mt-10 flex max-w-2xl flex-col gap-7 md:flex-row md:items-start md:gap-12">
                <HomeHeroSummary />
                <p className="max-w-xs border-l border-[var(--color-primary)] pl-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  I test the parts of enterprise software where confidence is earned before release.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6" role="group" aria-label="Primary actions">
                <Link href="/projects" className="premium-press inline-flex items-center gap-2 bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 focus-interactive">
                  See the work <ArrowIcon />
                </Link>
                <Link href="/contact" className="premium-press inline-flex items-center gap-2 text-sm font-bold text-[var(--color-text)] underline decoration-[var(--color-border)] underline-offset-8 transition-colors hover:text-[var(--color-primary)] focus-interactive">
                  Let&apos;s talk <ArrowIcon />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal y={22} delay={0.1} className="relative lg:pb-2">
              <div className="relative aspect-[0.78] overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[0_24px_70px_-42px_rgb(22_29_48_/_0.8)] md:p-8">
                <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] [background-size:2.5rem_2.5rem]" aria-hidden="true" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)]">Selected proof</span>
                    <span className="font-mono text-xs text-[var(--color-primary)]">01 / 04</span>
                  </div>
                  <div>
                    <p className="font-mono text-7xl font-semibold tracking-[-0.08em] text-[var(--color-primary)] md:text-8xl">70%</p>
                    <p className="mt-3 max-w-[13rem] text-lg font-semibold leading-tight text-[var(--color-text)]">less regression time during outage validation cycles.</p>
                  </div>
                  <p className="max-w-[15rem] text-xs leading-relaxed text-[var(--color-text-muted)]">Selenium / TestNG / Page Object Model / Extent Reports</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      <HomeProofSections />

      <Section className="py-24 md:py-36" aria-labelledby="cta-heading">
        <Container>
          <ScrollReveal y={22} className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">Available for the right problem</p>
            <h2 id="cta-heading" className="mt-5 max-w-4xl font-serif text-5xl font-semibold leading-[0.95] tracking-[-0.05em] text-[var(--color-text)] md:text-7xl">
              {homeCTA.title}
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--color-text-muted)]">{homeCTA.description}</p>
            <Link href="/contact" className="premium-press mt-9 inline-flex items-center gap-2 border-b-2 border-[var(--color-primary)] pb-2 text-base font-bold text-[var(--color-primary)] focus-interactive">
              {homeCTA.buttonText} <ArrowIcon />
            </Link>
          </ScrollReveal>
        </Container>
      </Section>
    </main>
  )
}
