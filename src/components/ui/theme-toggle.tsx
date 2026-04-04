'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Button } from './button'

const SunIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path strokeLinecap="round" d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
  </svg>
)

const MoonIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 14.2A8 8 0 1 1 9.8 4a7 7 0 1 0 10.2 10.2Z" />
  </svg>
)

const SystemIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 20h8M12 16v4" />
  </svg>
)

const themes = [
  { name: 'System', value: 'system', icon: <SystemIcon /> },
  { name: 'Light', value: 'light', icon: <SunIcon /> },
  { name: 'Dark', value: 'dark', icon: <MoonIcon /> },
] as const

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme, theme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="sm"
        className="h-9 px-3 text-gray-500 dark:text-gray-400"
        aria-label="Theme toggle loading"
        title="Theme toggle loading"
        disabled
      >
        <span className="mr-2" aria-hidden="true">
          <SystemIcon />
        </span>
        <span className="hidden text-xs font-medium sm:inline">Theme</span>
        <span className="sr-only">Theme toggle loading</span>
      </Button>
    )
  }

  const currentTheme = themes.find((entry) => entry.value === theme) || themes[0]
  const resolvedThemeLabel =
    currentTheme.value === 'system' && resolvedTheme
      ? ` (currently ${resolvedTheme === 'dark' ? 'Dark' : 'Light'})`
      : ''

  const cycleTheme = () => {
    const currentIndex = themes.findIndex((entry) => entry.value === currentTheme.value)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex].value)
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={cycleTheme}
      className="h-9 px-3 hover:bg-gray-100 dark:hover:bg-gray-800"
      aria-label={`Current theme: ${currentTheme.name}${resolvedThemeLabel}. Click to cycle themes.`}
      title={`Current theme: ${currentTheme.name}${resolvedThemeLabel}. Click to cycle through System, Light, Dark.`}
    >
      <span className="mr-2">{currentTheme.icon}</span>
      <span className="text-xs font-medium hidden sm:inline">{currentTheme.name}</span>
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
