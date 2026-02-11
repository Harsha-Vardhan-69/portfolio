import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { calculateReadingTime } from './utils'

export interface BlogPost {
  slug: string
  title: string
  summary: string
  date: string
  tags: string[]
  readingTime: number
  draft?: boolean
  content: string
  author?: string
  image?: string
}

const BLOG_PATH = path.join(process.cwd(), 'content', 'blog')

let allPostsCache: BlogPost[] | null = null
let postBySlugCache: Map<string, BlogPost> | null = null

function buildCaches() {
  if (allPostsCache && postBySlugCache) return

  try {
    const files = fs.readdirSync(BLOG_PATH)
    const posts = files
      .filter((file) => file.endsWith('.mdx'))
      .map((file) => {
        const slug = file.replace('.mdx', '')
        const fullPath = path.join(BLOG_PATH, file)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContents)

        return {
          slug,
          title: data.title || 'Untitled',
          summary: data.summary || '',
          date: data.date || new Date().toISOString(),
          tags: data.tags || [],
          readingTime: calculateReadingTime(content),
          draft: data.draft || false,
          content,
          author: data.author || 'Harsha',
          image: data.image || '',
        } as BlogPost
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    allPostsCache = posts
    postBySlugCache = new Map(posts.map((post) => [post.slug, post]))
  } catch (error) {
    console.warn('Error reading blog posts:', error)
    allPostsCache = []
    postBySlugCache = new Map()
  }
}

function getPublishedPosts() {
  buildCaches()
  return (allPostsCache || []).filter((post) => !post.draft)
}

export function getAllBlogPosts(): BlogPost[] {
  return getPublishedPosts()
}

export function getBlogPost(slug: string): BlogPost | null {
  buildCaches()
  return postBySlugCache?.get(slug) || null
}

export function getRelatedPosts(currentSlug: string, tags: string[], limit = 3): BlogPost[] {
  const allPosts = getPublishedPosts()
  const tagSet = new Set(tags.map((tag) => tag.toLowerCase()))

  const relatedPosts = allPosts
    .filter((post) => post.slug !== currentSlug)
    .filter((post) => post.tags.some((tag) => tagSet.has(tag.toLowerCase())))
    .slice(0, limit)

  if (relatedPosts.length < limit) {
    const recentPosts = allPosts
      .filter((post) => post.slug !== currentSlug)
      .filter((post) => !relatedPosts.some((related) => related.slug === post.slug))
      .slice(0, limit - relatedPosts.length)

    return [...relatedPosts, ...recentPosts]
  }

  return relatedPosts
}

export function getBlogTags(): string[] {
  const allPosts = getPublishedPosts()
  const tagCounts = new Map<string, number>()

  allPosts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1)
    })
  })

  return Array.from(tagCounts.keys()).sort()
}

export function getPostsByTag(tag: string): BlogPost[] {
  const normalizedTag = tag.toLowerCase()
  return getPublishedPosts().filter((post) =>
    post.tags.some((existingTag) => existingTag.toLowerCase() === normalizedTag)
  )
}
