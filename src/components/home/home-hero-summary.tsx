'use client'

import { usePersonalization } from '@/contexts/personalization-context'

export function HomeHeroSummary() {
  const { visitorName } = usePersonalization()

  return (
    <p
      className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed"
      aria-describedby="hero-heading"
    >
      {visitorName ? `Welcome back, ${visitorName}! ` : ''}
      I specialize in delivering high-quality software through robust automation frameworks, API testing, and comprehensive QA strategies for automation-heavy, API-rich enterprise applications.
    </p>
  )
}
