import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SkeletonCardGrid, SkeletonHero, SkeletonTagRow } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <main className="min-h-screen">
      <Section className="pt-10 pb-6 md:pt-12 md:pb-8 lg:pt-14 lg:pb-8">
        <Container>
          <SkeletonHero />
        </Container>
      </Section>
      <Section className="pt-0 pb-12 md:pt-0 md:pb-14 lg:pt-0 lg:pb-16">
        <Container>
          <div className="space-y-8">
            <SkeletonTagRow />
            <SkeletonCardGrid count={6} />
          </div>
        </Container>
      </Section>
    </main>
  )
}
