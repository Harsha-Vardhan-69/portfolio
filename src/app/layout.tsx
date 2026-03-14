import type { Metadata } from 'next'
import { Inter, Merriweather, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { PersonalizationProvider } from '@/contexts/personalization-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { AnimatedBackground } from '@/components/layout/animated-background'
import '@/styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-merriweather',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: {
    default: 'Harsha - Software Tester Portfolio',
    template: '%s | Harsha - Software Tester'
  },
  description: 'Personal portfolio of Harsha - Professional Software Tester specializing in manual and automated testing, API testing, and performance testing.',
  keywords: ['software tester', 'qa engineer', 'automation testing', 'manual testing', 'api testing', 'performance testing'],
  authors: [{ name: 'Harsha' }],
  creator: 'Harsha',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://harsha-portfolio.vercel.app',
    title: 'Harsha - Software Tester Portfolio',
    description: 'Professional Software Tester Portfolio - Manual & Automation Testing Expert',
    siteName: 'Harsha Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harsha - Software Tester Portfolio',
    description: 'Professional Software Tester Portfolio - Manual & Automation Testing Expert',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${merriweather.variable} ${jetbrainsMono.variable} antialiased min-h-screen overflow-x-hidden`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <PersonalizationProvider>
            <AnimatedBackground />
            <div className="relative z-10">
              <Header />
              {children}
              <Footer />
            </div>
          </PersonalizationProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
