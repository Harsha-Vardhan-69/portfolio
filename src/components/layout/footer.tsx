import Link from 'next/link'
import { Container } from './container'
import { SiteLogo } from './site-logo'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="border-t border-slate-200 bg-slate-50 dark:border-sky-300/10 dark:bg-[#08131f]"
      role="contentinfo"
      aria-label="Site footer"
    >
      <Container>
        <div className="py-14">
          <div className="grid gap-10 md:grid-cols-3">
            <section className="space-y-4" aria-labelledby="footer-about">
              <div className="flex items-center space-x-2">
                <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-sky-300/20 bg-sky-400/5 shadow-[0_0_20px_rgba(14,165,233,0.14)]" aria-hidden="true">
                  <SiteLogo size={32} className="h-full w-full object-contain" />
                </div>
                <span className="font-semibold tracking-tight text-slate-950 dark:text-slate-100">Harsha Vardhan Vallabhaneni</span>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400" id="footer-about">
                QA Engineer specializing in Automation & API Testing, Selenium, and Java with experience in the insurance domain.
              </p>
            </section>

            <section aria-labelledby="footer-links">
              <h3 className="mb-4 font-semibold text-slate-950 dark:text-slate-100" id="footer-links">
                Quick Links
              </h3>
              <nav className="flex flex-col space-y-2 text-sm" role="navigation" aria-labelledby="footer-links">
                <Link
                  href="/about"
                  className="rounded text-slate-600 transition-colors hover:text-primary-700 focus-interactive dark:text-slate-400 dark:hover:text-primary-300"
                >
                  About Me
                </Link>
                <Link
                  href="/projects"
                  className="rounded text-slate-600 transition-colors hover:text-primary-700 focus-interactive dark:text-slate-400 dark:hover:text-primary-300"
                >
                  Projects
                </Link>
                <Link
                  href="/services"
                  className="rounded text-slate-600 transition-colors hover:text-primary-700 focus-interactive dark:text-slate-400 dark:hover:text-primary-300"
                >
                  Services
                </Link>
                <Link
                  href="/resume"
                  className="rounded text-slate-600 transition-colors hover:text-primary-700 focus-interactive dark:text-slate-400 dark:hover:text-primary-300"
                >
                  Resume
                </Link>
                <Link
                  href="/contact"
                  className="rounded text-slate-600 transition-colors hover:text-primary-700 focus-interactive dark:text-slate-400 dark:hover:text-primary-300"
                >
                  Contact
                </Link>
              </nav>
            </section>

            <section aria-labelledby="footer-connect">
              <h3 className="mb-4 font-semibold text-slate-950 dark:text-slate-100" id="footer-connect">
                Connect with me
              </h3>
              <nav className="flex flex-col space-y-3" role="navigation" aria-labelledby="footer-connect">
                <a
                  href="https://github.com/Harsha-Vardhan-69"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex space-x-2 rounded text-sm text-slate-600 transition-colors hover:text-primary-700 focus-interactive dark:text-slate-400 dark:hover:text-primary-300"
                  aria-label="Visit Harsha's GitHub profile (opens in new tab)"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/harsha-vardhan-vallabhaneni/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex space-x-2 rounded text-sm text-slate-600 transition-colors hover:text-primary-700 focus-interactive dark:text-slate-400 dark:hover:text-primary-300"
                  aria-label="Connect with Harsha on LinkedIn (opens in new tab)"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="mailto:harshavardhanvallabhaneni@gmail.com"
                  className="flex space-x-2 rounded text-sm text-slate-600 transition-colors hover:text-primary-700 focus-interactive dark:text-slate-400 dark:hover:text-primary-300"
                  aria-label="Send email to Harsha Vardhan Vallabhaneni"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Email</span>
                </a>
              </nav>
            </section>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-8 text-center dark:border-sky-300/10">
            <p className="text-sm text-slate-600 dark:text-slate-500">
              <span aria-label={`Copyright ${currentYear}`}>&copy; {currentYear}</span> Harsha Vardhan Vallabhaneni. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
