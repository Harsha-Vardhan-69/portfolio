'use client'

import { useState } from 'react'
import { ContactForm } from '@/components/forms/contact-form'

export function ContactFormSection() {
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const handleSuccess = () => {
    setStatus({
      type: 'success',
      message: 'Message sent successfully. Thank you for reaching out.',
    })
  }

  const handleError = (error: string) => {
    setStatus({
      type: 'error',
      message: error,
    })
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Send a Message</h2>
      {status && (
        <div
          className={`mb-5 rounded-lg px-4 py-3 text-sm ${
            status.type === 'success'
              ? 'bg-green-50 text-green-700 dark:bg-green-900/25 dark:text-green-300'
              : 'bg-red-50 text-red-700 dark:bg-red-900/25 dark:text-red-300'
          }`}
          role="status"
        >
          {status.message}
        </div>
      )}
      <ContactForm onSuccess={handleSuccess} onError={handleError} />
    </div>
  )
}
