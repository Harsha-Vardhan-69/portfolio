import { NextResponse } from 'next/server'

type ContactRequest = {
  name: string
  email: string
  subject: string
  company?: string
  role?: string
  message: string
  honeypot?: string
}

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000 // 1 hour
const RATE_LIMIT_MAX = 5
const MAX_TRACKED_IDENTIFIERS = 5000
const MAX_BODY_SIZE_BYTES = 20_000
const requests = new Map<string, { count: number; windowStart: number; lastSeen: number }>()

function getClientIdentifier(request: Request) {
  return (
    request.headers.get('x-vercel-forwarded-for')?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  )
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

function pruneRateLimitMap(now: number) {
  requests.forEach((entry, key) => {
    if (now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
      requests.delete(key)
    }
  })

  if (requests.size <= MAX_TRACKED_IDENTIFIERS) return

  const entries: Array<[string, { count: number; windowStart: number; lastSeen: number }]> = []
  requests.forEach((entry, key) => {
    entries.push([key, entry])
  })
  entries.sort((a, b) => a[1].lastSeen - b[1].lastSeen)
  const overflow = requests.size - MAX_TRACKED_IDENTIFIERS
  for (let i = 0; i < overflow; i += 1) {
    requests.delete(entries[i][0])
  }
}

function rateLimited(clientId: string) {
  const now = Date.now()
  pruneRateLimitMap(now)

  const entry = requests.get(clientId)
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    requests.set(clientId, { count: 1, windowStart: now, lastSeen: now })
    return false
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    entry.lastSeen = now
    requests.set(clientId, entry)
    return true
  }

  entry.count += 1
  entry.lastSeen = now
  requests.set(clientId, entry)
  return false
}

function sanitizeSingleLine(value: string, maxLength: number) {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength)
}

function sanitizeMessage(value: string, maxLength: number) {
  return value.replace(/\r/g, '').trim().slice(0, maxLength)
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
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

  const clientId = getClientIdentifier(request)
  if (rateLimited(clientId)) {
    return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })
  }

  let body: ContactRequest
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 })
  }

  if (body.honeypot) {
    return NextResponse.json({ error: 'Spam detected' }, { status: 400 })
  }

  const name = sanitizeSingleLine(body.name || '', 100)
  const email = sanitizeSingleLine(body.email || '', 254).toLowerCase()
  const subject = sanitizeSingleLine(body.subject || '', 150)
  const company = sanitizeSingleLine(body.company || '', 100)
  const role = sanitizeSingleLine(body.role || '', 100)
  const rawMessage = body.message || ''
  const message = sanitizeMessage(rawMessage, 500)

  const errors: string[] = []
  if (!name) errors.push('Name is required')
  if (!email) errors.push('Email is required')
  if (email && !isValidEmail(email)) errors.push('Email is invalid')
  if (!subject) errors.push('Subject is required')
  if (subject && subject.length < 5) errors.push('Subject must be at least 5 characters')
  const messageLength = rawMessage.trim().length
  if (!messageLength) errors.push('Message is required')
  if (messageLength < 10) errors.push('Message must be at least 10 characters')
  if (messageLength > 500) errors.push('Message must be under 500 characters')

  if (errors.length) {
    return NextResponse.json({ error: errors.join(', ') }, { status: 400 })
  }

  const formId = process.env.FORMSPREE_FORM_ID
  if (!formId) {
    return NextResponse.json({ error: 'Contact form is not configured. Please set FORMSPREE_FORM_ID.' }, { status: 500 })
  }

  try {
    const forwarded = await fetch(`https://formspree.io/f/${formId}`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        name,
        email,
        company: company || 'Not specified',
        role: role || 'Not specified',
        subject,
        message,
        _subject: `Portfolio inquiry: ${subject}`,
        _replyto: email,
      }),
    })

    if (!forwarded.ok) {
      const detail = await forwarded.json().catch(() => ({}))
      console.error('Formspree request failed', { 
        status: forwarded.status, 
        statusText: forwarded.statusText,
        detail 
      })

      if (forwarded.status === 422) {
        return NextResponse.json(
          { error: 'The email address could not be verified by Formspree. Please check your email.' },
          { status: 422 }
        )
      }

      return NextResponse.json(
        { error: 'Message could not be sent. Please check your FORMSPREE_FORM_ID or try again later.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ status: 'ok' })
  } catch (error) {
    console.error('Contact endpoint error', error)
    return NextResponse.json(
      { error: 'Message could not be sent right now. Please try again later.' },
      { status: 502 }
    )
  }
}
