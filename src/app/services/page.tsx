import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

const serviceAreas = [
  {
    title: 'QA Automation Acceleration',
    description:
      'Design or strengthen Selenium-based regression coverage for business-critical workflows so release cycles become faster without losing confidence.',
    deliverables: [
      'Automation strategy for high-value regression paths',
      'Reusable page-object based test structure',
      'Regression coverage recommendations by release risk',
    ],
  },
  {
    title: 'API and Integration Validation',
    description:
      'Validate request and response mapping, backend consistency, and release readiness across vendor-integrated or internal API ecosystems.',
    deliverables: [
      'Functional and negative-path API coverage',
      'SQL-backed data verification',
      'Release-focused integration regression planning',
    ],
  },
  {
    title: 'Embedded Release QA Support',
    description:
      'Work directly with product and engineering teams during sprints to execute testing, manage defects, and communicate QA status clearly.',
    deliverables: [
      'Test case design for sprint and release scopes',
      'Defect lifecycle tracking and triage support',
      'Stakeholder-facing QA status and readiness updates',
    ],
  },
  {
    title: 'Enterprise Workflow Testing',
    description:
      'Support complex insurance-domain or enterprise workflow releases where UI behavior, rules, integrations, and backend state all need alignment.',
    deliverables: [
      'Policy and business workflow validation',
      'Premium, role, or transaction rule checks',
      'Cross-system end-to-end test execution',
    ],
  },
] as const

const engagementFits = [
  'Teams modernizing legacy enterprise systems',
  'Products with repeated regression pain before releases',
  'Projects that need better QA evidence for stakeholder sign-off',
  'Insurance-domain or integration-heavy applications',
] as const

const engagementModel = [
  'Short-term QA audit and stabilization',
  'Sprint-based embedded testing support',
  'Release-specific regression and readiness coverage',
  'Automation-first improvements for repetitive validation work',
] as const

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore QA automation, API testing, release-readiness support, and enterprise workflow testing services offered by Harsha Vardhan Vallabhaneni.',
  openGraph: {
    title: 'Services | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'QA automation, API validation, regression strategy, and embedded release support for enterprise software teams.',
  },
  twitter: {
    title: 'Services | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'QA automation, API validation, regression strategy, and embedded release support for enterprise software teams.',
  },
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen" id="main-content">
      <Section className="relative overflow-visible pt-12 pb-20 md:pt-20 md:pb-32">
        <Container>
          <div className="text-center space-y-10 max-w-4xl mx-auto">
            <ScrollReveal y={24} scale={0.97} className="space-y-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                How I Can Help
              </p>
              <h1 className="font-serif text-5xl font-bold text-gray-900 dark:text-gray-100 md:text-7xl tracking-tight leading-tight">
                QA support built for enterprise releases
              </h1>
              <p className="text-xl leading-relaxed text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                I help teams improve release readiness through a combination of manual QA depth, API validation, backend verification, and Selenium-based automation.
              </p>
            </ScrollReveal>

            <ScrollReveal y={20} scale={0.98} delay={0.08}>
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                <Link
                  href="/contact"
                  className="premium-press inline-flex items-center justify-center rounded-full bg-primary-600 px-10 py-4 text-lg font-bold text-white transition-all duration-300 hover:bg-primary-700 hover:scale-105 shadow-glow focus-interactive w-full sm:w-auto"
                >
                  Start a conversation
                </Link>
                <Link
                  href="/projects"
                  className="premium-press inline-flex items-center justify-center rounded-full bg-white dark:bg-gray-900 border-2 border-primary-600 px-10 py-4 text-lg font-bold text-primary-700 transition-all duration-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:scale-105 focus-interactive w-full sm:w-auto"
                >
                  Review case studies
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      <Section className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <SectionHeading
            title="Service Areas"
            description="Deep expertise across manual, API, and automation disciplines."
            className="mb-16"
          />

          <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
            {serviceAreas.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.07} y={32} scale={0.95}>
                <article className="flex h-full flex-col rounded-2xl bg-white p-10 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight">{service.title}</h2>
                  <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-300 flex-1">{service.description}</p>

                  <div className="mt-10">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                      Typical Deliverables
                    </p>
                    <ul className="mt-6 space-y-4">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-500" aria-hidden="true"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-20 md:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <ScrollReveal y={30} scale={0.95}>
              <div className="h-full rounded-2xl bg-white p-10 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight">Best Fit</h2>
                <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                  The work is usually most effective when QA needs to influence delivery decisions, not just execute test scripts at the end.
                </p>
                <ul className="mt-10 space-y-4">
                  {engagementFits.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-500" aria-hidden="true"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.06} y={30} scale={0.95}>
              <div className="h-full rounded-2xl bg-white p-10 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight">Engagement Models</h2>
                <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                  I can contribute to defined release scopes, ongoing sprint support, or focused QA improvement work depending on the delivery problem.
                </p>
                <ul className="mt-10 space-y-4">
                  {engagementModel.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" aria-hidden="true"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </Section>
    </main>
  )
}
