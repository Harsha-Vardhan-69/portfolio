'use server'

import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(500, 'Message must be 500 characters or less'),
  website: z.string().max(100).optional(), // Honeypot field
})

export type FormState = {
  success: boolean
  message: string
  errors?: Record<string, string[]>
}

export async function sendContactMessage(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawData = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
    website: formData.get('website') || '',
  }

  const validated = contactSchema.safeParse(rawData)

  if (!validated.success) {
    return {
      success: false,
      message: 'Please check the form for errors.',
      errors: validated.error.flatten().fieldErrors,
    }
  }

  // Honeypot check: if 'website' field is filled, it's likely a bot
  if (validated.data.website) {
    console.warn('Bot detected: Honeypot field filled.')
    return {
      success: true, // Return success to deceive the bot
      message: 'Thank you! Your message has been sent successfully.',
    }
  }

  // Simulate API delay or Formspree integration
  try {
    const formId = process.env.FORMSPREE_FORM_ID
    if (!formId) {
      return {
        success: false,
        message: 'Contact form is not configured. Please set FORMSPREE_FORM_ID.',
      }
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { website, ...formDataToSubmit } = validated.data;

    const response = await fetch(`https://formspree.io/f/${formId}`, {
      method: 'POST',
      body: JSON.stringify({
        ...formDataToSubmit,
        _subject: `New Portfolio Message: ${validated.data.subject}`,
        _replyto: validated.data.email,
      }),
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    })

    if (response.ok) {
      return {
        success: true,
        message: 'Thank you! Your message has been sent successfully.',
      }
    } else {
      const errorData = await response.json().catch(() => ({}))
      console.error('Formspree submission failed:', {
        status: response.status,
        statusText: response.statusText,
        errorData
      })
      
      // Handle common Formspree errors
      if (response.status === 422) {
        return {
          success: false,
          message: 'The email address could not be verified by Formspree. Please check your email.',
        }
      }

      return {
        success: false,
        message: 'Message could not be sent. Please check your FORMSPREE_FORM_ID or try again later.',
      }
    }
  } catch (error) {
    console.error('Failed to send contact message:', error)
    return {
      success: false,
      message: 'Network error. Please try again later.',
    }
  }
}
