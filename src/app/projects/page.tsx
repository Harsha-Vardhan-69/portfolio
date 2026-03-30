import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { Button } from '@/components/ui/button'
import { ProjectsGridClient } from '@/components/projects/projects-grid-client'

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
      <Section className="pt-10 pb-6 md:pt-12 md:pb-8 lg:pt-14 lg:pb-8">
        <Container>
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 font-serif">
              My Projects
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              A showcase of QA work across automation, API, manual, performance, and security testing.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 pb-12 md:pt-0 md:pb-14 lg:pt-0 lg:pb-16">
        <Container>
          <ProjectsGridClient />
        </Container>
      </Section>

      <Section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <div className="text-center space-y-6">
            <SectionHeading
              title="Interested in My Work?"
              description="Let's discuss how these QA practices can be applied to your product."
              titleClassName="text-3xl md:text-4xl mb-0"
              descriptionClassName="text-lg"
            />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="px-8">
                  Get In Touch
                </Button>
              </Link>
              <Link href="/resume">
                <Button variant="outline" size="lg" className="px-8">
                  View Resume
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  )
}
