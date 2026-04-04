'use client'

import { useMemo, useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { projectsData } from '@/data/portfolio-info'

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

const iconMap: Record<(typeof projectsData)[number]['icon'], React.ReactNode> = {
  Shield: <IconShield />,
  Cloud: <IconCloud />,
  Chip: <IconChip />,
  Mobile: <IconMobile />,
}

type Project = (typeof projectsData)[number]

export function ProjectsGridClient() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastFocusedElementRef = useRef<HTMLElement | null>(null)

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projectsData.map((project) => project.category)))],
    []
  )

  useEffect(() => {
    if (!selectedProject) {
      return
    }

    lastFocusedElementRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
        return
      }

      if (e.key !== 'Tab' || !dialogRef.current) {
        return
      }

      const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )

      if (!focusableElements.length) {
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault()
        lastElement.focus()
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault()
        firstElement.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    return () => {
      document.body.style.overflow = 'unset'
      document.removeEventListener('keydown', handleKeyDown)
      lastFocusedElementRef.current?.focus()
    }
  }, [selectedProject])

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectsData
    return projectsData.filter((project) => project.category === selectedCategory)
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, index) => (
          <motion.button
            key={project.id}
            type="button"
            initial={{ opacity: 0, y: 52, scale: 0.93 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.58,
              delay: index * 0.07,
              type: 'spring',
              stiffness: 110,
              damping: 16,
            }}
            onClick={() => setSelectedProject(project)}
            className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-white text-left shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 focus-interactive dark:bg-gray-900 dark:hover:ring-primary-400/25"
            aria-haspopup="dialog"
            aria-label={`${project.title}. ${project.description}. Open project details.`}
          >
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.surface} opacity-70 transition-opacity duration-500 group-hover:opacity-100`}
              aria-hidden="true"
            />
            <div className={`relative h-36 bg-gradient-to-br ${project.color} flex items-center justify-center rounded-t-[calc(1rem-1px)]`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.72, y: 20, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: 0.1 + (index * 0.05), type: 'spring', stiffness: 120, damping: 16 }}
                className="rounded-3xl border border-white/20 bg-black/10 p-4 text-6xl opacity-95 shadow-lg backdrop-blur-sm dark:bg-white/10"
              >
                {iconMap[project.icon]}
              </motion.div>
              <div className="absolute top-4 right-4 z-10">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${project.status === 'Completed'
                      ? 'bg-slate-900/80 text-white shadow-lg backdrop-blur-md border border-white/20'
                      : 'bg-amber-100/90 text-amber-900 shadow-lg backdrop-blur-md border border-amber-200'
                    }`}
                >
                  {project.status}
                </span>
              </div>
            </div>

            <div className="relative z-10 p-6 space-y-4 flex-1 flex flex-col">
              <div className="space-y-1">
                <p className={`text-xs font-bold uppercase tracking-[0.2em] ${project.accent}`}>
                  {project.category}
                </p>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 leading-tight">{project.title}</h3>
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500">
                  {project.duration}
                </p>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider rounded shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="px-2 py-0.5 bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider rounded shadow-sm">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p className="text-center py-12 text-gray-500 dark:text-gray-400">No projects found in this category.</p>
      )}

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-detail-title"
              aria-describedby="project-detail-summary"
              className="relative w-full max-w-3xl max-h-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal Header/Hero */}
              <div className={`relative h-48 md:h-64 bg-gradient-to-br ${selectedProject.color} flex items-center justify-center`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="text-8xl md:text-9xl text-white opacity-90"
                >
                  {iconMap[selectedProject.icon]}
                </motion.div>

                <button
                  ref={closeButtonRef}
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
                  aria-label="Close project details"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="absolute bottom-4 left-6">
                  <span
                    className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-xl border ${selectedProject.status === 'Completed'
                        ? 'bg-slate-900/90 text-white border-white/20'
                        : 'bg-amber-100 text-amber-900 border-amber-200'
                      }`}
                  >
                    {selectedProject.status}
                  </span>
                </div>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 text-left">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 id="project-detail-title" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-lg shadow-sm">
                      {selectedProject.duration} | {selectedProject.category}
                    </p>
                  </div>
                  <p id="project-detail-summary" className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {selectedProject.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-full shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.architecture && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                      <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      Architecture & System Context
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {selectedProject.architecture}
                    </p>
                  </div>
                )}

                {selectedProject.testingScope && selectedProject.testingScope.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                      <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Testing Scope & Strategy
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedProject.testingScope.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary-500 flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Key Highlights & Impact
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <motion.li
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + (idx * 0.1) }}
                        key={highlight}
                        className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 shadow-sm"
                      >
                        <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-600 dark:text-green-400">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed font-medium">{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {selectedProject.impact && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                      <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      Quantified Results
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {selectedProject.impact.map((item, idx) => (
                        <div key={idx} className="p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 shadow-sm">
                          <p className="text-primary-700 dark:text-primary-300 text-sm font-medium leading-tight">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 flex justify-end">
                <Button onClick={() => setSelectedProject(null)}>
                  Close Details
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
