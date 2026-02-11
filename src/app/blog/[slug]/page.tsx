import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { getAllBlogPosts, getBlogPost, getRelatedPosts } from '@/lib/blog'
import { formatDate } from '@/lib/utils'
import { useMDXComponents as mdxComponents } from '../../../../mdx-components'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.filter((post) => !post.draft).map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    return {
      title: 'Post not found | Harsha - Software Tester',
    }
  }

  const absoluteUrl = `https://harsha-portfolio.vercel.app/blog/${slug}`

  return {
    title: `${post.title} | Harsha - Software Tester`,
    description: post.summary,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.summary,
      url: absoluteUrl,
      tags: post.tags,
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post || post.draft) {
    return notFound()
  }

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents({}),
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeHighlight],
      },
    },
  })

  const relatedPosts = getRelatedPosts(post.slug, post.tags, 3)

  return (
    <main className="min-h-screen" id="main-content">
      <Section className="pb-10">
        <Container size="md" className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-wide text-primary-600 dark:text-primary-400 font-semibold">
              Blog Post
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 font-serif leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">|</span>
              <span>{post.readingTime} min read</span>
              {post.author && (
                <>
                  <span aria-hidden="true">|</span>
                  <span>{post.author}</span>
                </>
              )}
            </div>
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <article className="prose prose-lg dark:prose-invert prose-headings:font-serif prose-a:text-primary-600 dark:prose-a:text-primary-400 max-w-none">
            {content}
          </article>
        </Container>
      </Section>

      {relatedPosts.length > 0 && (
        <Section className="pb-20 bg-gray-50 dark:bg-gray-900/40">
          <Container>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Related Posts
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedPosts.map((related, index) => (
                <ScrollReveal key={related.slug} delay={index * 0.07} y={32} scale={0.94}>
                  <Link
                    href={`/blog/${related.slug}`}
                    className="block rounded-xl bg-white dark:bg-gray-800 shadow hover:shadow-lg hover:-translate-y-0.5 transition-all border border-gray-200 dark:border-gray-700 p-5 focus-interactive"
                  >
                    <p className="text-xs uppercase tracking-wide text-primary-600 dark:text-primary-400 font-semibold">
                      {related.tags[0] || 'Blog'}
                    </p>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-2 line-clamp-2">
                      {related.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mt-2">
                      {related.summary}
                    </p>
                    <div className="text-xs text-gray-500 dark:text-gray-500 mt-3">
                      {formatDate(related.date)} | {related.readingTime} min read
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </main>
  )
}
