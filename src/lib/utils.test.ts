import { describe, it, expect } from 'vitest'
import { cn, formatDate, slugify, calculateReadingTime } from './utils'

describe('utils', () => {
  describe('cn', () => {
    it('merges tailwind classes correctly', () => {
      expect(cn('p-4', 'p-2')).toBe('p-2')
      expect(cn('text-red-500', 'bg-blue-500')).toBe('text-red-500 bg-blue-500')
    })
  })

  describe('formatDate', () => {
    it('formats date correctly', () => {
      expect(formatDate('2024-03-14')).toBe('March 14, 2024')
    })
  })

  describe('slugify', () => {
    it('converts strings to slugs', () => {
      expect(slugify('Hello World')).toBe('hello-world')
      expect(slugify('Next.js is Great!')).toBe('nextjs-is-great')
      expect(slugify('  Trim Me  ')).toBe('trim-me')
    })
  })

  describe('calculateReadingTime', () => {
    it('calculates reading time based on word count', () => {
      const content = 'word '.repeat(400) // 400 words
      expect(calculateReadingTime(content)).toBe(2) // 400 / 200 = 2
    })
  })
})
