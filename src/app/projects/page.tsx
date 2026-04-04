import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { ProjectsGridClient } from '@/components/projects/projects-grid-client'
import { GridBackground, FloatingShapes } from '@/components/ui/backgrounds'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore QA case studies covering automation, API integration, modernization testing, and policy management validation delivered by Harsha Vardhan Vallabhaneni.',
  openGraph: {
    title: 'Projects | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'QA project work across Selenium automation, API testing, enterprise modernization, and insurance platform validation.',
  },
  twitter: {
    title: 'Projects | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'QA project work across Selenium automation, API testing, enterprise modernization, and insurance platform validation.',
  },
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen" id="main-content">
      <Section className="pt-12 pb-20 md:pt-20 md:pb-32 relative overflow-hidden">
        <GridBackground />
        <FloatingShapes />
        <Container>
          <div className="text-center space-y-10 max-w-4xl mx-auto">
            <ScrollReveal y={24} scale={0.97} className="space-y-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-primary-600 dark:text-primary-400">
                Project Library
              </p>
              <h1 className="font-serif text-5xl font-bold text-gray-900 dark:text-gray-100 md:text-7xl tracking-tight leading-tight">
                Proof of quality across workflows
              </h1>
              <p className="text-xl leading-relaxed text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                A showcase of QA work across automation, API, manual, performance, and security testing.
              </p>
            </ScrollReveal>

            <ScrollReveal y={20} scale={0.98} delay={0.08}>
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary-600 px-10 py-4 text-lg font-bold text-white transition-all duration-300 hover:bg-primary-700 hover:scale-105 shadow-glow focus-interactive w-full sm:w-auto"
                >
                  Discuss a project
                </Link>
                <Link
                  href="/resume"
                  className="inline-flex items-center justify-center rounded-full bg-white dark:bg-gray-900 border-2 border-primary-600 px-10 py-4 text-lg font-bold text-primary-700 transition-all duration-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:scale-105 focus-interactive w-full sm:w-auto"
                >
                  View full resume
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      <Section className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <ProjectsGridClient />
        </Container>
      </Section>
    </main>
  )
}
