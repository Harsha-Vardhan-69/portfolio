import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

export function SectionHeading({
  title,
  description,
  align = 'center',
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' ? 'text-center' : 'text-left', className)}>
      <h2 className={cn('text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4', titleClassName)}>
        {title}
      </h2>
      {description && (
        <p className={cn('text-gray-600 dark:text-gray-400 max-w-2xl mx-auto', align === 'left' && 'mx-0', descriptionClassName)}>
          {description}
        </p>
      )}
    </div>
  )
}
