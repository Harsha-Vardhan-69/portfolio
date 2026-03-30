import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { SiteLogo } from '@/components/layout/site-logo'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

import { aboutSkills as skills, aboutTimeline as timeline, aboutCertifications as certifications } from '@/data/portfolio-info'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Harsha Vardhan Vallabhaneni, a QA Engineer focused on automation, API testing, insurance-domain workflows, and enterprise quality delivery.',
  openGraph: {
    title: 'About | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'Background, skills, certifications, and career journey in QA automation, API testing, and enterprise software quality.',
  },
  twitter: {
    title: 'About | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'Background, skills, certifications, and career journey in QA automation, API testing, and enterprise software quality.',
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen" id="main-content">
      <Section className="pt-10 pb-6 md:pt-12 md:pb-8 lg:pt-14 lg:pb-8">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 font-serif">
                About Me
              </h1>
              <div className="space-y-4 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  I am a QA Engineer with 2.5+ years of experience in the insurance domain at Cognizant. 
                  My expertise lies in manual testing, API testing, and test automation using Selenium WebDriver, Java, and SQL.
                </p>
                <p>
                  Throughout my career, I have executed end-to-end validation of complex insurance policy lifecycle modules, 
                  vendor integration APIs, and authentication systems. I am proficient in automating regression suites 
                  that significantly reduce testing execution time.
                </p>
                <p>
                  I hold a Bachelor of Technology in Electronics and Computer Engineering and I am committed to maintaining 
                  high testing quality and delivering robust software solutions through Agile methodologies.
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <ScrollReveal className="relative" y={36}>
                <div className="relative flex h-80 w-80 items-center justify-center overflow-hidden rounded-[2rem] border border-white/30 bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500 shadow-2xl">
                  <div className="absolute inset-6 rounded-[1.75rem] bg-white/12 backdrop-blur-sm" aria-hidden="true"></div>
                  <div className="absolute -left-10 top-10 h-24 w-24 rounded-full bg-white/15 blur-2xl" aria-hidden="true"></div>
                  <div className="absolute bottom-8 right-6 h-20 w-20 rounded-full bg-secondary-300/30 blur-2xl" aria-hidden="true"></div>
                  <div className="relative flex h-40 w-40 items-center justify-center rounded-[2rem] bg-white/95 p-8 shadow-xl dark:bg-gray-950/90">
                    <SiteLogo size={96} priority className="h-full w-full object-contain" />
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl">QA</span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <SectionHeading
            title="Skills and Expertise"
            description="Core technical areas and proficiency levels."
            titleClassName="text-3xl md:text-4xl"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((category, index) => (
              <ScrollReveal key={category.category} delay={index * 0.06} y={34} scale={0.92}>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${skill.level}%` }}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-16">
        <Container>
          <SectionHeading
            title="Career Journey"
            description="Key milestones across roles and teams."
            titleClassName="text-3xl md:text-4xl"
            className="mb-12"
          />

          <div className="max-w-4xl mx-auto space-y-8">
            {timeline.map((item, index) => (
              <ScrollReveal key={item.year} delay={index * 0.08} y={36} scale={0.93}>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{item.title}</h3>
                </div>
                <p className="text-primary-600 dark:text-primary-400 font-medium mb-3">{item.company}</p>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{item.description}</p>
                <ul className="space-y-2">
                  {item.achievements.map((achievement) => (
                    <li key={achievement} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" aria-hidden="true"></span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <SectionHeading
            title="Certifications"
            description="Certifications that support current QA practice."
            titleClassName="text-3xl md:text-4xl"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <ScrollReveal key={cert} delay={index * 0.06} y={28} scale={0.94}>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg flex items-center gap-4">
                  <ScrollReveal delay={0.04}>
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                      <span className="text-lg font-semibold">QA</span>
                    </div>
                  </ScrollReveal>
                  <span className="text-gray-900 dark:text-gray-100 font-medium">{cert}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  )
}
