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
      <Section className="pt-10 pb-6 md:pt-12 md:pb-8 lg:pt-14 lg:pb-8">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-600 dark:text-primary-400">
                How I Can Help
              </p>
              <h1 className="font-serif text-4xl font-bold text-gray-900 dark:text-gray-100 md:text-5xl">
                QA support built for enterprise releases, automation maturity, and delivery confidence
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                I help teams improve release readiness through a combination of manual QA depth, API validation, backend verification, and Selenium-based automation. My experience is strongest in enterprise insurance workflows, integration-heavy platforms, and regression-sensitive delivery cycles.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus-interactive"
                >
                  Start a conversation
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center rounded-full border border-primary-200 bg-primary-50 px-6 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300 dark:hover:bg-primary-900/50 focus-interactive"
                >
                  Review case studies
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/30 bg-gradient-to-br from-slate-950 via-slate-900 to-primary-900 p-6 text-white shadow-2xl">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { value: 'Automation', label: 'for high-value regression paths' },
                  { value: 'API QA', label: 'with backend verification and mapping checks' },
                  { value: 'Sprint Support', label: 'for testing, triage, and release updates' },
                  { value: 'Enterprise', label: 'workflow validation for complex systems' },
                ].map((item) => (
                  <div key={item.value} className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
                    <p className="text-2xl font-bold">{item.value}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-gray-50 py-16 dark:bg-gray-900/50">
        <Container>
          <SectionHeading
            title="Service Areas"
            description="Ways I typically support engineering teams and delivery organizations."
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {serviceAreas.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.07} y={32} scale={0.95}>
                <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-soft flex flex-col">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight">{service.title}</h2>
                  <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400 flex-1">{service.description}</p>

                  <div className="mt-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                      Typical Deliverables
                    </p>
                    <ul className="mt-4 space-y-4">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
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

      <Section className="py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <ScrollReveal y={30} scale={0.95}>
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-soft">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight">Best Fit</h2>
                <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                  The work is usually most effective when QA needs to influence delivery decisions, not just execute test scripts at the end.
                </p>
                <ul className="mt-8 space-y-4">
                  {engagementFits.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-500" aria-hidden="true"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.06} y={30} scale={0.95}>
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-soft">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight">Engagement Models</h2>
                <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                  I can contribute to defined release scopes, ongoing sprint support, or focused QA improvement work depending on the delivery problem.
                </p>
                <ul className="mt-8 space-y-4">
                  {engagementModel.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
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

      <Section className="pt-4 pb-20">
        <Container>
          <div className="rounded-[2rem] bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 px-6 py-10 text-white shadow-2xl md:px-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary-100">
                  Next Step
                </p>
                <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
                  If your team needs stronger QA coverage or better release confidence, let&apos;s talk.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-50/90">
                  Share the kind of product, workflow, or release challenge you are dealing with, and I can tell you where I would start.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50 focus-interactive"
                >
                  Contact me
                </Link>
                <Link
                  href="/resume"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-interactive"
                >
                  Review resume
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  )
}
