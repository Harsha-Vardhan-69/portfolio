import { describe, expect, it, vi } from 'vitest'
import { POST } from '@/app/api/contact/route'
import { submitContact, type ContactDelivery, type ContactRateLimiter } from '@/lib/contact-intake'

function request(body: string, headers: Record<string, string> = {}) {
  return new Request('https://portfolio.example/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      host: 'portfolio.example',
      ...headers,
    },
    body,
  })
}

const validBody = {
  name: 'Harsha',
  email: 'harsha@example.com',
  subject: 'Project inquiry',
  message: 'I would like to discuss a testing project.',
}

function adapters(
  limited = false,
  deliveryResult: Awaited<ReturnType<ContactDelivery['deliver']>> = 'accepted',
) {
  const rateLimiter: ContactRateLimiter = {
    isLimited: vi.fn().mockResolvedValue(limited),
  }
  const delivery: ContactDelivery = {
    deliver: vi.fn().mockResolvedValue(deliveryResult),
  }
  return { rateLimiter, delivery }
}

describe('contact intake module', () => {
  it('returns invalid field errors before using external adapters', async () => {
    const adapterSet = adapters()

    const outcome = await submitContact(
      { ...validBody, name: 'A' },
      { clientId: '203.0.113.10', ...adapterSet },
    )

    expect(outcome).toEqual({ status: 'invalid', errors: ['Name must be at least 2 characters'] })
    expect(adapterSet.rateLimiter.isLimited).not.toHaveBeenCalled()
  })

  it('returns a rate-limited outcome without delivering', async () => {
    const adapterSet = adapters(true)

    const outcome = await submitContact(validBody, { clientId: '203.0.113.10', ...adapterSet })

    expect(outcome).toEqual({ status: 'rate-limited' })
    expect(adapterSet.delivery.deliver).not.toHaveBeenCalled()
  })

  it('returns unavailable when an adapter fails', async () => {
    const adapterSet = adapters()
    vi.mocked(adapterSet.rateLimiter.isLimited).mockRejectedValue(new Error('provider down'))

    const outcome = await submitContact(validBody, { clientId: '203.0.113.10', ...adapterSet })

    expect(outcome).toEqual({ status: 'unavailable', reason: 'rate-limit' })
  })

  it('returns accepted after normalization and delivery', async () => {
    const adapterSet = adapters()

    const outcome = await submitContact({
      ...validBody,
      email: ' HARsha@Example.com ',
      company: 'Acme\r\nQA',
    }, { clientId: '203.0.113.10', ...adapterSet })

    expect(outcome).toEqual({ status: 'accepted' })
    expect(adapterSet.delivery.deliver).toHaveBeenCalledWith(expect.objectContaining({
      email: 'harsha@example.com',
      company: 'Acme QA',
    }))
  })
})

describe('contact route', () => {
  it('rejects valid JSON with an invalid shape', async () => {
    const response = await POST(request('null'))

    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ error: 'Invalid contact form fields' })
  })

  it('rejects bodies larger than the limit without forwarding them', async () => {
    const response = await POST(request(JSON.stringify({ message: 'x'.repeat(20_001) })))

    expect(response.status).toBe(413)
  })

  it('rejects requests from a different origin', async () => {
    const response = await POST(request(JSON.stringify(validBody), { origin: 'https://attacker.example' }))

    expect(response.status).toBe(403)
  })

  it('rejects non-JSON requests', async () => {
    const response = await POST(request(JSON.stringify(validBody), { 'Content-Type': 'text/plain' }))

    expect(response.status).toBe(415)
  })

  it('uses the same minimum name length as the client', async () => {
    const response = await POST(request(JSON.stringify({ ...validBody, name: 'A' })))

    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ error: 'Name must be at least 2 characters' })
  })

  it('returns unavailable when provider configuration is missing', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '')
    vi.stubEnv('FORMSPREE_FORM_ID', '')

    const response = await POST(request(JSON.stringify(validBody), {
      'x-forwarded-for': '203.0.113.10',
    }))

    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({
      error: 'Contact form is temporarily unavailable. Please try again later.',
    })
  })

  it('rate-limits through Upstash before forwarding a valid message', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'token')
    vi.stubEnv('FORMSPREE_FORM_ID', 'form')
    const fetchMock = vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify([{ result: 1 }, { result: 1 }])))
      .mockResolvedValueOnce(new Response(JSON.stringify({ ok: true }), { status: 200 }))

    const response = await POST(request(JSON.stringify(validBody), { 'x-forwarded-for': '203.0.113.10' }))

    expect(response.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(fetchMock.mock.calls[0][0]).toBe('https://redis.example/pipeline')
    expect(fetchMock.mock.calls[0][1]).toEqual(expect.objectContaining({
      headers: expect.objectContaining({ Authorization: 'Bearer token' }),
    }))
  })

  it('returns a safe unavailable response when delivery fails', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'token')
    vi.stubEnv('FORMSPREE_FORM_ID', 'form')
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify([{ result: 1 }, { result: 1 }])))
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: 'private detail' }), { status: 500 }))

    const response = await POST(request(JSON.stringify(validBody), { 'x-forwarded-for': '203.0.113.10' }))

    expect(response.status).toBe(502)
    expect(await response.json()).toEqual({
      error: 'Contact form is temporarily unavailable. Please try again later.',
    })
  })
})
