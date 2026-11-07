'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { projectsData } from '@/data/portfolio-info'
import React from 'react'

type Project = (typeof projectsData)[number]

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
  dialogRef: React.RefObject<HTMLDivElement | null>
  closeButtonRef: React.RefObject<HTMLButtonElement | null>
  iconMap: Record<string, React.ReactNode>
}

export function ProjectModal({
  project,
  onClose,
  dialogRef,
  closeButtonRef,
  iconMap,
}: ProjectModalProps) {
  if (!project) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ y: 20, scale: 0.98 }}
          animate={{ y: 0, scale: 1 }}
          exit={{ y: 20, scale: 0.98 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          aria-describedby="project-detail-summary"
          className="relative w-full max-w-3xl max-h-full overscroll-contain bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Modal Header/Hero */}
          <div className={`relative h-48 md:h-64 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
            <motion.div
              initial={{ y: 14, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ delay: 0.08, duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="text-8xl md:text-9xl text-white opacity-90"
            >
              {iconMap[project.icon]}
            </motion.div>

            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
              aria-label="Close project details"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="absolute bottom-4 left-6">
              <span
                className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-xl border ${project.status === 'Completed'
                    ? 'bg-slate-900/90 text-white border-white/20'
                    : 'bg-amber-100 text-amber-900 border-amber-200'
                  }`}
              >
                {project.status}
              </span>
            </div>
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 text-left">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 id="project-detail-title" className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-lg shadow-sm">
                  {project.duration} | {project.category}
                </p>
              </div>
              <p id="project-detail-summary" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {project.description}
              </p>
              {'personalNote' in project && project.personalNote && (
                <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300">
                  {project.personalNote}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium rounded-full shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {('repoUrl' in project && project.repoUrl) || ('deploymentUrl' in project && project.deploymentUrl) ? (
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 010 5.656l-3 3a4 4 0 01-5.656-5.656l1.5-1.5M10.172 13.828a4 4 0 010-5.656l3-3a4 4 0 115.656 5.656l-1.5 1.5" />
                  </svg>
                  Repository & Deployment
                </h4>
                <div className="flex flex-wrap gap-3">
                  {'repoUrl' in project && project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="premium-press inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                    >
                      GitHub
                    </a>
                  )}
                  {'deploymentUrl' in project && project.deploymentUrl && (
                    <a
                      href={project.deploymentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="premium-press inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700 shadow-sm transition-colors hover:bg-primary-100 dark:border-primary-900/40 dark:bg-primary-900/20 dark:text-primary-300 dark:hover:bg-primary-900/30"
                    >
                      Vercel
                    </a>
                  )}
                </div>
              </div>
            ) : null}

            {project.architecture && (
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  Architecture & System Context
                </h4>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            )}

            {project.testingScope && project.testingScope.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Testing Scope & Strategy
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.testingScope.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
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
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 shadow-sm"
                  >
                    <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-600 dark:text-green-400">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed font-medium">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.impact && (
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Quantified Results
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.impact.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 shadow-sm">
                      <p className="text-primary-700 dark:text-primary-300 text-sm font-medium leading-tight">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {'recentUpdates' in project && project.recentUpdates && project.recentUpdates.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-800 pb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Recent Iteration Work
                </h4>
                <ul className="space-y-3">
                  {project.recentUpdates.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" aria-hidden="true"></span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 flex justify-end">
            <Button onClick={onClose}>
              Close Details
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
