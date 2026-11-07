import { NextResponse } from 'next/server'
import { isIP } from 'node:net'
import {
  submitContact,
  type ContactDelivery,
  type ContactRateLimiter,
  type NormalizedContactInput,
} from '@/lib/contact-intake'

const RATE_LIMIT_WINDOW_SECONDS = 60 * 60
const RATE_LIMIT_MAX = 3
const MAX_BODY_SIZE_BYTES = 20_000

function getClientIdentifier(request: Request) {
  const candidates = [
    request.headers.get('x-vercel-forwarded-for'),
    request.headers.get('x-forwarded-for'),
    request.headers.get('x-real-ip'),
  ]
    .flatMap((value) => value?.split(',') || [])
    .map((value) => value.trim())
    .filter((value) => isIP(value) > 0)

  if (candidates[0]) {
    return candidates[0]
  }

  const fallbackSource = [
    request.headers.get('user-agent') || 'unknown-agent',
    request.headers.get('accept-language') || 'unknown-language',
  ].join('|')
  let hash = 0
  for (const character of fallbackSource) {
    hash = (hash * 31 + character.charCodeAt(0)) | 0
  }
  console.warn('Contact request has no trustworthy client address; using stable fallback')
  return `fallback:${Math.abs(hash)}`
}

function hasAllowedOrigin(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin) return true

  const host = request.headers.get('host')
  if (!host) return false

  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

function createUpstashRateLimiter(): ContactRateLimiter | undefined {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return undefined

  return {
    async isLimited(clientId) {
      const key = `contact-rate-limit:${encodeURIComponent(clientId)}`
      const response = await fetch(`${url}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', key],
          ['EXPIRE', key, RATE_LIMIT_WINDOW_SECONDS],
        ]),
        signal: AbortSignal.timeout(2_000),
      })

      if (!response.ok) {
        throw new Error(`Rate-limit provider failed with status ${response.status}`)
      }

      const result: unknown = await response.json()
      if (
        !Array.isArray(result) ||
        typeof result[0] !== 'object' ||
        result[0] === null ||
        !('result' in result[0]) ||
        typeof result[0].result !== 'number'
      ) {
        throw new Error('Rate-limit provider returned an invalid response')
      }

      return result[0].result > RATE_LIMIT_MAX
    },
  }
}

function createFormspreeDelivery(): ContactDelivery | undefined {
  const formId = process.env.FORMSPREE_FORM_ID
  if (!formId) return undefined

  return {
    async deliver(input: NormalizedContactInput) {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({
          ...input,
          company: input.company || 'Not specified',
          role: input.role || 'Not specified',
          _subject: `Portfolio inquiry: ${input.subject}`,
          _replyto: input.email,
        }),
      })

      if (response.ok) return 'accepted'
      if (response.status === 422) return 'invalid-email'

      const detail = await response.json().catch(() => ({}))
      console.error('Formspree request failed', {
        status: response.status,
        statusText: response.statusText,
        detail,
      })
      return 'failed'
    },
  }
}

async function readBody(request: Request) {
  if (!request.body) return {}

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      total += value.byteLength
      if (total > MAX_BODY_SIZE_BYTES) {
        await reader.cancel()
        throw new Error('PAYLOAD_TOO_LARGE')
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  const body = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    body.set(chunk, offset)
    offset += chunk.byteLength
  }

  return JSON.parse(new TextDecoder().decode(body)) as unknown
}

function outcomeResponse(outcome: Awaited<ReturnType<typeof submitContact>>) {
  switch (outcome.status) {
    case 'accepted':
      return NextResponse.json({ status: 'ok' })
    case 'invalid':
      return NextResponse.json({ error: outcome.errors.join(', ') }, { status: 400 })
    case 'invalid-email':
      return NextResponse.json(
        { error: 'The email address could not be verified by Formspree. Please check your email.' },
        { status: 422 },
      )
    case 'rate-limited':
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
    case 'unavailable':
      return NextResponse.json(
        { error: 'Contact form is temporarily unavailable. Please try again later.' },
        { status: outcome.reason === 'configuration' ? 503 : 502 },
      )
  }
}

export async function POST(request: Request) {
  if (!hasAllowedOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden origin' }, { status: 403 })
  }

  const contentType = request.headers.get('content-type') || ''
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json({ error: 'Content-Type must be application/json' }, { status: 415 })
  }

  const contentLength = Number(request.headers.get('content-length') || '0')
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_SIZE_BYTES) {
    return NextResponse.json({ error: 'Payload too large' }, { status: 413 })
  }

  let body: unknown
  try {
    body = await readBody(request)
  } catch (error) {
    if (error instanceof Error && error.message === 'PAYLOAD_TOO_LARGE') {
      return NextResponse.json({ error: 'Payload too large' }, { status: 413 })
    }
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 })
  }

  const outcome = await submitContact(body, {
    clientId: getClientIdentifier(request),
    rateLimiter: createUpstashRateLimiter(),
    delivery: createFormspreeDelivery(),
  })

  return outcomeResponse(outcome)
}
