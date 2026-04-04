'use client'

import Image from 'next/image'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { BRAND_ASSETS, resolveAvailableBrandAsset } from '@/lib/brand-assets'

type SiteLogoProps = {
  className?: string
  priority?: boolean
  size?: number
}

export function SiteLogo({
  className = 'h-full w-full object-contain',
  priority = false,
  size = 40,
}: SiteLogoProps) {
  const { resolvedTheme } = useTheme()
  const [src, setSrc] = useState<string>(BRAND_ASSETS.default)
  const activeTheme =
    resolvedTheme === 'dark' || resolvedTheme === 'light' ? resolvedTheme : undefined

  useEffect(() => {
    let isMounted = true

    const syncLogo = async () => {
      const nextSrc = await resolveAvailableBrandAsset(activeTheme)

      if (isMounted) {
        setSrc(nextSrc)
      }
    }

    void syncLogo()

    return () => {
      isMounted = false
    }
  }, [activeTheme])

  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      priority={priority}
      className={className}
      onError={() => {
        if (src !== BRAND_ASSETS.default) {
          setSrc(BRAND_ASSETS.default)
        }
      }}
    />
  )
}
