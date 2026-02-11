import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        className={cn(
          // Base styles
          'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
          // Variants
          {
            'bg-primary-600 text-white hover:bg-primary-500 active:bg-primary-700': variant === 'primary',
            'bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700': variant === 'secondary',
            'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-900 dark:text-gray-100': variant === 'ghost',
            'border border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 dark:border-primary-400 dark:text-primary-400': variant === 'outline',
          },
          // Sizes
          {
            'h-8 px-3 text-sm': size === 'sm',
            'h-10 px-4': size === 'md',
            'h-12 px-6 text-lg': size === 'lg',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'

export { Button }
