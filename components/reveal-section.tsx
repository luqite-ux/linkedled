'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface RevealSectionProps {
  children: ReactNode
  className?: string
  id?: string
  immediate?: boolean
}

export function RevealSection({ children, className, id, immediate = false }: RevealSectionProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [state, setState] = useState<'pending' | 'revealed'>(immediate ? 'revealed' : 'pending')

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-motion-ready', 'true')
    }
    if (immediate) {
      setState('revealed')
      return
    }
    const node = ref.current
    if (!node) return

    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setState('revealed')
      return
    }

    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      setState('revealed')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('revealed')
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [immediate])

  return (
    <section id={id} ref={ref} data-reveal-state={state} className={cn('reveal-section', className)}>
      {children}
    </section>
  )
}
