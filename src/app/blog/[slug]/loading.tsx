import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Skeleton, SkeletonArticle, SkeletonCardGrid } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <main className="min-h-screen">
      <Section className="pb-10">
        <Container size="md" className="space-y-6">
          <div className="space-y-3">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-12 w-4/5" />
            <Skeleton className="h-4 w-44" />
          </div>
          <SkeletonArticle />
        </Container>
      </Section>
      <Section className="pb-20 bg-gray-50 dark:bg-gray-900/40">
        <Container>
          <Skeleton className="h-8 w-44 mb-6" />
          <SkeletonCardGrid count={3} />
        </Container>
      </Section>
    </main>
  )
}
