import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ResumeActions } from '@/components/resume/resume-actions'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

const experience = [
  {
    company: 'TechCorp Solutions',
    position: 'Senior QA Engineer',
    duration: 'Jan 2024 - Present',
    location: 'Remote',
    responsibilities: [
      'Lead automation testing initiatives for enterprise applications',
      'Mentor junior QA engineers in automation best practices',
      'Design and implement comprehensive test automation frameworks',
      'Collaborate with DevOps team to integrate testing into CI/CD pipelines',
      'Reduced manual testing effort by 70% through strategic automation',
    ],
  },
  {
    company: 'InnovateIT Ltd',
    position: 'QA Engineer',
    duration: 'Mar 2022 - Dec 2023',
    location: 'Hybrid',
    responsibilities: [
      'Performed comprehensive API testing for microservices architecture',
      'Conducted performance and load testing for high-traffic applications',
      'Developed and maintained automated test suites using Selenium WebDriver',
      'Participated in agile development processes and sprint planning',
      'Improved application response time by 45% through performance testing',
    ],
  },
  {
    company: 'StartupTech Inc',
    position: 'Junior QA Analyst',
    duration: 'Jun 2020 - Feb 2022',
    location: 'On-site',
    responsibilities: [
      'Executed manual testing for web and mobile applications',
      'Created and maintained comprehensive test documentation',
      'Participated in requirement analysis and test case design',
      'Performed regression testing and bug lifecycle management',
      'Collaborated with development team to ensure quality standards',
    ],
  },
]

const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science Engineering',
    institution: 'ABC Institute of Technology',
    duration: '2016 - 2020',
    location: 'City, State',
  },
]

const skills = {
  'Testing Types': [
    'Manual Testing',
    'Automation Testing',
    'API Testing',
    'Performance Testing',
    'Security Testing',
    'Mobile Testing',
    'Regression Testing',
    'User Acceptance Testing',
  ],
  'Tools & Frameworks': [
    'Selenium WebDriver',
    'TestNG',
    'JUnit',
    'Postman',
    'REST Assured',
    'JMeter',
    'Cypress',
    'Appium',
    'Jenkins',
    'Git/GitHub',
  ],
  'Programming Languages': ['Java', 'JavaScript', 'Python', 'SQL', 'HTML/CSS', 'TypeScript'],
  Methodologies: [
    'Agile/Scrum',
    'Test-Driven Development',
    'Behavior-Driven Development',
    'Continuous Integration',
    'DevOps Practices',
  ],
}

const certifications = [
  { name: 'ISTQB Foundation Level Certification', year: '2023' },
  { name: 'Selenium WebDriver Certification', year: '2023' },
  { name: 'AWS Certified Cloud Practitioner', year: '2022' },
  { name: 'Agile Testing Certification', year: '2022' },
]

export default function ResumePage() {
  return (
    <main className="min-h-screen" id="main-content">
      <Section className="pt-10 pb-6 md:pt-12 md:pb-8 lg:pt-14 lg:pb-8">
        <Container>
          <div className="text-center space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 font-serif mb-4">
                Resume
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Professional Software Tester with 4+ years of experience in ensuring software quality
                across diverse industries and technologies.
              </p>
            </div>
            <ResumeActions />
          </div>
        </Container>
      </Section>

      <Section className="py-12 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <div className="max-w-4xl mx-auto">
            <SectionHeading title="Professional Summary" align="left" className="mb-6" />
            <ScrollReveal y={30} scale={0.95}>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  Experienced Software Testing Professional with 4+ years of expertise in manual and
                  automated testing across web, mobile, and API platforms. Proven track record of
                  implementing testing strategies that reduce defects and improve software quality.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      <Section className="py-16">
        <Container>
          <div className="max-w-4xl mx-auto">
            <SectionHeading title="Professional Experience" align="left" className="mb-8" />
            <div className="space-y-8">
              {experience.map((job, index) => (
                <ScrollReveal key={`${job.company}-${job.position}`} delay={index * 0.07} y={36} scale={0.94}>
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{job.position}</h3>
                        <p className="text-primary-600 dark:text-primary-400 font-semibold">{job.company}</p>
                      </div>
                      <div className="text-right mt-2 md:mt-0">
                        <p className="text-gray-600 dark:text-gray-400 font-medium">{job.duration}</p>
                        <p className="text-gray-500 dark:text-gray-500 text-sm">{job.location}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {job.responsibilities.map((responsibility) => (
                        <li key={responsibility} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-600 dark:bg-primary-400 flex-shrink-0" aria-hidden="true"></span>
                          <span className="text-gray-600 dark:text-gray-400">{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <div className="max-w-4xl mx-auto">
            <SectionHeading title="Technical Skills" align="left" className="mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(skills).map(([category, skillList], index) => (
                <ScrollReveal key={category} delay={index * 0.06} y={32} scale={0.94}>
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-sm rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-16">
        <Container>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Education</h2>
              {education.map((edu, index) => (
                <ScrollReveal key={edu.degree} delay={index * 0.06} y={28} scale={0.95}>
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{edu.degree}</h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium">{edu.field}</p>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">{edu.institution}</p>
                    <div className="flex justify-between items-center mt-2 text-sm text-gray-500 dark:text-gray-500">
                      <span>{edu.duration}</span>
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Certifications</h2>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <ScrollReveal key={cert.name} delay={index * 0.06} y={24} scale={0.94}>
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg flex items-center gap-4">
                      <ScrollReveal delay={0.04} y={14} scale={0.9}>
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                          <span className="text-sm font-semibold">QA</span>
                        </div>
                      </ScrollReveal>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">{cert.name}</h3>
                        <p className="text-gray-500 dark:text-gray-500 text-sm">{cert.year}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  )
}
