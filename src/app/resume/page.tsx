import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ResumeActions } from '@/components/resume/resume-actions'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { FAQAccordion } from '@/components/ui/faq-accordion'

import { resumeExperience as experience, resumeEducation as education, resumeSkills as skills, resumeAccomplishments as accomplishments } from '@/data/portfolio-info'

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Review the resume of Harsha Vardhan Vallabhaneni, including QA experience, technical skills, certifications, and insurance-domain delivery background.',
  openGraph: {
    title: 'Resume | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'Professional experience, technical skills, education, and certifications for QA and automation engineering roles.',
  },
  twitter: {
    title: 'Resume | Harsha Vardhan Vallabhaneni - QA Engineer',
    description:
      'Professional experience, technical skills, education, and certifications for QA and automation engineering roles.',
  },
}

export default function ResumePage() {
  return (
    <main className="min-h-screen" data-world="color-chord" id="main-content">
      <Section className="relative overflow-visible pt-10 pb-20 md:pt-16 md:pb-28">
        <Container>
          <div className="text-center space-y-10 max-w-4xl mx-auto">
            <ScrollReveal y={24} scale={0.97} className="space-y-8">
              <h1 className="text-5xl font-bold tracking-[-0.055em] text-slate-950 dark:text-slate-100 md:text-7xl lg:leading-[0.95]">
                Resume
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                QA Engineer working in the insurance domain at Cognizant since September 2023, specializing in 
                Automation & API Testing with Selenium and Java.
              </p>
            </ScrollReveal>
            <ResumeActions />
          </div>
        </Container>
      </Section>

      <Section className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <div className="max-w-4xl mx-auto">
            <SectionHeading title="Professional Summary" align="left" className="mb-10" />
            <ScrollReveal y={30} scale={0.95}>
              <div className="rounded-2xl border border-sky-300/15 bg-[#0b1a29] p-10 shadow-[0_24px_70px_-32px_rgba(0,0,0,0.9)] transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-400/25">
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  Software QA Engineer working in the insurance domain at Cognizant since September 2023. 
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
                  <div className="rounded-2xl bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight">{job.position}</h3>
                        <p className="text-primary-600 dark:text-primary-400 font-bold uppercase tracking-[0.2em] text-xs mt-1">{job.company}</p>
                      </div>
                      <div className="text-left md:text-right mt-2 md:mt-0">
                        <p className="text-gray-900 dark:text-gray-100 font-bold">{job.duration}</p>
                        <p className="text-gray-500 dark:text-gray-300 text-xs font-bold uppercase tracking-[0.2em] mt-0.5">{job.location}</p>
                      </div>
                    </div>
                    <ul className="space-y-4">
                      {job.responsibilities.map((responsibility) => (
                        <li key={responsibility} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-500 flex-shrink-0" aria-hidden="true"></span>
                          <span className="text-gray-600 dark:text-gray-300 leading-relaxed">{responsibility}</span>
                        </li>
                      ))}
                    </ul>

                    {'projects' in job && Array.isArray(job.projects) && job.projects.length > 0 && (
                      <div className="mt-10 border-t border-gray-100 pt-8 dark:border-gray-800">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
                          Key Projects
                        </p>
                        <div className="mt-5">
                          <FAQAccordion
                            faqs={job.projects.map((project) => ({
                              question: project.title,
                              answer: (
                                <ul className="space-y-3">
                                  {project.highlights.map((highlight) => (
                                    <li key={highlight} className="flex items-start gap-3">
                                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" aria-hidden="true"></span>
                                      <span>{highlight}</span>
                                    </li>
                                  ))}
                                </ul>
                              ),
                            }))}
                          />
                        </div>
                      </div>
                    )}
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
                  <div className="rounded-2xl bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-gray-50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 text-xs font-bold uppercase tracking-[0.2em] rounded"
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
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Education</h2>
              {education.map((edu, index) => (
                <ScrollReveal key={edu.degree} delay={index * 0.06} y={28} scale={0.95}>
                  <div className="rounded-2xl bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 leading-tight">{edu.degree}</h3>
                    <p className="text-primary-600 dark:text-primary-400 font-bold uppercase tracking-[0.2em] text-xs mt-1">{edu.field}</p>
                    <p className="text-gray-600 dark:text-gray-300 mt-4 font-medium">{edu.institution}</p>
                    {edu.cgpa && <p className="text-gray-500 dark:text-gray-300 text-xs font-bold uppercase tracking-[0.2em] mt-1">CGPA: {edu.cgpa}</p>}
                    <div className="flex justify-between items-center mt-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-300">
                      <span>{edu.duration}</span>
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Accomplishments</h2>
              <div className="space-y-4">
                {accomplishments.map((cert, index) => (
                  <ScrollReveal key={cert.name} delay={index * 0.06} y={24} scale={0.94}>
                    <div className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                      <ScrollReveal delay={0.04} y={14} scale={0.9}>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/30">

                          <span className="text-[10px] font-bold text-primary-700 dark:text-primary-300">QA</span>
                        </div>
                      </ScrollReveal>
                      <div className="flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-300">{cert.year}</p>
                        <h3 className="mt-1 text-sm font-semibold leading-6 text-gray-900 dark:text-gray-100">{cert.name}</h3>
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
