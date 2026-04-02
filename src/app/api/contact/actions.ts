'use server'

import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(500, 'Message must be 500 characters or less'),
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
  }

  const validated = contactSchema.safeParse(rawData)

  if (!validated.success) {
    return {
      success: false,
      message: 'Please check the form for errors.',
      errors: validated.error.flatten().fieldErrors,
    }
  }

  // Simulate API delay or Formspree integration
  try {
    const response = await fetch(process.env.FORMSPREE_URL!, {
      method: 'POST',
      body: JSON.stringify(validated.data),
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
      return {
        success: false,
        message: 'Something went wrong. Please try again later.',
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
