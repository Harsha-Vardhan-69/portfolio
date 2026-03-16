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

const IconShield = () => (
  <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 5 6v6a11 11 0 0 0 7 9 11 11 0 0 0 7-9V6z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.5 11.2 15 15 10" />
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
    title: 'MFA Implementation Testing',
    description:
      'Led QA activities for the Identity Access Management rollout across Hanover agent login systems.',
    category: 'Automation',
    tags: ['Selenium', 'Java', 'TestNG', 'MFA', 'OTP Automation'],
    icon: <IconShield />,
    color: 'from-blue-500 to-blue-600',
    status: 'Completed',
    duration: '6 months',
    highlights: [
      'Led QA as sole tester for MFA rollout',
      'Designed and executed 500+ test cases',
      'Automated OTP retrieval using Power Automate',
      'Reduced regression time by ~70%',
    ],
  },
  {
    id: 2,
    title: 'Insurance API Integration',
    description:
      'SOAP API testing for insurance quotability integrations by replicating vendor requests.',
    category: 'API',
    tags: ['SOAP UI', 'XML', 'SQL', 'API Testing'],
    icon: <IconCloud />,
    color: 'from-green-500 to-green-600',
    status: 'Completed',
    duration: '4 months',
    highlights: [
      'Validated XML request/response payloads',
      'Developed regression suites in SOAP UI',
      'Backend database validation using SQL',
      'Supported 6-8 production releases',
    ],
  },
  {
    id: 3,
    title: 'Lynx App Modernization',
    description:
      'Functional testing of a full application rewrite from legacy VBScript to a Java-based platform.',
    category: 'Automation',
    tags: ['Selenium', 'Java', 'TestNG', 'POM', 'Migration'],
    icon: <IconChip />,
    color: 'from-purple-500 to-purple-600',
    status: 'Completed',
    duration: '8 months',
    highlights: [
      'Verified parity between legacy and modernized app',
      'Designed 1000+ functional test cases',
      'Developed POM-based Selenium framework',
      'Identified 300+ defects during testing',
    ],
  },
  {
    id: 4,
    title: 'WCA Policy Center Testing',
    description:
      'Functional and integration testing for Workers Compensation (WCA) policy management platform.',
    category: 'Manual',
    tags: ['HP ALM', 'Agile', 'Integration', 'Policy Management'],
    icon: <IconMobile />,
    color: 'from-orange-500 to-orange-600',
    status: 'Completed',
    duration: '12 months',
    highlights: [
      'Designed 5000+ test cases across 15+ sprints',
      'Validated complex rating and premium logic',
      'Coordinated activities within a 7-member QA team',
      'Managed defects through HP ALM lifecycle',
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
