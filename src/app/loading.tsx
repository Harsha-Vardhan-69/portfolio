import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SkeletonHero, SkeletonCardGrid } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <main className="min-h-screen">
      <Section className="pb-16">
        <Container>
          <SkeletonHero />
        </Container>
      </Section>
      <Section className="py-8">
        <Container>
          <SkeletonCardGrid count={4} />
        </Container>
      </Section>
    </main>
  )
}
