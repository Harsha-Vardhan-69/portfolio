'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { SectionHeading } from '@/components/layout/section-heading'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import { type BlogPost } from '@/lib/blog'

interface BlogPageClientProps {
  initialPosts: BlogPost[]
  availableTags: string[]
}

export default function BlogPageClient({ initialPosts, availableTags }: BlogPageClientProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All')

  const filteredPosts = useMemo(() => {
    if (selectedTag === 'All') return initialPosts
    return initialPosts.filter((post) => post.tags.includes(selectedTag))
  }, [selectedTag, initialPosts])

  const handleTagFilter = (tag: string) => {
    setSelectedTag(tag)
  }

  return (
    <main className="min-h-screen" id="main-content" role="main">
      {/* Hero Section */}
      <Section className="pt-10 pb-6 md:pt-12 md:pb-8 lg:pt-14 lg:pb-8" aria-labelledby="blog-heading">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10 md:mb-12"
          >
            <h1 id="blog-heading" className="sr-only">
              Blog and Insights
            </h1>
            <SectionHeading
              title="Blog & Insights"
              description="Thoughts, experiences, and best practices in software testing and quality assurance"
              titleClassName="text-4xl md:text-6xl"
              descriptionClassName="text-xl"
            />
          </motion.div>

          {/* Tag Filter */}
          {availableTags.length > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-3 mb-8 md:mb-10"
            >
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagFilter(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedTag === tag
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </motion.div>
          )}
        </Container>
      </Section>

      {/* Blog Posts Grid */}
      <Section className="pt-0 pb-12 md:pb-14 lg:pb-16">
        <Container>
          {filteredPosts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 48, scale: 0.93 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.58,
                    delay: index * 0.08,
                    type: 'spring',
                    stiffness: 110,
                    damping: 16,
                  }}
                  className="group"
                >
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="block h-full focus-interactive rounded-2xl"
                  >
                    <div className="bg-white/80 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl p-6 shadow-soft hover:shadow-large transition-all duration-500 border border-white/50 dark:border-gray-700/50 h-full group-hover:scale-[1.02]">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                          <time dateTime={post.date}>
                            {formatDate(post.date)}
                          </time>
                          <span>{post.readingTime} min read</span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        
                        <p className="text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                          {post.summary}
                        </p>
                        
                        {post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 text-xs font-medium bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-md"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-16"
            >
              <div className="bg-white/80 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl p-8 mx-auto max-w-md border border-white/50 dark:border-gray-700/50">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Coming Soon!
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Blog posts are currently being prepared. Check back soon for insights on software testing and quality assurance.
                </p>
                <Link href="/contact">
                  <Button>Get In Touch</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </Container>
      </Section>
    </main>
  )
}
