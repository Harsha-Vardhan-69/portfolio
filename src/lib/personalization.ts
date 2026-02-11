'use client'

export interface PersonalizationData {
  visitorName?: string
  visitCount?: number
  lastVisit?: string
}

// Storage utilities
export const STORAGE_KEY = 'harsha-portfolio-personalization'

export function getPersonalizationData(): PersonalizationData {
  if (typeof window === 'undefined') return {}
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch (error) {
    console.warn('Failed to parse personalization data:', error)
    return {}
  }
}

export function setPersonalizationData(data: Partial<PersonalizationData>) {
  if (typeof window === 'undefined') return
  
  try {
    const current = getPersonalizationData()
    const updated = { 
      ...current, 
      ...data,
      visitCount: (current.visitCount || 0) + (data.visitorName ? 1 : 0),
      lastVisit: new Date().toISOString()
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch (error) {
    console.warn('Failed to save personalization data:', error)
  }
}

export function clearPersonalizationData() {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.warn('Failed to clear personalization data:', error)
  }
}

export function shouldShowIntro(): boolean {
  const data = getPersonalizationData()
  return !data.visitorName
}
