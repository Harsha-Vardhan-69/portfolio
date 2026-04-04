'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Container } from './container'
import { SiteLogo } from './site-logo'
import { ThemeToggle } from '../ui/theme-toggle'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Services', href: '/services' },
  { name: 'Resume', href: '/resume' },
  { name: 'Contact', href: '/contact' },
]

export function Header() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isMobileMenuOpen])

  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <>
      {/* Skip to main content link for screen readers */}
      <a
        href="#main-content"
        className="premium-press sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 px-4 py-2 bg-primary-600 text-white rounded-md font-medium transition-all duration-200 focus-interactive"
      >
        Skip to main content
      </a>
      
      <header 
        className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-sm"
        role="banner"
      >
        <Container>
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link 
              href="/" 
              className="premium-press flex items-center space-x-3 group focus-interactive rounded-lg"
              aria-label="Harsha Vardhan Vallabhaneni - QA Engineer Portfolio, go to homepage"
            >
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl shadow-lg transition-all duration-300 group-hover:shadow-xl">
                <SiteLogo priority />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  Harsha Vardhan
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav 
              className="hidden md:flex items-center space-x-8 text-sm font-medium"
              role="navigation"
              aria-label="Main navigation"
            >
              {navigation.map((item) => {
                const active = isLinkActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'premium-press relative py-2 px-3 rounded-lg transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus-interactive group-nav',
                      active
                        ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span className="relative z-10 transition-colors duration-300">{item.name}</span>
                    <div 
                      className={cn(
                        'absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 dark:bg-primary-400 transition-all duration-300 group-nav-hover:w-full',
                        active ? 'w-full' : ''
                      )}
                      aria-hidden="true"
                    ></div>
                  </Link>
                )
              })}
            </nav>

            {/* Right side actions */}
            <div className="flex items-center space-x-3" role="toolbar" aria-label="Site settings and actions">
              <ThemeToggle />
              
              {/* Mobile menu button */}
              <button
                onClick={toggleMobileMenu}
                className="md:hidden p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 focus-interactive"
                aria-label="Toggle mobile navigation menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav"
                type="button"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile Navigation Menu - Now inside the sticky header */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden z-[45]"
            >
              <div className="max-h-[calc(100vh-4rem)] overflow-y-auto">
                <Container>
                  <nav className="py-6 space-y-3" role="navigation" aria-label="Mobile navigation">
                    {navigation.map((item, index) => {
                      const active = isLinkActive(item.href)
                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Link
                            href={item.href}
                            onClick={closeMobileMenu}
                            className={cn(
                              'premium-press block py-4 px-5 rounded-xl transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus-interactive',
                              active
                                ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 font-bold border-l-4 border-primary-600 dark:border-primary-400 pl-4'
                                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                            )}
                            aria-current={active ? 'page' : undefined}
                          >
                            {item.name}
                          </Link>
                        </motion.div>
                      )
                    })}
                  </nav>
                </Container>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
