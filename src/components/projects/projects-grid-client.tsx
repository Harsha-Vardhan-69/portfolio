'use client'

import { useMemo, useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { StaggerGroup, StaggerItem } from '@/components/ui/stagger-group'
import { projectsData } from '@/data/portfolio-info'
import {
  IconChip,
  IconCloud,
  IconMobile,
  IconShield
} from '@/components/ui/icons'
import { ProjectModal } from './project-modal'

const iconMap: Record<(typeof projectsData)[number]['icon'], React.ReactNode> = {
  Shield: <IconShield className="text-white" />,
  Cloud: <IconCloud className="text-white" />,
  Chip: <IconChip className="text-white" />,
  Mobile: <IconMobile className="text-white" />,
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
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
        <div className="flex w-max gap-3 sm:w-auto sm:flex-wrap sm:justify-center">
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
      </div>

      <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8" stagger={0.08}>
        {filteredProjects.map((project) => (
          <StaggerItem key={project.id} y={24}>
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-white text-left shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 focus-interactive dark:bg-gray-900 dark:hover:ring-primary-400/25"
              aria-haspopup="dialog"
              aria-label={`${project.title}. ${project.description}. Open project details.`}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.surface} opacity-70 transition-opacity duration-500 group-hover:opacity-100`}
                aria-hidden="true"
              />
              <div className={`relative flex h-36 items-center justify-center rounded-t-[calc(1rem-1px)] bg-gradient-to-br ${project.color}`}>
                <div className="rounded-3xl border border-white/20 bg-black/10 p-4 text-6xl opacity-95 shadow-lg backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105 dark:bg-white/10">
                  {iconMap[project.icon]}
                </div>
                <div className="absolute top-4 right-4 z-10">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${project.status === 'Completed'
                        ? 'border border-white/20 bg-slate-900/80 text-white shadow-lg backdrop-blur-md'
                        : 'border border-amber-200 bg-amber-100/90 text-amber-900 shadow-lg backdrop-blur-md'
                      }`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="relative z-10 flex flex-1 flex-col space-y-4 p-6">
                <div className="space-y-1">
                  <p className={`text-xs font-bold uppercase tracking-[0.2em] ${project.accent}`}>
                    {project.category}
                  </p>
                  <h3 className="text-xl font-bold leading-tight text-gray-900 dark:text-gray-100">{project.title}</h3>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-300">
                    {project.duration}
                  </p>
                </div>

                <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-gray-500 shadow-sm bg-gray-50 dark:bg-gray-800/50 dark:text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-gray-500 shadow-sm bg-gray-50 dark:bg-gray-800/50 dark:text-gray-300">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </button>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {filteredProjects.length === 0 && (
        <p className="text-center py-12 text-gray-500 dark:text-gray-300">No projects found in this category.</p>
      )}

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        dialogRef={dialogRef}
        closeButtonRef={closeButtonRef}
        iconMap={iconMap}
      />
    </div>
  )
}
