export const RESUME_REPO_CONFIG = {
  owner: 'Harsha-Vardhan-69',
  name: 'harsha-resume',
  branch: 'main',
  cacheTtlMs: 10 * 60 * 1000,
  minBytes: 10_000,
  maxBytes: 5_000_000,
} as const

export const RESUME_FILES = {
  pdf: {
    fileName: 'HarshaVardhan_QA_Engineer_Resume.pdf',
    contentType: 'application/pdf',
    apiPath: '/api/resume/pdf',
  },
  docx: {
    fileName: 'HarshaVardhan_QA_Engineer_Resume.docx',
    contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    apiPath: '/api/resume/docx',
  },
} as const

export type ResumeFormat = keyof typeof RESUME_FILES

export function isResumeFormat(value: string): value is ResumeFormat {
  return value in RESUME_FILES
}

export function getResumeSourceUrl(format: ResumeFormat) {
  const file = RESUME_FILES[format]
  const { owner, name, branch } = RESUME_REPO_CONFIG
  return `https://raw.githubusercontent.com/${owner}/${name}/${branch}/${file.fileName}`
}
