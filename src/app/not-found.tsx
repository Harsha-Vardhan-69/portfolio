import Link from 'next/link'
import { Container } from '@/components/layout/container'

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-4.5rem)]" data-world="color-chord" id="main-content">
      <Container>
        <div className="flex min-h-[calc(100vh-4.5rem)] flex-col justify-between py-12 md:py-16">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              Error report
            </p>
            <p className="font-mono text-xs text-[var(--color-primary)]">404</p>
          </div>

          <section className="grid gap-12 py-16 md:grid-cols-[0.7fr_1.3fr] md:items-end md:gap-20" aria-labelledby="not-found-heading">
            <div className="relative select-none" aria-hidden="true">
              <span className="font-mono text-[9rem] font-semibold leading-none tracking-[-0.14em] text-[var(--color-text)] md:text-[13rem]">
                4<span className="relative mx-2 inline-block text-[var(--color-primary)]">0<span className="absolute left-1/2 top-1/2 h-px w-[1.25em] -translate-x-1/2 -rotate-45 bg-[var(--color-primary)]" /></span>4
              </span>
            </div>

            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                Route failed verification
              </p>
              <h1 id="not-found-heading" className="mt-5 max-w-lg font-serif text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-[var(--color-text)] md:text-6xl">
                This page is not part of the release.
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--color-text-muted)]">
                The address is missing, outdated, or was never shipped. The rest of the portfolio is still available.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 bg-[var(--color-text)] px-5 py-3 text-sm font-bold text-[var(--color-bg)] transition-colors hover:bg-[var(--color-primary)] focus-interactive"
                >
                  Return home <span aria-hidden="true">-&gt;</span>
                </Link>
                <Link
                  href="/projects"
                  className="text-sm font-bold text-[var(--color-text)] underline decoration-[var(--color-border)] underline-offset-8 transition-colors hover:text-[var(--color-primary)] focus-interactive"
                >
                  Inspect the work
                </Link>
              </div>
            </div>
          </section>

          <div className="flex flex-col gap-3 border-t border-[var(--color-border)] pt-5 text-xs text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:justify-between">
            <span>Expected: a portfolio page</span>
            <span>Received: no matching route</span>
          </div>
        </div>
      </Container>
    </main>
  )
}
