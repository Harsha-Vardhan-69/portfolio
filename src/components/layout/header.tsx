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
      {/* Skip to main content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="absolute -top-20 left-4 z-[100] px-4 py-2 bg-primary-600 text-white rounded-md font-medium transition-all duration-300 focus:top-4 focus-interactive"
      >
        Skip to main content
      </a>
      
      <header 
        className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 shadow-[0_8px_30px_-22px_rgba(15,23,42,0.32)] backdrop-blur-xl dark:border-sky-300/10 dark:bg-[#07111d]/85 dark:shadow-[0_8px_30px_-18px_rgba(0,0,0,0.75)]"
        role="banner"
      >
        <Container>
          <div className="flex h-[4.5rem] items-center justify-between">
            {/* Logo */}
            <Link 
              href="/" 
              className="premium-press flex items-center space-x-3 group focus-interactive rounded-lg"
              aria-label="Harsha Vardhan Vallabhaneni - QA Engineer Portfolio, go to homepage"
            >
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-sky-300/20 bg-sky-400/5 shadow-[0_0_24px_rgba(14,165,233,0.16)] transition-all duration-300 group-hover:border-sky-300/40 group-hover:shadow-[0_0_28px_rgba(14,165,233,0.24)]">
                <SiteLogo priority />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-slate-950 transition-colors group-hover:text-primary-700 dark:text-slate-100 dark:group-hover:text-primary-300">
                  Harsha Vardhan
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav 
              className="hidden items-center gap-1 md:flex"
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
                      'premium-press relative rounded-lg px-3 py-2 text-xs font-semibold tracking-wide transition-all duration-300 hover:bg-slate-100 dark:hover:bg-white/5 focus-interactive group-nav',
                      active
                        ? 'bg-primary-50 text-primary-700 dark:bg-primary-400/10 dark:text-primary-300'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span className="relative z-10 transition-colors duration-300">{item.name}</span>
                    <div 
                      className={cn(
                        'absolute bottom-0 left-3 right-3 h-px origin-left scale-x-0 bg-primary-600 transition-transform duration-300 group-nav-hover:scale-x-100 dark:bg-primary-300',
                        active ? 'scale-x-100' : ''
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
                className="rounded-lg p-2 text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-950 focus-interactive dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white md:hidden"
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
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-full z-[45] w-full overflow-hidden border-b border-slate-200 bg-white/95 shadow-xl backdrop-blur-xl dark:border-sky-300/10 dark:bg-[#07111d]/95 md:hidden"
            >
              <div className="max-h-[calc(100vh-4rem)] overflow-y-auto">
                <Container>
                  <nav className="py-6 space-y-3" role="navigation" aria-label="Mobile navigation">
                    {navigation.map((item, index) => {
                      const active = isLinkActive(item.href)
                      return (
                        <motion.div
                          key={item.href}
                          initial={{ y: 14, scale: 0.98 }}
                          animate={{ y: 0, scale: 1 }}
                          transition={{ delay: index * 0.04, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Link
                            href={item.href}
                            onClick={closeMobileMenu}
                            className={cn(
                              'premium-press block rounded-xl px-5 py-4 transition-all duration-300 hover:bg-slate-100 focus-interactive dark:hover:bg-white/5',
                              active
                                ? 'border-l-2 border-primary-600 bg-primary-50 pl-4 font-bold text-primary-700 dark:border-primary-300 dark:bg-primary-400/10 dark:text-primary-300'
                                : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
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
