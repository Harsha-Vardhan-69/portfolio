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
        className="absolute -top-20 left-4 z-[100] border border-[var(--color-primary)] bg-[var(--color-surface)] px-4 py-2 font-medium text-[var(--color-text)] transition-[top,box-shadow] duration-300 focus:top-4 focus-interactive"
      >
        Skip to main content
      </a>
      
      <header
        className="sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-bg)]"
        role="banner"
      >
        <Container>
          <div className="flex h-[4.5rem] items-center justify-between">
            {/* Logo */}
            <Link
              href="/" 
              className="premium-press flex items-center gap-3 focus-interactive"
              aria-label="Harsha Vardhan Vallabhaneni - QA Engineer Portfolio, go to homepage"
            >
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                <SiteLogo priority />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight text-[var(--color-text)]">
                  Harsha / QA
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
                      'premium-press relative px-3 py-2 text-xs font-semibold tracking-wide transition-all duration-300 hover:text-[var(--color-primary)] focus-interactive group-nav',
                      active
                        ? 'text-[var(--color-primary)]'
                        : 'text-[var(--color-text-muted)]'
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span className="relative z-10 transition-colors duration-300">{item.name}</span>
                    <div 
                      className={cn(
                        'absolute bottom-0 left-3 right-3 h-px origin-left scale-x-0 bg-[var(--color-primary)] transition-transform duration-300 group-nav-hover:scale-x-100',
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
                className="border border-[var(--color-border)] p-2 text-[var(--color-text)] transition-[background-color,color,border-color] duration-300 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] focus-interactive md:hidden"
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
              className="absolute left-0 top-full z-[45] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg)] shadow-[0_18px_42px_-34px_rgb(22_29_48_/_0.55)] md:hidden"
            >
              <div className="max-h-[calc(100vh-4rem)] overflow-y-auto">
                <Container>
                  <nav className="py-6 space-y-3" role="navigation" aria-label="Mobile navigation">
                    {navigation.map((item, index) => {
                      const active = isLinkActive(item.href)
                      return (
                        <motion.div
                          key={item.href}
                          initial={{ y: 14 }}
                          animate={{ y: 0, scale: 1 }}
                          transition={{ delay: index * 0.04, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Link
                            href={item.href}
                            onClick={closeMobileMenu}
                            className={cn(
                              'premium-press block border-b border-[var(--color-border)] px-2 py-4 transition-[color,border-color,transform] duration-300 hover:border-[var(--color-primary)] focus-interactive',
                              active
                                ? 'font-bold text-[var(--color-primary)]'
                                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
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
