'use client'

import { usePersonalization } from '@/contexts/personalization-context'
import { homeHero } from '@/data/portfolio-info'

export function HomeHeroSummary() {
  const { visitorName } = usePersonalization()

  return (
    <p
      className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
      aria-describedby="hero-heading"
    >
      {visitorName ? `Welcome back, ${visitorName}! ` : ''}
      {homeHero.summary}
    </p>
  )
}
