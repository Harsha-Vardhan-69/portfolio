import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

const skills = [
  {
    category: 'Testing Types',
    items: [
      { name: 'Manual Testing', level: 95 },
      { name: 'Automation Testing', level: 88 },
      { name: 'API Testing', level: 92 },
      { name: 'Performance Testing', level: 85 },
      { name: 'Security Testing', level: 78 },
      { name: 'Mobile Testing', level: 82 },
    ],
  },
  {
    category: 'Tools & Frameworks',
    items: [
      { name: 'Selenium WebDriver', level: 90 },
      { name: 'TestNG/JUnit', level: 88 },
      { name: 'Postman', level: 95 },
      { name: 'JMeter', level: 85 },
      { name: 'Cypress', level: 80 },
      { name: 'REST Assured', level: 87 },
    ],
  },
  {
    category: 'Technologies',
    items: [
      { name: 'Java', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'SQL', level: 88 },
      { name: 'Git/GitHub', level: 90 },
      { name: 'Jenkins', level: 82 },
    ],
  },
]

const timeline = [
  {
    year: '2024',
    title: 'Senior QA Engineer',
    company: 'TechCorp Solutions',
    description:
      'Led automation testing initiatives, reducing cycle time through robust automation frameworks.',
    achievements: [
      'Implemented end-to-end automation testing framework',
      'Mentored junior QA engineers in automation best practices',
      'Established CI/CD pipeline integration for automated testing',
    ],
  },
  {
    year: '2022',
    title: 'QA Engineer',
    company: 'InnovateIT Ltd',
    description:
      'Focused on API testing and performance optimization for enterprise backend services.',
    achievements: [
      'Designed comprehensive API test suites',
      'Performed load testing for high-traffic applications',
      'Collaborated with development teams on quality standards',
    ],
  },
  {
    year: '2020',
    title: 'Junior QA Analyst',
    company: 'StartupTech Inc',
    description:
      'Built strong fundamentals in manual testing and defect lifecycle management.',
    achievements: [
      'Executed comprehensive manual testing campaigns',
      'Documented test cases and maintained testing repositories',
      'Participated in agile development processes',
    ],
  },
]

const certifications = [
  'ISTQB Foundation Level Certification',
  'Selenium WebDriver Certification',
  'AWS Certified Cloud Practitioner',
  'Agile Testing Certification',
]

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
                  I am a software testing professional with 4+ years of experience improving product
                  quality across web, mobile, and API platforms.
                </p>
                <p>
                  My approach combines practical manual exploration with reliable automation to reduce
                  regressions and speed up delivery.
                </p>
                <p>
                  I also mentor QA engineers and share practical testing insights through documentation
                  and blog content.
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <ScrollReveal className="relative" y={36}>
                <div className="w-80 h-80 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center text-white text-8xl font-bold shadow-2xl">
                  H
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
