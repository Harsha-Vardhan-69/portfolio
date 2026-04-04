'use client'

import { useTheme } from 'next-themes'
import { useEffect } from 'react'
import { BRAND_ASSETS, resolveAvailableBrandAsset } from '@/lib/brand-assets'

function upsertHeadLink(rel: string, href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)

  if (!link) {
    link = document.createElement('link')
    link.rel = rel
    document.head.appendChild(link)
  }

  link.href = href
}

export function ThemeFaviconSync() {
  const { resolvedTheme } = useTheme()
  const activeTheme =
    resolvedTheme === 'dark' || resolvedTheme === 'light' ? resolvedTheme : undefined

  useEffect(() => {
    let isMounted = true

    const syncFavicon = async () => {
      const faviconHref = await resolveAvailableBrandAsset(activeTheme)

      if (!isMounted) {
        return
      }

      upsertHeadLink('icon', faviconHref)
      upsertHeadLink('shortcut icon', faviconHref)
      upsertHeadLink('apple-touch-icon', BRAND_ASSETS.default)
    }

    void syncFavicon()

    return () => {
      isMounted = false
    }
  }, [activeTheme])

  return null
}
