'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

const IconChip = () => (
  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="7" y="7" width="10" height="10" rx="2" />
    <path d="M9 9h6v6H9z" />
    <path d="M3 10h2m14 0h2M3 14h2m14 0h2M10 3v2m0 14v2m4-18v2m0 14v2" strokeLinecap="round" />
  </svg>
)

const IconCloud = () => (
  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17h10a4 4 0 0 0 0-8 5 5 0 0 0-9.7-1.3A3.5 3.5 0 0 0 7 17Z" />
  </svg>
)

const IconMobile = () => (
  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 17h2" />
  </svg>
)

const IconBolt = () => (
  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 3 6 14h5l-1 7 7-11h-5z" />
  </svg>
)

const IconShield = () => (
  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 5 6v6a11 11 0 0 0 7 9 11 11 0 0 0 7-9V6z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.5 11.2 15 15 10" />
  </svg>
)

const IconDevops = () => (
  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 12a4 4 0 0 1 7.2-2.4L12 12l.8-2.4A4 4 0 1 1 20 12a4 4 0 0 1-7.2 2.4L12 12l-.8 2.4A4 4 0 0 1 4 12Z" />
  </svg>
)

type Project = {
  id: number
  title: string
  description: string
  category: string
  tags: string[]
  icon: React.ReactNode
  color: string
  status: string
  duration: string
  highlights: string[]
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Automation Framework',
    description:
      'Selenium WebDriver framework for end-to-end testing with data-driven execution.',
    category: 'Automation',
    tags: ['Selenium', 'TestNG', 'Java', 'Maven', 'Jenkins'],
    icon: <IconChip />,
    color: 'from-blue-500 to-blue-600',
    status: 'Completed',
    duration: '3 months',
    highlights: [
      'Reduced manual testing effort by 70%',
      'Implemented Page Object Model design pattern',
      'Integrated with CI/CD pipeline using Jenkins',
      'Covered critical user journeys',
    ],
  },
  {
    id: 2,
    title: 'Banking API Test Suite',
    description:
      'API testing framework for banking services focusing on security, performance, and data integrity.',
    category: 'API',
    tags: ['REST Assured', 'Postman', 'JSON', 'OAuth', 'Java'],
    icon: <IconCloud />,
    color: 'from-green-500 to-green-600',
    status: 'Completed',
    duration: '2 months',
    highlights: [
      'Validated 150+ API endpoints',
      'Implemented security testing protocols',
      'Automated response and schema validation',
      'Built reusable test data management',
    ],
  },
  {
    id: 3,
    title: 'Mobile App Testing Strategy',
    description:
      'Manual test strategy across iOS and Android for usability, compatibility, and functionality.',
    category: 'Manual',
    tags: ['Mobile Testing', 'iOS', 'Android', 'Usability', 'Cross-platform'],
    icon: <IconMobile />,
    color: 'from-purple-500 to-purple-600',
    status: 'Completed',
    duration: '4 months',
    highlights: [
      'Tested across 25+ device configurations',
      'Identified and documented 200+ scenarios',
      'Defined app store release quality checks',
      'Improved app rating through quality fixes',
    ],
  },
  {
    id: 4,
    title: 'Performance Load Testing',
    description:
      'Performance testing for high-traffic web applications with JMeter and monitoring.',
    category: 'Performance',
    tags: ['JMeter', 'Performance', 'Load Testing', 'Monitoring', 'AWS'],
    icon: <IconBolt />,
    color: 'from-orange-500 to-orange-600',
    status: 'Completed',
    duration: '2 months',
    highlights: [
      'Simulated 10,000+ concurrent users',
      'Identified high-impact bottlenecks',
      'Improved response time by 45%',
      'Created dashboards for monitoring',
    ],
  },
  {
    id: 5,
    title: 'Security Testing Assessment',
    description:
      'Security testing with vulnerability assessment and compliance verification.',
    category: 'Security',
    tags: ['OWASP', 'Security', 'Vulnerability', 'Penetration Testing'],
    icon: <IconShield />,
    color: 'from-red-500 to-red-600',
    status: 'In Progress',
    duration: '3 months',
    highlights: [
      'Executed OWASP Top 10 assessment',
      'Added repeatable security test checks',
      'Created security testing checklist',
      'Reduced known vulnerabilities',
    ],
  },
  {
    id: 6,
    title: 'Continuous Testing Pipeline',
    description:
      'Continuous testing integration with automated execution, reporting, and quality gates.',
    category: 'Automation',
    tags: ['DevOps', 'CI/CD', 'Docker', 'Kubernetes', 'Jenkins'],
    icon: <IconDevops />,
    color: 'from-teal-500 to-teal-600',
    status: 'Completed',
    duration: '4 months',
    highlights: [
      'Integrated testing in CI/CD',
      'Reduced deployment lead time',
      'Implemented automated quality gates',
      'Centralized test reporting',
    ],
  },
]

const categories = ['All', 'Automation', 'Manual', 'API', 'Performance', 'Security']

export function ProjectsGridClient() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects
    return projects.filter((project) => project.category === selectedCategory)
  }, [selectedCategory])

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="transition-all duration-200 whitespace-nowrap"
            aria-pressed={selectedCategory === category}
            aria-label={`Filter projects by ${category}`}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 52, scale: 0.93 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: 0.58,
              delay: index * 0.07,
              type: 'spring',
              stiffness: 110,
              damping: 16,
            }}
            className="group h-full rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:-translate-y-1 flex flex-col"
          >
            <div className={`relative h-32 bg-gradient-to-br ${project.color} flex items-center justify-center rounded-t-xl`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.72, y: 20, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                viewport={{ once: false, amount: 0.6 }}
                transition={{ duration: 0.5, delay: 0.1 + (index * 0.05), type: 'spring', stiffness: 120, damping: 16 }}
                className="text-6xl opacity-80"
              >
                {project.icon}
              </motion.div>
              <div className="absolute top-4 right-4 z-10">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Completed'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}
                >
                  {project.status}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{project.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {project.duration} | {project.category}
                </p>
              </div>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-md"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-md">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-gray-200 dark:border-gray-700 mt-auto">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Key Highlights</h4>
                <ul className="space-y-1">
                  {project.highlights.slice(0, 2).map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-400">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" aria-hidden="true"></span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p className="text-center py-12 text-gray-500 dark:text-gray-400">No projects found in this category.</p>
      )}
    </div>
  )
}
