'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePersonalization } from '@/contexts/personalization-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SkeletonCardGrid, SkeletonHero } from '@/components/ui/skeleton'

const IconUser = () => (
  <svg className="w-12 h-12 text-primary-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 21a8 8 0 0 1 16 0" />
  </svg>
)

const IconRocket = () => (
  <svg className="w-12 h-12 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 4.1 9.2 8.9a3 3 0 0 0-.7 1.2L7.6 13a.6.6 0 0 0 .7.7l2.9-.9a3 3 0 0 0 1.2-.7l4.8-4.8" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 5c1.5 1.5 1 4.5-.9 6.4s-4.9 2.4-6.4.9c-1.5-1.5-1-4.5.9-6.4S13.5 3.5 15 5ZM9 15l-2.5 2.5A2.1 2.1 0 0 0 9 20l2.5-2.5M5 13l-2 2" />
  </svg>
)

const IconBlog = () => (
  <svg className="w-12 h-12 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 4h10a2 2 0 0 1 2 2v10l-4 4H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 20v-4h4" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 8h8M8 12h5" />
  </svg>
)

const IconResume = () => (
  <svg className="w-12 h-12 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v4h4M9 13h6M9 17h3M9 9h2" />
  </svg>
)

const navigationCards = [
  {
    title: 'About Me',
    description: 'Learn about my background, skills, and experience in software testing',
    href: '/about',
    icon: <IconUser />,
    color: 'from-blue-500 to-blue-600'
  },
  {
    title: 'Projects',
    description: 'Explore my testing projects, automation frameworks, and case studies',
    href: '/projects',
    icon: <IconRocket />,
    color: 'from-green-500 to-green-600'
  },
  {
    title: 'Blog',
    description: 'Read my thoughts on testing methodologies, tools, and best practices',
    href: 'https://portifolio.harshavardhanofficial.com',
    icon: <IconBlog />,
    color: 'from-purple-500 to-purple-600'
  },
  {
    title: 'Resume',
    description: 'View my professional experience and download my resume',
    href: '/resume',
    icon: <IconResume />,
    color: 'from-orange-500 to-orange-600'
  },
]

export default function Home() {
  const { visitorName, isLoading } = usePersonalization()
  if (isLoading) {
    return (
      <main className="min-h-screen" id="main-content" role="main">
        <Section className="pb-16">
          <Container>
            <SkeletonHero />
          </Container>
        </Section>
        <Section className="py-8">
          <Container>
            <SkeletonCardGrid count={4} />
          </Container>
        </Section>
      </main>
    )
  }

  return (
    <main className="min-h-screen" id="main-content" role="main">
      {/* Hero Section */}
      <Section className="pb-16 relative overflow-hidden" aria-labelledby="hero-heading">
        <Container>
          <div className="text-center space-y-8">
            {/* Professional Hero */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 
                id="hero-heading"
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-gray-100 font-serif"
              >
                Software Testing
                <span className="block text-primary-600 dark:text-primary-400">Professional</span>
              </h1>
              
              <p 
                className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed"
                aria-describedby="hero-heading"
              >
                {visitorName ? `Welcome back, ${visitorName}! ` : ''}I help teams deliver high-quality software through comprehensive testing strategies, 
                automation frameworks, and performance optimization.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
              role="group"
              aria-label="Primary actions"
            >
              <Link
                href="/contact"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 focus-interactive"
                aria-label="Contact Harsha for software testing services"
              >
                Get In Touch
              </Link>
              <Link
                href="/resume"
                className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 focus-interactive"
                aria-label="View Harsha's resume"
              >
                View Resume
              </Link>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Navigation Cards Grid */}
      <Section className="py-16" aria-labelledby="explore-heading">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <h2 
              id="explore-heading"
              className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4"
            >
              Explore My Work
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover my experience, projects, and insights in software testing
            </p>
          </motion.div>

          <nav 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            role="navigation"
            aria-labelledby="explore-heading"
          >
            {navigationCards.map((card, index) => (
              <motion.article
                key={card.href}
                initial={{ opacity: 0, y: 56, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.18 }}
                transition={{ 
                  duration: 0.6,
                  delay: index * 0.08,
                  type: 'spring',
                  stiffness: 115,
                  damping: 17,
                }}
                whileHover={{ 
                  y: -12, 
                  scale: 1.02,
                  transition: { duration: 0.3 } 
                }}
                className="group"
              >
                <Link 
                  href={card.href} 
                  className="block h-full focus-interactive rounded-2xl"
                  aria-label={`Navigate to ${card.title}: ${card.description}`}
                >
                  <div className="relative overflow-hidden rounded-2xl glass-effect p-8 shadow-soft hover:shadow-large transition-all duration-500 border border-white/20 dark:border-gray-700/30 group-hover:border-primary-300/50 dark:group-hover:border-primary-500/50 h-full card-hover">
                    {/* Gradient Background */}
                    <div 
                      className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.color} opacity-5 group-hover:opacity-10 rounded-bl-full transition-opacity duration-500`}
                      aria-hidden="true"
                    ></div>
                    
                    {/* Floating Icon */}
                    <div className="relative z-10 space-y-6">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.72, y: 20, rotate: -8 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                        viewport={{ once: false, amount: 0.55 }}
                        transition={{ duration: 0.55, delay: 0.08 + (index * 0.05), type: 'spring', stiffness: 120, damping: 16 }}
                        className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
                        aria-hidden="true"
                      >
                        {card.icon}
                      </motion.div>
                      
                      <div className="space-y-3">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-secondary-500 group-hover:bg-clip-text transition-all duration-300">
                          {card.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors duration-300">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Animated Arrow */}
                    <motion.div 
                      className="absolute bottom-6 right-6 transform opacity-0 group-hover:opacity-100 transition-all duration-300"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                      aria-hidden="true"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center shadow-lg">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </motion.div>
                    
                    {/* Shine Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </nav>
        </Container>
      </Section>
    </main>
  )
}
