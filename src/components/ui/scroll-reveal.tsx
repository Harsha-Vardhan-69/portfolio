'use client'

import { motion } from 'framer-motion'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  x?: number
  y?: number
  scale?: number
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 28,
  scale = 0.9,
}: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y, scale, rotate: -6 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{
        duration: 0.55,
        delay,
        type: 'spring',
        stiffness: 120,
        damping: 18,
      }}
    >
      {children}
    </motion.div>
  )
}
