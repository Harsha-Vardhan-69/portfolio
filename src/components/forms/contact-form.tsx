'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { usePersonalization } from '@/contexts/personalization-context'
import { Button } from '@/components/ui/button'

interface ContactFormProps {
  onSuccess?: () => void
  onError?: (error: string) => void
  className?: string
}

type FormState = {
  success: boolean
  message: string
  errors?: Partial<Record<'name' | 'email' | 'subject' | 'message', string[]>>
}

export function ContactForm({ onSuccess, onError, className = '' }: ContactFormProps) {
  const { visitorName } = usePersonalization()
  const formRef = useRef<HTMLFormElement>(null)
  const [messageLength, setMessageLength] = useState(0)
  const [state, setState] = useState<FormState>({ success: false, message: '' })
  const [isPending, setIsPending] = useState(false)

  useEffect(() => {
    if (state.success) {
      onSuccess?.()
      formRef.current?.reset()
      setMessageLength(0)
    } else if (state.message) {
      onError?.(state.message)
    }
  }, [state, onSuccess, onError])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsPending(true)
    setState({ success: false, message: '', errors: {} })

    const formData = new FormData(event.currentTarget)
    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      subject: String(formData.get('subject') || ''),
      message: String(formData.get('message') || ''),
      honeypot: String(formData.get('website') || ''),
    }

    const fieldErrors: FormState['errors'] = {}

    if (payload.name.trim().length < 2) {
      fieldErrors.name = ['Name must be at least 2 characters']
    }
    if (!payload.email.trim()) {
      fieldErrors.email = ['Email is required']
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
      fieldErrors.email = ['Invalid email address']
    }
    if (payload.subject.trim().length < 5) {
      fieldErrors.subject = ['Subject must be at least 5 characters']
    }
    if (payload.message.trim().length < 10) {
      fieldErrors.message = ['Message must be at least 10 characters']
    } else if (payload.message.trim().length > 500) {
      fieldErrors.message = ['Message must be 500 characters or less']
    }

    if (Object.keys(fieldErrors).length > 0) {
      setState({
        success: false,
        message: 'Please check the form for errors.',
        errors: fieldErrors,
      })
      setIsPending(false)
      return
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const result = (await response.json().catch(() => ({}))) as { error?: string; status?: string }

      if (!response.ok) {
        setState({
          success: false,
          message: result.error || 'Message could not be sent right now. Please try again later.',
          errors: {},
        })
        return
      }

      setState({
        success: true,
        message: 'Thank you! Your message has been sent successfully.',
        errors: {},
      })
    } catch {
      setState({
        success: false,
        message: 'Network error. Please try again later.',
        errors: {},
      })
    } finally {
      setIsPending(false)
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={`space-y-6 ${className}`}
      noValidate
    >
      {/* Honeypot field for bot protection */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Name *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          defaultValue={visitorName || ''}
          className={`w-full px-4 py-3 border rounded-lg focus-field transition-colors bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 ${
            state.errors?.name 
              ? 'border-red-500 dark:border-red-400' 
              : 'border-gray-300 dark:border-gray-600'
          }`}
          placeholder="Enter your full name"
        />
        {state.errors?.name && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{state.errors.name[0]}</p>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={`w-full px-4 py-3 border rounded-lg focus-field transition-colors bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 ${
            state.errors?.email 
              ? 'border-red-500 dark:border-red-400' 
              : 'border-gray-300 dark:border-gray-600'
          }`}
          placeholder="Enter your email address"
        />
        {state.errors?.email && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{state.errors.email[0]}</p>
        )}
      </div>

      {/* Subject Field */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Subject *
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          className={`w-full px-4 py-3 border rounded-lg focus-field transition-colors bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 ${
            state.errors?.subject 
              ? 'border-red-500 dark:border-red-400' 
              : 'border-gray-300 dark:border-gray-600'
          }`}
          placeholder="What is this regarding?"
        />
        {state.errors?.subject && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{state.errors.subject[0]}</p>
        )}
      </div>

      {/* Message Field */}
      <div>
        <div className="flex justify-between items-end mb-2">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Message *
          </label>
          <span className={`text-xs font-mono font-medium ${messageLength > 450 ? 'text-amber-600 dark:text-amber-400' : 'text-gray-500 dark:text-gray-300'}`}>
            {messageLength}/500
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          required
          maxLength={500}
          rows={6}
          onChange={(e) => setMessageLength(e.target.value.length)}
          className={`w-full px-4 py-3 border rounded-lg focus-field transition-colors bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 resize-vertical ${
            state.errors?.message 
              ? 'border-red-500 dark:border-red-400' 
              : 'border-gray-300 dark:border-gray-600'
          }`}
          placeholder="Tell me about your project, questions, or how I can help you..."
        />
        {state.errors?.message && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{state.errors.message[0]}</p>
        )}
      </div>

      {state.message && state.success && (
        <p className="p-4 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-sm">
          {state.message}
        </p>
      )}

      {/* Submit Button */}
      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={isPending}
          className="px-8 py-3"
          size="lg"
        >
          {isPending ? (
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              <span>Sending...</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span>Send Message</span>
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          )}
        </Button>
      </div>
    </form>
  )
}
