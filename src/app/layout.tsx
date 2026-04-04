import type { Metadata } from 'next'
import { Inter, Merriweather, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { PersonalizationProvider } from '@/contexts/personalization-context'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { AnimatedBackground } from '@/components/layout/animated-background'
import { ThemeFaviconSync } from '@/components/layout/theme-favicon-sync'
import { PremiumPressEffects } from '@/components/ui/premium-press-effects'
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
    default: 'Harsha Vardhan Vallabhaneni - QA Engineer Portfolio',
    template: '%s | Harsha Vardhan Vallabhaneni - QA Engineer'
  },
  description: 'Personal portfolio of Harsha Vardhan Vallabhaneni - Professional QA Engineer specializing in Automation & API Testing, Selenium, and Java with experience in the insurance domain.',
  keywords: ['QA Engineer', 'Automation Testing', 'API Testing', 'Selenium', 'Java', 'Software Testing', 'Harsha Vardhan Vallabhaneni'],
  authors: [{ name: 'Harsha Vardhan Vallabhaneni' }],
  creator: 'Harsha Vardhan Vallabhaneni',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://portfolio.harshavardhanofficial.com',
    title: 'Harsha Vardhan Vallabhaneni - QA Engineer Portfolio',
    description: 'Professional QA Engineer Portfolio - Automation & API Testing Expert',
    siteName: 'Harsha Vardhan Vallabhaneni Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harsha Vardhan Vallabhaneni - QA Engineer Portfolio',
    description: 'Professional QA Engineer Portfolio - Automation & API Testing Expert',
  },
  icons: {
    icon: [
      { url: '/favicon-light.png', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-dark.png', media: '(prefers-color-scheme: dark)' },
    ],
    shortcut: '/favicon-light.png',
    apple: '/favicon-light.png',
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
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <PersonalizationProvider>
            <ThemeFaviconSync />
            <PremiumPressEffects />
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
