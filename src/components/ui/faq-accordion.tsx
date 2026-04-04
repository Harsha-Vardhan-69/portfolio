'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/scroll-reveal'

interface FAQ {
  question: string
  answer: React.ReactNode
}

interface FAQAccordionProps {
  faqs: FAQ[]
}

export function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index

        return (
          <ScrollReveal key={faq.question} delay={index * 0.05} y={16} scale={0.98}>
            <div className="overflow-hidden rounded-2xl bg-white shadow-soft transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:ring-2 hover:ring-primary-500/20 dark:bg-gray-900 dark:hover:ring-primary-400/25">
              <button
                type="button"
                onClick={() => toggleAccordion(index)}
                className="flex w-full items-center justify-between p-6 text-left focus:outline-none focus-visible:bg-gray-50 focus-visible:dark:bg-gray-800"
                aria-expanded={isOpen}
              >
                <h3 className={`text-lg transition-colors duration-200 font-bold ${isOpen ? 'text-primary-600 dark:text-primary-400' : 'text-gray-900 dark:text-gray-100'}`}>
                  {faq.question}
                </h3>
                <span className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-50 dark:bg-gray-800 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-primary-50 text-primary-600 dark:bg-primary-900/40 dark:text-primary-400' : ''}`}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        )
      })}
    </div>
  )
}
