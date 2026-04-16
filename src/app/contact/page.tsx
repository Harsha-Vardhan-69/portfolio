import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ContactFormSection } from '@/components/contact/contact-form-section'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { FAQAccordion } from '@/components/ui/faq-accordion'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Harsha Vardhan Vallabhaneni to discuss QA automation, API testing, regression strategy, and software quality improvement initiatives.',
  openGraph: {
    title: 'Contact | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'Reach out to discuss testing strategy, automation frameworks, API validation, and consulting opportunities.',
  },
  twitter: {
    title: 'Contact | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'Reach out to discuss testing strategy, automation frameworks, API validation, and consulting opportunities.',
  },
}

const contactMethods = [
  {
    title: 'Email',
    value: 'harshavardhanvallabhaneni@gmail.com',
    description: 'Send an email and receive a response within 24 hours.',
    action: 'mailto:harshavardhanvallabhaneni@gmail.com',
  },
  {
    title: 'LinkedIn',
    value: 'linkedin.com/in/harsha-vardhan-vallabhaneni',
    description: 'Connect for professional networking and collaboration.',
    action: 'https://www.linkedin.com/in/harsha-vardhan-vallabhaneni/',
  },
  {
    title: 'GitHub',
    value: 'github.com/Harsha-Vardhan-69',
    description: 'Review repositories and recent QA/automation projects.',
    action: 'https://github.com/Harsha-Vardhan-69',
  },
]

const services = [
  'Automation framework development (Selenium)',
  'Manual and Regression testing strategy',
  'API testing and validation (SOAP/REST)',
  'Backend data validation (SQL)',
  'Defect management and STLC optimization',
  'Agile QA process coordination',
]

const faqs = [
  {
    question: 'What testing services do you offer?',
    answer:
      'Manual, automation, API, performance, and mobile testing, including strategy and framework setup.',
  },
  {
    question: 'Do you work with remote teams?',
    answer: 'Yes, including distributed teams across multiple time zones.',
  },
  {
    question: 'What is a typical project timeline?',
    answer:
      'Small automation tasks often complete in weeks; broader quality programs can take several months.',
  },
  {
    question: 'Do you offer mentoring?',
    answer:
      'Yes. I provide QA mentoring and practical training on testing tools and delivery workflows.',
  },
]

export default function ContactPage() {
  return (
    <main className="min-h-screen" id="main-content">
      <Section className="relative overflow-visible pt-12 pb-20 md:pt-20 md:pb-32">
        <Container>
          <div className="text-center space-y-10 max-w-4xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary-600 dark:text-primary-400">
              Get In Touch
            </p>
            <h1 className="font-serif text-5xl font-bold text-gray-900 dark:text-gray-100 md:text-7xl tracking-tight leading-tight">
              Let&apos;s build better software
            </h1>
            <p className="max-w-2xl text-xl leading-relaxed text-gray-600 dark:text-gray-300">
              Whether you need automation framework design, API validation, or end-to-end QA support, I am here to help teams ship with confidence.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="py-20 md:py-32">
        <Container>
          <SectionHeading
            title="Ways to Connect"
            description="Choose the contact channel that works best for you."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

























            {contactMethods.map((method, index) => (
              <ScrollReveal key={method.title} delay={index * 0.07} y={34} scale={0.93}>
                <a
                  href={method.action}
                  target={method.action.startsWith('http') ? '_blank' : undefined}
                  rel={method.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block rounded-2xl bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25"
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{method.title}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mt-2 text-sm">{method.value}</p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mt-3">
                    {method.description}
                  </p>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ContactFormSection />

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Current Availability</h3>
                <div className="rounded-lg border border-green-200 bg-green-50 p-4 transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/15 dark:border-green-800 dark:bg-green-900/20 dark:hover:ring-primary-400/20">
                  <p className="font-medium text-green-800 dark:text-green-200">Available for new projects</p>
                  <p className="text-green-700 dark:text-green-300 text-sm mt-2">
                    New consulting and testing engagements are currently open.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">How I Can Help</h3>
                <ul className="space-y-3">
                  {services.map((service) => (
                    <li key={service} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-600 dark:bg-primary-400 flex-shrink-0" aria-hidden="true"></span>
                      <span className="text-gray-600 dark:text-gray-300">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-20 md:py-32">
        <Container>
          <SectionHeading
            title="Frequently Asked Questions"
            description="Common questions about services and engagement."
            className="mb-12"
          />

          <FAQAccordion faqs={faqs} />
        </Container>
      </Section>

    </main>
  )
}
