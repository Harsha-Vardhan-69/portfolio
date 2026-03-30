import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

const impactMetrics = [
  {
    value: '300+',
    label: 'confirmed defects identified before release',
    context: 'across enterprise modernization and workflow validation',
    accent: 'text-emerald-600 dark:text-emerald-300',
    surface: 'from-emerald-500/15 to-emerald-100/70 dark:from-emerald-500/15 dark:to-emerald-950/40',
    border: 'border-emerald-200/80 dark:border-emerald-500/30',
  },
  {
    value: '70%',
    label: 'regression time reduced with Selenium automation',
    context: 'through reusable regression coverage for repeatable releases',
    accent: 'text-sky-600 dark:text-sky-300',
    surface: 'from-sky-500/15 to-sky-100/70 dark:from-sky-500/15 dark:to-sky-950/40',
    border: 'border-sky-200/80 dark:border-sky-500/30',
  },
  {
    value: '6-8',
    label: 'production releases supported on API integrations',
    context: 'with SOAP validation, SQL checks, and regression readiness',
    accent: 'text-amber-600 dark:text-amber-300',
    surface: 'from-amber-500/15 to-amber-100/70 dark:from-amber-500/15 dark:to-amber-950/40',
    border: 'border-amber-200/80 dark:border-amber-500/30',
  },
  {
    value: '5000+',
    label: 'test cases designed across sprint delivery',
    context: 'covering premium logic, policy workflows, and integrations',
    accent: 'text-rose-600 dark:text-rose-300',
    surface: 'from-rose-500/15 to-rose-100/70 dark:from-rose-500/15 dark:to-rose-950/40',
    border: 'border-rose-200/80 dark:border-rose-500/30',
  },
] as const

const featuredCaseStudies = [
  {
    eyebrow: 'Authentication QA',
    title: 'MFA rollout for Hanover agent login',
    summary:
      'Owned QA for a multi-factor authentication rollout spanning email OTP and authenticator-app flows across enterprise agent access.',
    outcome: 'Found 100+ issues before release and shortened regression cycles by roughly 70%.',
    tools: ['Selenium', 'Java', 'TestNG', 'Power Automate'],
  },
  {
    eyebrow: 'API Validation',
    title: 'Insurance quotability integration testing',
    summary:
      'Validated SOAP request and response mapping between vendor systems and internal Hanover APIs, backed by SQL verification.',
    outcome: 'Supported 6-8 production releases with stable regression coverage and release-ready integrations.',
    tools: ['SOAP UI', 'XML', 'SQL', 'API Testing'],
  },
  {
    eyebrow: 'Enterprise Modernization',
    title: 'Legacy-to-Java application rewrite',
    summary:
      'Tested a major enterprise rewrite for producer and agent workflows, ensuring parity between the legacy VBScript product and the new Java platform.',
    outcome: 'Detected 300+ defects and protected behavior fidelity before deployment.',
    tools: ['Selenium', 'POM', 'Regression Testing', 'Migration QA'],
  },
] as const

const coreCapabilities = [
  {
    title: 'Automation That Cuts Cycle Time',
    description:
      'Selenium and Java frameworks built for repeatable regression, maintainable page objects, and faster validation on enterprise UI flows.',
    stack: ['Selenium WebDriver', 'Java', 'TestNG', 'Maven'],
  },
  {
    title: 'API and Data Validation',
    description:
      'Structured API coverage that checks payload mapping, backend correctness, and release risk across vendor and internal systems.',
    stack: ['SOAP UI', 'XML', 'SQL', 'Backend Verification'],
  },
  {
    title: 'Insurance Workflow QA',
    description:
      'Hands-on validation of policy lifecycle modules, premium logic, role-based access, and integration-heavy business workflows.',
    stack: ['Functional Testing', 'Integration Testing', 'UAT', 'Smoke Testing'],
  },
  {
    title: 'Release Readiness Communication',
    description:
      'Defect triage, stakeholder updates, and QA reporting that keeps sprint delivery aligned and decisions grounded in evidence.',
    stack: ['HP ALM', 'Agile QA', 'Defect Lifecycle', 'Client Updates'],
  },
] as const

export function HomeProofSections() {
  return (
    <>
      <Section className="pt-0 pb-12 md:pb-16" aria-labelledby="impact-heading">
        <Container>
          <ScrollReveal y={26} scale={0.98} className="mb-8 text-center">
            <p
              id="impact-heading"
              className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-600 dark:text-primary-400"
            >
              Evidence First
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {impactMetrics.map((metric, index) => (
              <ScrollReveal key={metric.label} delay={index * 0.06} y={30} scale={0.94}>
                <article
                  className={`h-full rounded-3xl border ${metric.border} bg-gradient-to-br ${metric.surface} p-6 shadow-soft backdrop-blur-sm`}
                >
                  <p className={`text-4xl md:text-5xl font-bold ${metric.accent}`}>{metric.value}</p>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400">
                    Outcome
                  </p>
                  <p className="mt-3 text-lg font-semibold text-gray-900 dark:text-gray-100">{metric.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{metric.context}</p>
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

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {featuredCaseStudies.map((study, index) => (
              <ScrollReveal key={study.title} delay={index * 0.08} y={34} scale={0.94} className="h-full">
                <article className="h-full rounded-[2rem] border border-gray-200/80 bg-white p-7 shadow-soft dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                      {study.eyebrow}
                    </span>
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Case Study</span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-gray-900 dark:text-gray-100">{study.title}</h3>
                  <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">{study.summary}</p>

                  <div className="mt-6 rounded-2xl bg-gray-50 p-4 dark:bg-gray-800/70">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                      Result
                    </p>
                    <p className="mt-2 text-base font-medium leading-relaxed text-gray-900 dark:text-gray-100">
                      {study.outcome}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {study.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-700 dark:border-gray-700 dark:text-gray-300"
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
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300 dark:hover:bg-primary-900/50 focus-interactive"
            >
              Explore the full project library
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
              </svg>
            </Link>
          </ScrollReveal>
        </Container>
      </Section>

      <Section className="bg-gray-50 py-16 dark:bg-gray-900/50">
        <Container>
          <SectionHeading
            title="How I Add Value"
            description="The combination of QA depth, automation discipline, and delivery communication I bring to teams."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {coreCapabilities.map((capability, index) => (
              <ScrollReveal key={capability.title} delay={index * 0.07} y={32} scale={0.95}>
                <article className="rounded-[1.75rem] border border-white/70 bg-white p-7 shadow-soft dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                        Capability {index + 1}
                      </p>
                      <h3 className="mt-3 text-2xl font-bold text-gray-900 dark:text-gray-100">{capability.title}</h3>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                      {index + 1}
                    </div>
                  </div>

                  <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">{capability.description}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {capability.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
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
            <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-primary-900 px-6 py-10 text-white shadow-2xl md:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.8fr] gap-10 items-center">
                <div>
                  <p
                    id="availability-heading"
                    className="text-sm font-semibold uppercase tracking-[0.22em] text-primary-200"
                  >
                    Open To Opportunities
                  </p>
                  <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight md:text-4xl">
                    Looking for a QA engineer who can strengthen both delivery confidence and automation maturity?
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                    I am available for QA automation, API validation, enterprise regression strategy, and insurance-domain testing engagements.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {['QA Automation', 'API Testing', 'Regression Strategy', 'Insurance Domain QA'].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 backdrop-blur-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-200">Best fit</p>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-200">
                    <li>Teams modernizing legacy enterprise workflows</li>
                    <li>Products that need stronger release-readiness checks</li>
                    <li>Projects where UI, API, and data validation must align</li>
                    <li>Organizations that want faster regression without weaker coverage</li>
                  </ul>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-100 focus-interactive"
                    >
                      Start a conversation
                    </Link>
                    <Link
                      href="/resume"
                      className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-interactive"
                    >
                      Review resume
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
