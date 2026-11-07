import { describe, expect, it } from 'vitest'
import { calculateReadingTime, cn, formatDate, slugify } from '@/lib/utils'

describe('utility helpers', () => {
  it('merges conflicting Tailwind classes', () => {
    expect(cn('px-2', 'px-4', undefined, 'text-sm')).toBe('px-4 text-sm')
  })

  it('creates clean URL slugs', () => {
    expect(slugify('  QA & Automation Testing!  ')).toBe('qa-automation-testing')
  })

  it('formats ISO dates for the portfolio locale', () => {
    expect(formatDate('2026-01-15T12:00:00Z')).toBe('January 15, 2026')
  })

  it('rounds reading time up to the next minute', () => {
    expect(calculateReadingTime('word '.repeat(201))).toBe(2)
  })
})
