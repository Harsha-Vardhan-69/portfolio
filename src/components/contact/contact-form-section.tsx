'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ContactForm } from '@/components/forms/contact-form'
import { Button } from '@/components/ui/button'

export function ContactFormSection() {
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [isSuccessDialogOpen, setIsSuccessDialogOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastFocusedElementRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!isSuccessDialogOpen) {
      return
    }

    lastFocusedElementRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSuccessDialogOpen(false)
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return
      }

      const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )

      if (!focusableElements.length) {
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    return () => {
      document.body.style.overflow = 'unset'
      document.removeEventListener('keydown', handleKeyDown)
      lastFocusedElementRef.current?.focus()
    }
  }, [isSuccessDialogOpen])

  const handleSuccess = useCallback(() => {
    setStatus({
      type: 'success',
      message: 'Thanks for sharing your information and contacting me. I have received your message and will get back to you soon.',
    })
    setIsSuccessDialogOpen(true)
  }, [])

  const handleError = useCallback((error: string) => {
    setStatus({
      type: 'error',
      message: error,
    })
    setIsSuccessDialogOpen(false)
  }, [])

  const closeSuccessDialog = () => {
    setIsSuccessDialogOpen(false)
    setStatus((currentStatus) => (currentStatus?.type === 'success' ? null : currentStatus))
  }

  return (
    <>
      <div className="rounded-2xl bg-white p-8 shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-800 dark:hover:ring-primary-400/25">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Send a Message</h2>
        {status?.type === 'error' && (
          <div
            className="mb-5 rounded-lg px-4 py-3 text-sm bg-red-50 text-red-700 dark:bg-red-900/25 dark:text-red-300"
            role="alert"
          >
            {status.message}
          </div>
        )}
        <ContactForm onSuccess={handleSuccess} onError={handleError} />
      </div>

      <AnimatePresence>
        {isSuccessDialogOpen && status?.type === 'success' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSuccessDialog}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
              aria-label="Close thank you message"
            />

            <motion.div
              initial={{ y: 20, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-success-title"
              aria-describedby="contact-success-description"
              className="relative z-10 w-full max-w-md overscroll-contain rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-2xl dark:border-gray-700 dark:bg-gray-900"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-300">
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h3 id="contact-success-title" className="mt-6 text-2xl font-bold text-gray-900 dark:text-gray-100">
                Thank You for Reaching Out
              </h3>

              <p
                id="contact-success-description"
                className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300"
              >
                {status.message}
              </p>

              <div className="mt-8 flex justify-center">
                <Button ref={closeButtonRef} onClick={closeSuccessDialog} size="lg" className="px-8">
                  Close
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
