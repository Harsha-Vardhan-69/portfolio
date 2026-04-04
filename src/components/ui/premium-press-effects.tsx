'use client'

import { useEffect } from 'react'

function createRipple(target: HTMLElement, x: number, y: number) {
  const rect = target.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height) * 1.35
  const ripple = document.createElement('span')

  ripple.className = 'premium-press-ripple'
  ripple.style.width = `${size}px`
  ripple.style.height = `${size}px`
  ripple.style.left = `${x - rect.left - size / 2}px`
  ripple.style.top = `${y - rect.top - size / 2}px`

  target.appendChild(ripple)
  ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
}

export function PremiumPressEffects() {
  useEffect(() => {
    const selector = 'button, .premium-press'

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target instanceof HTMLElement ? event.target.closest<HTMLElement>(selector) : null

      if (!target || target.hasAttribute('disabled') || target.getAttribute('aria-disabled') === 'true') {
        return
      }

      createRipple(target, event.clientX, event.clientY)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return
      }

      const target = event.target instanceof HTMLElement ? event.target.closest<HTMLElement>(selector) : null

      if (!target || target.hasAttribute('disabled') || target.getAttribute('aria-disabled') === 'true') {
        return
      }

      const rect = target.getBoundingClientRect()
      createRipple(target, rect.left + rect.width / 2, rect.top + rect.height / 2)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return null
}
