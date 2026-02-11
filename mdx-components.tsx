import type { MDXComponents } from 'mdx/types'
import Image, { ImageProps } from 'next/image'

function CustomImage(props: ImageProps) {
  return (
    <Image
      {...props}
      className="rounded-lg shadow-lg"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  )
}

function CustomCode({ children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono" {...props}>
      {children}
    </code>
  )
}

function CustomPre({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) {
  return (
    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono my-4" {...props}>
      {children}
    </pre>
  )
}

function CustomBlockquote({ children, ...props }: React.HTMLAttributes<HTMLQuoteElement>) {
  return (
    <blockquote className="border-l-4 border-primary-600 pl-4 italic text-gray-600 dark:text-gray-400 my-4" {...props}>
      {children}
    </blockquote>
  )
}

function CustomH1({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6 font-serif" {...props}>
      {children}
    </h1>
  )
}

function CustomH2({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8 font-serif" {...props}>
      {children}
    </h2>
  )
}

function CustomH3({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-3 mt-6" {...props}>
      {children}
    </h3>
  )
}

function CustomParagraph({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4" {...props}>
      {children}
    </p>
  )
}

function CustomLink({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isExternal = href?.startsWith('http')

  return (
    <a
      href={href}
      className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 underline transition-colors"
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {children}
    </a>
  )
}

function CustomUL({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul className="list-disc list-inside space-y-2 mb-4 text-gray-600 dark:text-gray-400" {...props}>
      {children}
    </ul>
  )
}

function CustomOL({ children, ...props }: React.HTMLAttributes<HTMLOListElement>) {
  return (
    <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-600 dark:text-gray-400" {...props}>
      {children}
    </ol>
  )
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    img: CustomImage as never,
    code: CustomCode,
    pre: CustomPre,
    blockquote: CustomBlockquote,
    h1: CustomH1,
    h2: CustomH2,
    h3: CustomH3,
    p: CustomParagraph,
    a: CustomLink,
    ul: CustomUL,
    ol: CustomOL,
    ...components,
  }
}
