import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Skeleton, SkeletonCardGrid, SkeletonHero } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <main className="min-h-screen">
      <Section className="pb-12">
        <Container>
          <div className="space-y-6">
            <SkeletonHero />
            <div className="flex justify-center gap-4">
              <Skeleton className="h-12 w-40 rounded-lg" />
              <Skeleton className="h-12 w-40 rounded-lg" />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-12 bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <Skeleton className="h-56 w-full max-w-4xl mx-auto rounded-xl" />
        </Container>
      </Section>

      <Section className="py-16">
        <Container>
          <SkeletonCardGrid count={3} />
        </Container>
      </Section>
    </main>
  )
}
