'use client'

import { motion } from 'framer-motion'

export function GridBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-35 dark:opacity-30">
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#47556920_1px,transparent_1px),linear-gradient(to_bottom,#47556920_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#94a3b812_1px,transparent_1px),linear-gradient(to_bottom,#94a3b812_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" 
      />
    </div>
  )
}

export function FloatingShapes() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 -left-10 h-72 w-72 rounded-full bg-primary-500/18 blur-3xl dark:bg-primary-500/10"
      />
      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -50, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/4 -right-20 h-96 w-96 rounded-full bg-emerald-500/16 blur-3xl dark:bg-emerald-500/10"
      />
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -40, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
        className="absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/5"
      />
    </div>
  )
}
