import { describe, expect, it } from 'vitest'
import { getResumeSourceUrl, isResumeFormat, RESUME_FILES } from '@/lib/resume-config'

describe('resume configuration', () => {
  it('accepts only supported resume formats', () => {
    expect(isResumeFormat('pdf')).toBe(true)
    expect(isResumeFormat('docx')).toBe(true)
    expect(isResumeFormat('txt')).toBe(false)
  })

  it('builds the expected GitHub raw-file URL', () => {
    expect(getResumeSourceUrl('pdf')).toContain(`/main/${RESUME_FILES.pdf.fileName}`)
    expect(getResumeSourceUrl('pdf')).toMatch(/^https:\/\/raw\.githubusercontent\.com\//)
  })
})
