import { NextResponse } from 'next/server'
import {
  getResumeSourceUrl,
  isResumeFormat,
  RESUME_FILES,
  RESUME_REPO_CONFIG,
  type ResumeFormat,
} from '@/lib/resume-config'

type CachedResume = {
  buffer: ArrayBuffer
  fetchedAt: number
  contentLength: number
}

const resumeCache = new Map<ResumeFormat, CachedResume>()

export const dynamic = 'force-dynamic'

function buildResumeResponse(format: ResumeFormat, cached: CachedResume, download: boolean, cacheStatus: string) {
  const file = RESUME_FILES[format]

  return new NextResponse(cached.buffer.slice(0), {
    status: 200,
    headers: {
      'Content-Type': file.contentType,
      'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="${file.fileName}"`,
      'Cache-Control': 'no-store, max-age=0',
      'Content-Length': String(cached.contentLength),
      'X-Resume-Cache': cacheStatus,
    },
  })
}

function isFresh(cached: CachedResume | undefined) {
  return Boolean(cached && Date.now() - cached.fetchedAt < RESUME_REPO_CONFIG.cacheTtlMs)
}

function validateContentType(actual: string | null, expected: string) {
  if (!actual) return false

  const normalized = actual.toLowerCase()
  return normalized.includes(expected.toLowerCase()) || normalized.includes('application/octet-stream')
}

function validateContentLength(contentLength: number | null) {
  return Boolean(
    contentLength &&
      Number.isFinite(contentLength) &&
      contentLength >= RESUME_REPO_CONFIG.minBytes &&
      contentLength <= RESUME_REPO_CONFIG.maxBytes
  )
}

async function fetchLatestResume(format: ResumeFormat) {
  const file = RESUME_FILES[format]
  const resumeUrl = getResumeSourceUrl(format)

  const headResponse = await fetch(resumeUrl, {
    method: 'HEAD',
    headers: {
      Accept: file.contentType,
    },
    cache: 'no-store',
    next: { revalidate: 0 },
    signal: AbortSignal.timeout(5_000),
  })

  if (!headResponse.ok) {
    throw new Error(`Resume HEAD request failed with status ${headResponse.status}`)
  }

  const headContentType = headResponse.headers.get('content-type')
  if (!validateContentType(headContentType, file.contentType)) {
    throw new Error(`Unexpected resume content type: ${headContentType || 'missing'}`)
  }

  const headContentLength = Number(headResponse.headers.get('content-length'))
  if (!validateContentLength(headContentLength)) {
    throw new Error(`Unexpected resume size from HEAD: ${String(headContentLength)}`)
  }

  const getResponse = await fetch(resumeUrl, {
    headers: {
      Accept: file.contentType,
    },
    cache: 'no-store',
    next: { revalidate: 0 },
    signal: AbortSignal.timeout(10_000),
  })

  if (!getResponse.ok) {
    throw new Error(`Resume GET request failed with status ${getResponse.status}`)
  }

  const getContentType = getResponse.headers.get('content-type')
  if (!validateContentType(getContentType, file.contentType)) {
    throw new Error(`Unexpected resume download content type: ${getContentType || 'missing'}`)
  }

  const buffer = await getResponse.arrayBuffer()
  if (!validateContentLength(buffer.byteLength)) {
    throw new Error(`Unexpected resume download size: ${buffer.byteLength}`)
  }

  const cached: CachedResume = {
    buffer,
    fetchedAt: Date.now(),
    contentLength: buffer.byteLength,
  }
  resumeCache.set(format, cached)
  return cached
}

export async function GET(
  request: Request,
  context: { params: Promise<{ format: string }> }
) {
  const { format } = await context.params

  if (!isResumeFormat(format)) {
    return NextResponse.json({ error: 'Unsupported resume format' }, { status: 404 })
  }

  const { searchParams } = new URL(request.url)
  const download = searchParams.get('download') === '1'
  const cached = resumeCache.get(format)

  if (isFresh(cached)) {
    return buildResumeResponse(format, cached as CachedResume, download, 'fresh')
  }

  try {
    const latest = await fetchLatestResume(format)
    return buildResumeResponse(format, latest, download, cached ? 'refreshed' : 'miss')
  } catch (error) {
    console.error('Resume proxy failed', error)

    if (cached) {
      return buildResumeResponse(format, cached, download, 'stale')
    }

    return NextResponse.json(
      { error: 'Latest resume could not be fetched right now.' },
      { status: 502 }
    )
  }
}
