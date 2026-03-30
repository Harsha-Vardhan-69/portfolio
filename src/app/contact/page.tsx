import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ContactFormSection } from '@/components/contact/contact-form-section'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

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
      <Section className="pt-10 pb-6 md:pt-12 md:pb-8 lg:pt-14 lg:pb-8">
        <Container>
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 font-serif">
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Let&apos;s discuss how testing strategy and automation can improve your product quality.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="py-12">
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
                  className="rounded-xl bg-white dark:bg-gray-800 p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow block"
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{method.title}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mt-2 text-sm">{method.value}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mt-3">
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
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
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
                      <span className="text-gray-600 dark:text-gray-400">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-16">
        <Container>
          <SectionHeading
            title="Frequently Asked Questions"
            description="Common questions about services and engagement."
            className="mb-12"
          />

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <ScrollReveal key={faq.question} delay={index * 0.06} y={28} scale={0.94}>
                <article className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  )
}
