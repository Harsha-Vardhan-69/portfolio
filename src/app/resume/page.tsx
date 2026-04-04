import type { Metadata } from 'next'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { ResumeActions } from '@/components/resume/resume-actions'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

import { resumeExperience as experience, resumeEducation as education, resumeSkills as skills, resumeCertifications as certifications } from '@/data/portfolio-info'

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
    <main className="min-h-screen" id="main-content">
      <Section className="pt-12 pb-20 md:pt-20 md:pb-32 relative overflow-hidden">
        <Container>
          <div className="text-center space-y-10 max-w-4xl mx-auto">
            <ScrollReveal y={24} scale={0.97} className="space-y-8">
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-gray-100 font-serif tracking-tight leading-tight">
                Resume
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                QA Engineer with 2.5+ years of experience in the insurance domain, specializing in 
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
              <div className="rounded-2xl bg-white p-10 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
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
                  <div className="rounded-2xl bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight">{job.position}</h3>
                        <p className="text-primary-600 dark:text-primary-400 font-bold uppercase tracking-[0.2em] text-xs mt-1">{job.company}</p>
                      </div>
                      <div className="text-left md:text-right mt-2 md:mt-0">
                        <p className="text-gray-900 dark:text-gray-100 font-bold">{job.duration}</p>
                        <p className="text-gray-400 dark:text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mt-0.5">{job.location}</p>
                      </div>
                    </div>
                    <ul className="space-y-4">
                      {job.responsibilities.map((responsibility) => (
                        <li key={responsibility} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-500 flex-shrink-0" aria-hidden="true"></span>
                          <span className="text-gray-600 dark:text-gray-400 leading-relaxed">{responsibility}</span>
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
                  <div className="rounded-2xl bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 leading-tight">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-[0.2em] rounded"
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
                    <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">{edu.institution}</p>
                    {edu.cgpa && <p className="text-gray-400 dark:text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">CGPA: {edu.cgpa}</p>}
                    <div className="flex justify-between items-center mt-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                      <span>{edu.duration}</span>
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Certifications</h2>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <ScrollReveal key={cert.name} delay={index * 0.06} y={24} scale={0.94}>
                    <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
                      <ScrollReveal delay={0.04} y={14} scale={0.9}>
                        <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">

                          <span className="text-xs font-bold text-primary-700 dark:text-primary-300">QA</span>
                        </div>
                      </ScrollReveal>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 dark:text-gray-100 leading-tight">{cert.name}</h3>
                        <p className="text-gray-400 dark:text-gray-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">{cert.year}</p>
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
