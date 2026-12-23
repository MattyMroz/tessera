import { useSyncExternalStore } from 'react'
import type { Direction } from '../theme/place'

const DIRECTION_ONLY = { attributes: true, attributeFilter: ['dir'] }

export function isRightToLeft(element: Element): boolean {
  return getComputedStyle(element).direction === 'rtl'
}

export function usePageDirection(): Direction {
  return useSyncExternalStore(followPage, readPage, () => 'ltr')
}

function followPage(notify: () => void): () => void {
  const turns = new MutationObserver(notify)
  for (const element of [document.documentElement, document.body]) turns.observe(element, DIRECTION_ONLY)
  return () => turns.disconnect()
}

function readPage(): Direction {
  return (document.body.dir || document.documentElement.dir) === 'rtl' ? 'rtl' : 'ltr'
}
