import { cn } from '@/lib/utils'

interface IconProps {
  className?: string
}

export const IconUser = ({ className }: IconProps) => (
  <svg className={cn("w-12 h-12 text-primary-700 dark:text-primary-300", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 21a8 8 0 0 1 16 0" />
  </svg>
)

export const IconRocket = ({ className }: IconProps) => (
  <svg className={cn("w-12 h-12 text-green-700 dark:text-green-300", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 4.1 9.2 8.9a3 3 0 0 0-.7 1.2L7.6 13a.6.6 0 0 0 .7.7l2.9-.9a3 3 0 0 0 1.2-.7l4.8-4.8" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 5c1.5 1.5 1 4.5-.9 6.4s-4.9 2.4-6.4.9c-1.5-1.5-1-4.5.9-6.4S13.5 3.5 15 5ZM9 15l-2.5 2.5A2.1 2.1 0 0 0 9 20l2.5-2.5M5 13l-2 2" />
  </svg>
)

export const IconResume = ({ className }: IconProps) => (
  <svg className={cn("w-12 h-12 text-orange-700 dark:text-orange-300", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v4h4M9 13h6M9 17h3M9 9h2" />
  </svg>
)

export const IconContact = ({ className }: IconProps) => (
  <svg className={cn("w-12 h-12 text-rose-700 dark:text-rose-300", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 10h10M7 14h6" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
  </svg>
)

export const IconChip = ({ className }: IconProps) => (
  <svg className={cn("w-12 h-12 text-white", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="7" y="7" width="10" height="10" rx="2" />
    <path d="M9 9h6v6H9z" />
    <path d="M3 10h2m14 0h2M3 14h2m14 0h2M10 3v2m0 14v2m4-18v2m0 14v2" strokeLinecap="round" />
  </svg>
)

export const IconCloud = ({ className }: IconProps) => (
  <svg className={cn("w-12 h-12 text-white", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17h10a4 4 0 0 0 0-8 5 5 0 0 0-9.7-1.3A3.5 3.5 0 0 0 7 17Z" />
  </svg>
)

export const IconMobile = ({ className }: IconProps) => (
  <svg className={cn("w-12 h-12 text-white", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 17h2" />
  </svg>
)

export const IconShield = ({ className }: IconProps) => (
  <svg className={cn("w-12 h-12 text-white", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4v5c0 5-3.6 8.7-8 10-4.4-1.3-8-5-8-10V7l8-4Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
  </svg>
)

export const IconBriefcase = ({ className }: IconProps) => (
  <svg className={cn("w-12 h-12 text-purple-700 dark:text-purple-300", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
)
