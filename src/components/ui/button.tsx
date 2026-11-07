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
          'premium-press inline-flex items-center justify-center border font-semibold transition-[transform,box-shadow,background-color,color,border-color] duration-300 focus-interactive disabled:pointer-events-none disabled:opacity-50',
          // Variants
          {
            'border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-bg)] hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] active:translate-y-0': variant === 'primary',
            'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-bg)] hover:-translate-y-0.5 hover:shadow-[0_8px_0_var(--color-border)] active:translate-y-0': variant === 'secondary',
            'border-transparent text-[var(--color-text)] hover:border-[var(--color-border)] hover:bg-[var(--color-surface)]': variant === 'ghost',
            'border-[var(--color-primary)] text-[var(--color-primary)] hover:-translate-y-0.5 hover:bg-[var(--color-primary)] hover:text-white active:translate-y-0': variant === 'outline',
          },
          // Sizes
          {
            'h-9 px-3 text-sm': size === 'sm',
            'h-11 px-5 text-sm': size === 'md',
            'h-12 px-6 text-base': size === 'lg',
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
