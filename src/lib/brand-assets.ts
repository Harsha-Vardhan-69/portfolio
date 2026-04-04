export const BRAND_ASSETS = {
  default: '/favicon-light.png',
  light: '/favicon-light.png',
  dark: '/favicon-dark.png',
} as const

export type ResolvedSiteTheme = 'light' | 'dark' | undefined

const assetAvailability = new Map<string, boolean>()

export function getThemeBrandAsset(theme: ResolvedSiteTheme) {
  if (theme === 'dark') {
    return BRAND_ASSETS.dark
  }

  if (theme === 'light') {
    return BRAND_ASSETS.light
  }

  return BRAND_ASSETS.default
}

export async function resolveAvailableBrandAsset(theme: ResolvedSiteTheme) {
  const preferredAsset = getThemeBrandAsset(theme)

  if (preferredAsset === BRAND_ASSETS.default || typeof window === 'undefined') {
    return BRAND_ASSETS.default
  }

  const cachedAvailability = assetAvailability.get(preferredAsset)

  if (cachedAvailability !== undefined) {
    return cachedAvailability ? preferredAsset : BRAND_ASSETS.default
  }

  const isAvailable = await new Promise<boolean>((resolve) => {
    const image = new window.Image()

    image.onload = () => resolve(true)
    image.onerror = () => resolve(false)
    image.src = preferredAsset
  })

  assetAvailability.set(preferredAsset, isAvailable)

  return isAvailable ? preferredAsset : BRAND_ASSETS.default
}
