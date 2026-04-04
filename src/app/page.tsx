import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { HomeHeroSummary } from '@/components/home/home-hero-summary'
import { HomeProofSections } from '@/components/home/home-proof-sections'
import { GridBackground, FloatingShapes } from '@/components/ui/backgrounds'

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

const navigationCards = [
  {
    title: 'About Me',
    description: 'Learn about my background, skills, and experience in software testing',
    href: '/about',
    icon: <IconUser />,
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Projects',
    description: 'Explore my testing projects, automation frameworks, and case studies',
    href: '/projects',
    icon: <IconRocket />,
    color: 'from-green-500 to-green-600',
  },
  {
    title: 'Resume',
    description: 'View my professional experience and download my resume',
    href: '/resume',
    icon: <IconResume />,
    color: 'from-orange-500 to-orange-600',
  },
  {
    title: 'Contact',
    description: 'Start a conversation about QA roles, consulting work, or project collaboration',
    href: '/contact',
    icon: <IconContact />,
    color: 'from-rose-500 to-rose-600',
  },
] as const

export default function Home() {
  return (
    <main className="min-h-screen" id="main-content" role="main">
      <Section className="pt-12 pb-20 md:pt-20 md:pb-32 relative overflow-hidden" aria-labelledby="hero-heading">
        <GridBackground />
        <FloatingShapes />
        <Container>
          <div className="text-center space-y-10">
            <ScrollReveal y={24} scale={0.97} className="space-y-8">
              <h1
                id="hero-heading"
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 dark:text-gray-100 font-serif tracking-tight"
              >
                QE & Automation
                <span className="block text-primary-600 dark:text-primary-400">Engineer</span>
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
                  className="bg-primary-600 hover:bg-primary-700 text-white px-10 py-4 text-lg font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-glow hover:shadow-glow-lg focus-interactive w-full sm:w-auto"
                  aria-label="Contact Harsha for software testing services"
                >
                  Get In Touch
                </Link>
                <Link
                  href="/resume"
                  className="bg-white dark:bg-gray-900 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-10 py-4 text-lg font-bold rounded-full transition-all duration-300 transform hover:scale-105 focus-interactive w-full sm:w-auto"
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
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Go deeper into my background, projects, resume, and ways to get in touch.
            </p>
          </ScrollReveal>

          <nav
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            role="navigation"
            aria-labelledby="explore-heading"
          >
            {navigationCards.map((card, index) => (
              <ScrollReveal key={card.href} delay={index * 0.08} y={38} scale={0.95} className="group h-full">
                <Link
                  href={card.href}
                  className="block h-full focus-interactive rounded-2xl"
                  aria-label={`Navigate to ${card.title}: ${card.description}`}
                >
                  <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-900 p-8 shadow-soft hover:shadow-medium transition-all duration-500 group-hover:-translate-y-2 h-full">
                    <div
                      className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.color} opacity-5 group-hover:opacity-10 rounded-bl-full transition-opacity duration-500`}
                      aria-hidden="true"
                    ></div>

                    <div className="relative z-10 space-y-6">
                      <div
                        className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300"
                        aria-hidden="true"
                      >
                        {card.icon}
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300 leading-tight">
                          {card.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed transition-colors duration-300">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className="absolute bottom-6 right-6 transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300"
                      aria-hidden="true"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center shadow-glow">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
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
              Ready to improve your release confidence?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let&apos;s discuss how robust QA strategies and automation can accelerate your software delivery.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary-600 px-10 py-5 text-lg font-bold text-white transition-all duration-300 hover:bg-primary-700 hover:scale-105 shadow-glow hover:shadow-glow-lg focus-interactive"
              aria-label="Get in touch to discuss QA services"
            >
              Get in touch
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </ScrollReveal>
        </Container>
      </Section>
    </main>
  )
}
