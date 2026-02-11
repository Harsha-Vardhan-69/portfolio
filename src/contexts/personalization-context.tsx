'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { getPersonalizationData, setPersonalizationData, clearPersonalizationData, type PersonalizationData } from '@/lib/personalization'

interface PersonalizationContextType extends PersonalizationData {
  setVisitorName: (name: string) => void
  clearData: () => void
  isLoading: boolean
}

const PersonalizationContext = createContext<PersonalizationContextType | undefined>(undefined)

export function PersonalizationProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PersonalizationData>({})
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load data on client side only
    const personalizationData = getPersonalizationData()
    setData(personalizationData)
    setIsLoading(false)
  }, [])

  const setVisitorName = (name: string) => {
    const newData = { visitorName: name }
    setPersonalizationData(newData)
    setData(prev => ({ ...prev, ...newData }))
  }

  const clearData = () => {
    clearPersonalizationData()
    setData({})
  }

  const value: PersonalizationContextType = {
    ...data,
    setVisitorName,
    clearData,
    isLoading,
  }

  return (
    <PersonalizationContext.Provider value={value}>
      {children}
    </PersonalizationContext.Provider>
  )
}

export function usePersonalization() {
  const context = useContext(PersonalizationContext)
  if (context === undefined) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider')
  }
  return context
}
