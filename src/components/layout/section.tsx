import { cn } from '@/lib/utils'
import { GridBackground, FloatingShapes } from '@/components/ui/backgrounds'

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export function Section({ children, className, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative overflow-hidden py-12 md:py-16 lg:py-20',
        className
      )}
    >
      <GridBackground />
      <FloatingShapes />
      <div className="relative">
        {children}
      </div>
    </section>
  )
}
