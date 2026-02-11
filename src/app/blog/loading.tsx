import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SkeletonCardGrid, SkeletonHero, SkeletonTagRow } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <main className="min-h-screen">
      <Section className="pb-16">
        <Container>
          <div className="space-y-10">
            <SkeletonHero />
            <SkeletonTagRow />
          </div>
        </Container>
      </Section>
      <Section className="pb-20">
        <Container>
          <SkeletonCardGrid count={6} />
        </Container>
      </Section>
    </main>
  )
}
