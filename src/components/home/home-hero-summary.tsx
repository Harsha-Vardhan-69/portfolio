'use client'

import { usePersonalization } from '@/contexts/personalization-context'
import { homeHero } from '@/data/portfolio-info'

export function HomeHeroSummary() {
  const { visitorName } = usePersonalization()

  return (
    <p
      className="max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 md:text-xl"
      aria-describedby="hero-heading"
    >
      {visitorName ? `Welcome back, ${visitorName}! ` : ''}
      {homeHero.summary}
    </p>
  )
}
