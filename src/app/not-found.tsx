import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SiteLogo } from '@/components/layout/site-logo'

const recoveryLinks = [
  {
    href: '/',
    title: 'Back to Home',
    description: 'Return to the main portfolio overview and entry points.',
  },
  {
    href: '/projects',
    title: 'Browse Projects',
    description: 'Review QA case studies, automation work, and release outcomes.',
  },
  {
    href: '/services',
    title: 'View Services',
    description: 'See the kinds of QA support, automation work, and delivery help I offer.',
  },
  {
    href: '/resume',
    title: 'Open Resume',
    description: 'Jump straight to experience, skills, and downloadable resume files.',
  },
  {
    href: '/contact',
    title: 'Contact Me',
    description: 'Start a conversation if you were trying to reach out directly.',
  },
] as const

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.14),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(244,63,94,0.14),_transparent_30%)]" id="main-content">
      <Section className="flex min-h-screen items-center py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-primary-200 bg-white/80 px-4 py-2 text-sm font-semibold text-primary-700 shadow-soft backdrop-blur-sm dark:border-primary-900 dark:bg-gray-950/70 dark:text-primary-300">
                <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm dark:bg-gray-900">
                  <SiteLogo size={28} className="h-full w-full object-contain p-1" />
                </span>
                Page not found
              </div>

              <div className="space-y-5">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary-600 dark:text-primary-400">
                  Error 404
                </p>
                <h1 className="font-serif text-5xl font-bold leading-tight text-gray-900 dark:text-gray-100 md:text-6xl">
                  This route does not exist in the portfolio.
                </h1>
                <p className="max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  The link may be outdated, incomplete, or pointing to a page that has been removed. Use one of the routes below to get back to active portfolio content.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus-interactive"
                >
                  Go home
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-primary-200 bg-primary-50 px-6 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300 dark:hover:bg-primary-900/50 focus-interactive"
                >
                  Contact me
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-6 top-8 h-28 w-28 rounded-full bg-sky-400/20 blur-3xl" aria-hidden="true"></div>
              <div className="absolute bottom-6 right-0 h-32 w-32 rounded-full bg-rose-400/20 blur-3xl" aria-hidden="true"></div>

              <div className="relative overflow-hidden rounded-[2rem] border border-white/40 bg-white/80 p-6 shadow-2xl backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/80">
                <div className="rounded-[1.75rem] bg-gradient-to-br from-slate-950 via-slate-900 to-primary-900 p-6 text-white">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-200">
                        Route Recovery
                      </p>
                      <p className="mt-3 text-6xl font-bold leading-none md:text-7xl">404</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-right">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-200">
                        Available Now
                      </p>
                      <p className="mt-2 text-sm text-slate-200">Home, About, Projects, Services, Resume, Contact</p>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {recoveryLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="group rounded-[1.5rem] border border-white/10 bg-white/10 p-5 transition-colors hover:bg-white/15 focus-interactive"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h2 className="text-lg font-semibold">{link.title}</h2>
                          <span className="rounded-full bg-white/10 p-2 transition-transform group-hover:translate-x-1">
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
                            </svg>
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">{link.description}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  )
}
