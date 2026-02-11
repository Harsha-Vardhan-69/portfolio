import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Skeleton, SkeletonCardGrid, SkeletonHero } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <main className="min-h-screen">
      <Section className="pb-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <SkeletonHero />
            <Skeleton className="h-80 w-80 mx-auto rounded-2xl" />
          </div>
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
