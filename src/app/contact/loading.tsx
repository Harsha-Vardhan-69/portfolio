import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Skeleton, SkeletonCardGrid, SkeletonForm, SkeletonHero } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <main className="min-h-screen">
      <Section className="pb-12">
        <Container>
          <SkeletonHero />
        </Container>
      </Section>

      <Section className="py-12">
        <Container>
          <SkeletonCardGrid count={3} />
        </Container>
      </Section>

      <Section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <SkeletonForm />
            <div className="space-y-8">
              <Skeleton className="h-28 w-full rounded-xl" />
              <Skeleton className="h-56 w-full rounded-xl" />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  )
}
