import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { HomeHeroSummary } from '@/components/home/home-hero-summary'
import { HomeProofSections } from '@/components/home/home-proof-sections'
import { cn } from '@/lib/utils'

import { homeHero, navigationCards, homeCTA } from '@/data/portfolio-info'

const IconUser = () => (
  <svg className="w-12 h-12 text-primary-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 21a8 8 0 0 1 16 0" />
  </svg>
)

const IconRocket = () => (
  <svg className="w-12 h-12 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 4.1 9.2 8.9a3 3 0 0 0-.7 1.2L7.6 13a.6.6 0 0 0 .7.7l2.9-.9a3 3 0 0 0 1.2-.7l4.8-4.8" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 5c1.5 1.5 1 4.5-.9 6.4s-4.9 2.4-6.4.9c-1.5-1.5-1-4.5.9-6.4S13.5 3.5 15 5ZM9 15l-2.5 2.5A2.1 2.1 0 0 0 9 20l2.5-2.5M5 13l-2 2" />
  </svg>
)

const IconResume = () => (
  <svg className="w-12 h-12 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v4h4M9 13h6M9 17h3M9 9h2" />
  </svg>
)

const IconContact = () => (
  <svg className="w-12 h-12 text-rose-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 10h10M7 14h6" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
  </svg>
)

const iconMap: Record<string, React.ReactNode> = {
  User: <IconUser />,
  Rocket: <IconRocket />,
  Resume: <IconResume />,
  Contact: <IconContact />,
}

export default function Home() {
  return (
    <main className="min-h-screen" id="main-content" role="main">
      <Section className="pt-12 pb-20 md:pt-20 md:pb-32 relative overflow-hidden" aria-labelledby="hero-heading">
        <Container>
          <div className="text-center space-y-10">
            <ScrollReveal y={24} scale={0.97} className="space-y-8">
              <h1
                id="hero-heading"
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 dark:text-gray-100 font-serif tracking-tight"
              >
                {homeHero.title}
                <span className="block text-primary-600 dark:text-primary-400">{homeHero.subtitle}</span>
              </h1>

              <HomeHeroSummary />
            </ScrollReveal>

            <ScrollReveal y={20} scale={0.98} delay={0.08}>
              <div
                className="flex flex-col sm:flex-row gap-5 justify-center items-center"
                role="group"
                aria-label="Primary actions"
              >
                <Link
                  href="/contact"
                  className="premium-press bg-primary-600 hover:bg-primary-700 text-white px-10 py-4 text-lg font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-glow hover:shadow-glow-lg focus-interactive w-full sm:w-auto"
                  aria-label="Contact Harsha for software testing services"
                >
                  Get In Touch
                </Link>
                <Link
                  href="/resume"
                  className="premium-press bg-white dark:bg-gray-900 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-10 py-4 text-lg font-bold rounded-full transition-all duration-300 transform hover:scale-105 focus-interactive w-full sm:w-auto"
                  aria-label="View Harsha's resume"
                >
                  View Resume
                </Link>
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
              Go deeper into my background, projects, resume, and ways to get in touch.
            </p>
          </ScrollReveal>

          <nav
            className="grid grid-cols-1 md:grid-cols-12 gap-8"
            role="navigation"
            aria-labelledby="explore-heading"
          >
            {navigationCards.map((card, index) => {
              // Break the grid: Projects spans 2/3 on desktop, others fill
              const isProjects = card.title === 'Projects';
              return (
                <ScrollReveal 
                  key={card.href} 
                  className={cn(
                    "group h-full",
                    isProjects ? "md:col-span-12 lg:col-span-6" : "md:col-span-6 lg:col-span-3"
                  )} 
                  y={26} 
                  delay={index * 0.05} 
                  scale={0.96}
                >
                  <Link
                    href={card.href}
                    className="block h-full focus-interactive rounded-2xl"
                    aria-label={`Navigate to ${card.title}: ${card.description}`}
                  >
                    <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white p-8 shadow-soft transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-xl group-hover:ring-2 group-hover:ring-primary-500/20 dark:bg-gray-900 dark:group-hover:ring-primary-400/25">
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

                        <div className="mt-8 space-y-3 flex-grow">
                          <h3 className={cn(
                            "font-bold text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300 leading-tight",
                            isProjects ? "text-2xl md:text-3xl" : "text-xl"
                          )}>
                            {card.title}
                          </h3>
                          <p className={cn(
                            "text-gray-600 dark:text-gray-300 leading-relaxed transition-colors duration-300",
                            isProjects ? "text-base max-w-lg" : "text-sm"
                          )}>
                            {card.description}
                          </p>
                        </div>

                        <div className="mt-8 flex items-center justify-between border-t border-gray-200/70 pt-5 text-sm dark:border-white/10">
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
