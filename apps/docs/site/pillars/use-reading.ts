'use client'

import { useEffect, useState, type RefObject } from 'react'

export function useReading<T>(host: RefObject<HTMLElement | null>, read: (host: HTMLElement) => T): T | undefined {
  const [reading, setReading] = useState<T>()

  useEffect(() => {
    const element = host.current
    if (!element) return
    let last = ''
    const measure = () => {
      const next = read(element)
      const text = JSON.stringify(next)
      if (text === last) return
      last = text
      setReading(next)
    }
    const resized = new ResizeObserver(measure)
    const changed = new MutationObserver(measure)
    resized.observe(element)
    changed.observe(element, { attributes: true, childList: true, subtree: true })
    changed.observe(document.documentElement, { attributes: true })
    document.fonts.addEventListener('loadingdone', measure)
    return () => {
      resized.disconnect()
      changed.disconnect()
      document.fonts.removeEventListener('loadingdone', measure)
    }
  }, [host, read])

  return reading
}
