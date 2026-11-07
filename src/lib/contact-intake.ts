import { z } from 'zod'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const contactInputSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
  subject: z.string().optional(),
  company: z.string().optional(),
  role: z.string().optional(),
  message: z.string().optional(),
  honeypot: z.string().optional(),
})

export type ContactInput = z.infer<typeof contactInputSchema>

export type NormalizedContactInput = {
  name: string
  email: string
  subject: string
  company: string
  role: string
  message: string
}

export type ContactOutcome =
  | { status: 'accepted' }
  | { status: 'invalid'; errors: string[] }
  | { status: 'rate-limited' }
  | { status: 'unavailable'; reason: 'configuration' | 'rate-limit' | 'delivery' }
  | { status: 'invalid-email' }

export type ContactRateLimiter = {
  isLimited: (clientId: string) => Promise<boolean>
}

export type ContactDelivery = {
  deliver: (input: NormalizedContactInput) => Promise<'accepted' | 'invalid-email' | 'failed'>
}

export type ContactIntakeContext = {
  clientId: string
  rateLimiter?: ContactRateLimiter
  delivery?: ContactDelivery
}

export type ContactFieldErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string[]>>

function sanitizeSingleLine(value: string, maxLength: number) {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength)
}

function sanitizeMessage(value: string, maxLength: number) {
  return value.replace(/\r/g, '').trim().slice(0, maxLength)
}

export function normalizeContactInput(input: ContactInput): NormalizedContactInput {
  return {
    name: sanitizeSingleLine(input.name || '', 100),
    email: sanitizeSingleLine(input.email || '', 254).toLowerCase(),
    subject: sanitizeSingleLine(input.subject || '', 150),
    company: sanitizeSingleLine(input.company || '', 100),
    role: sanitizeSingleLine(input.role || '', 100),
    message: sanitizeMessage(input.message || '', 500),
  }
}

export function validateContactInput(input: ContactInput): string[] {
  return Object.values(getContactFieldErrors(input)).flat()
}

export function getContactFieldErrors(input: ContactInput): ContactFieldErrors {
  const normalized = normalizeContactInput(input)
  const errors: ContactFieldErrors = {}
  const add = (field: keyof ContactFieldErrors, message: string) => {
    errors[field] = [...(errors[field] || []), message]
  }

  if (!normalized.name) add('name', 'Name is required')
  if (normalized.name && normalized.name.length < 2) add('name', 'Name must be at least 2 characters')
  if (!normalized.email) add('email', 'Email is required')
  if (normalized.email && !emailPattern.test(normalized.email)) add('email', 'Email is invalid')
  if (!normalized.subject) add('subject', 'Subject is required')
  if (normalized.subject && normalized.subject.length < 5) add('subject', 'Subject must be at least 5 characters')
  if (!normalized.message) add('message', 'Message is required')
  if (normalized.message.length < 10) add('message', 'Message must be at least 10 characters')
  if ((input.message || '').trim().length > 500) add('message', 'Message must be under 500 characters')

  return errors
}

export async function submitContact(
  input: unknown,
  context: ContactIntakeContext,
): Promise<ContactOutcome> {
  const parsed = contactInputSchema.safeParse(input)
  if (!parsed.success) {
    return { status: 'invalid', errors: ['Invalid contact form fields'] }
  }

  if (parsed.data.honeypot) {
    return { status: 'invalid', errors: ['Spam detected'] }
  }

  const errors = validateContactInput(parsed.data)
  if (errors.length > 0) {
    return { status: 'invalid', errors }
  }

  if (!context.rateLimiter || !context.delivery) {
    return { status: 'unavailable', reason: 'configuration' }
  }

  try {
    if (await context.rateLimiter.isLimited(context.clientId)) {
      return { status: 'rate-limited' }
    }
  } catch (error) {
    console.error('Rate-limit provider error', error)
    return { status: 'unavailable', reason: 'rate-limit' }
  }

  try {
    const deliveryResult = await context.delivery.deliver(normalizeContactInput(parsed.data))
    if (deliveryResult === 'invalid-email') {
      return { status: 'invalid-email' }
    }
    if (deliveryResult === 'failed') {
      return { status: 'unavailable', reason: 'delivery' }
    }
    return { status: 'accepted' }
  } catch (error) {
    console.error('Contact delivery error', error)
    return { status: 'unavailable', reason: 'delivery' }
  }
}
