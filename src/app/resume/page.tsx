import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ResumeActions } from '@/components/resume/resume-actions'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

const experience = [
  {
    company: 'Cognizant Technology Solutions',
    position: 'Programmer Analyst',
    duration: 'Sep 2023 - Present',
    location: 'Hyderabad, India',
    responsibilities: [
      'Execute manual, regression, and API testing across enterprise insurance platforms for The Hanover Insurance Group',
      'Design and execute functional, integration, and UAT test cases across multiple releases in an Agile development environment',
      'Validate backend data using SQL queries to ensure consistency between UI Transactions, API responses, and database records',
      'Manage defect lifecycle using HP ALM, including logging, tracking, and coordination with development teams for resolution',
      'Developed a Selenium-based regression automation framework that reduced execution time by approximately 70%',
      'Communicate testing status, defect metrics, and release readiness with client stakeholders during testing cycles',
    ],
  },
]

const education = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Electronics and Computer Engineering (ECE)',
    institution: 'Bharath Institute of Science and Technology',
    duration: '2018 - 2022',
    location: 'Chennai, Tamil Nadu',
    cgpa: '8.9/10',
  },
]

const skills = {
  'Testing Types': [
    'Functional Testing',
    'Regression Testing',
    'API Testing',
    'Integration Testing',
    'User Acceptance Testing (UAT)',
    'Smoke Testing',
  ],
  'Tools & Frameworks': [
    'Selenium WebDriver',
    'TestNG',
    'Maven',
    'Page Object Model (POM)',
    'Data-Driven Testing',
    'SOAP UI',
    'HP ALM',
    'LeanKit',
    'Extent Reports',
  ],
  'Programming & Databases': ['Java', 'SQL', 'Python (Basic)', 'VBScript'],
  'QA Processes': [
    'STLC',
    'Agile/Scrum',
    'Test Case Design',
    'Defect Management',
    'Test Execution',
    'Requirement Analysis',
  ],
}

const certifications = [
  { name: 'Cognizant Cheers Award', year: '2024' },
  { name: 'B.Tech in Electronics and Computer Engineering', year: '2022' },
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
                QA Engineer with 2.5+ years of experience in the insurance domain, specializing in 
                Automation & API Testing with Selenium and Java.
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
                  Software QA Engineer with 2.5+ years of experience in the insurance domain at Cognizant. 
                  Experienced in manual testing, API testing, and test automation using Selenium WebDriver, 
                  Java, TestNG, SOAP UI, and SQL. Executed end-to-end validation of insurance policy 
                  lifecycle modules, vendor integration APIs, and authentication systems. Supported 
                  multiple production releases through functional, regression, and smoke testing.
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
                    {edu.cgpa && <p className="text-gray-500 dark:text-gray-500 text-sm mt-1">CGPA: {edu.cgpa}</p>}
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
