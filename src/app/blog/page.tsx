import { getAllBlogPosts, type BlogPost } from '@/lib/blog'
import BlogPageClient from './blog-client'

export default async function BlogPage() {
  let blogPosts: BlogPost[] = []
  let availableTags: string[] = ['All']

  try {
    // Get real blog posts from MDX files (server-side)
    blogPosts = getAllBlogPosts()
    const tags = Array.from(new Set(blogPosts.flatMap((post) => post.tags))).sort()
    availableTags = ['All', ...tags]
  } catch {
    console.warn('No blog posts found - using fallback data')
    // Fallback to empty arrays if no posts found
    blogPosts = []
    availableTags = ['All']
  }

  return (
    <BlogPageClient 
      initialPosts={blogPosts} 
      availableTags={availableTags} 
    />
  )
}
