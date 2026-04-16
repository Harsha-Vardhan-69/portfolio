'use client'

import { motion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'

interface StaggerGroupProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode
  delay?: number
  stagger?: number
}

export function StaggerGroup({
  children,
  className,
  delay = 0,
  stagger = 0.08,
  ...props
}: StaggerGroupProps) {
  return (
    <motion.div
      className={className}
      {...props}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode
  y?: number
}

export function StaggerItem({
  children,
  className,
  y = 18,
  ...props
}: StaggerItemProps) {
  return (
    <motion.div
      className={className}
      {...props}
      variants={{
        hidden: {
          opacity: 0,
          y,
          scale: 0.96,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      style={{ willChange: 'transform' }}
    >
      {children}
    </motion.div>
  )
}
