import { readMotion } from '../../sliding/motion'
import type { TipGroup } from '../tooltip/tip-group'

const ROW = 'a, button'
const LABEL = ":scope > [data-slot='label']"
const NAMES = ":is([data-recipe='row'], [data-recipe='control'], [data-recipe='item']) :is([data-slot='label'], [data-slot='trail'], [data-slot='description'])"
const OWN_TOOLTIP = 'data-tooltip-trigger'

export function nameOf(row: Element): string {
  return (row.getAttribute('aria-label') ?? row.querySelector(LABEL)?.textContent ?? '').trim()
}

export function fadeNamesIn(sidebar: HTMLElement): void {
  const { choice, ease } = readMotion(sidebar)
  if (choice <= 0) return
  for (const name of sidebar.querySelectorAll(NAMES)) name.animate({ opacity: [0, 1] }, { duration: choice, easing: ease })
}

export function tellNames(sidebar: HTMLElement, tips: TipGroup): () => void {
  const told = new Set<HTMLElement>()
  const listening = new AbortController()
  const { signal } = listening
  let over: HTMLElement | null = null

  const rowAt = (node: EventTarget | null): HTMLElement | null => {
    const row = node instanceof Element ? node.closest<HTMLElement>(ROW) : null
    if (!row || !sidebar.contains(row) || (row.hasAttribute(OWN_TOOLTIP) && !told.has(row))) return null
    return nameOf(row) === '' ? null : row
  }

  const describe = (row: HTMLElement): void => {
    tips.describe(row, nameOf(row))
    told.add(row)
    row.setAttribute(OWN_TOOLTIP, '')
  }

  const enter = (row: HTMLElement | null, pointerType: string): void => {
    if (row === over) return
    if (over) tips.trigger.onPointerLeave({ currentTarget: over })
    over = row
    if (!row) return
    describe(row)
    tips.trigger.onPointerEnter({ currentTarget: row, pointerType })
  }

  sidebar.addEventListener('pointerover', ({ target, pointerType }) => enter(rowAt(target), pointerType), { signal })
  sidebar.addEventListener('pointerleave', ({ pointerType }) => enter(null, pointerType), { signal })
  sidebar.addEventListener(
    'pointerdown',
    ({ target }) => {
      const row = rowAt(target)
      if (row) tips.trigger.onPointerDown({ currentTarget: row })
    },
    { signal },
  )
  sidebar.addEventListener(
    'focusin',
    ({ target }) => {
      const row = rowAt(target)
      if (!row) return
      describe(row)
      tips.trigger.onFocus({ currentTarget: row })
    },
    { signal },
  )
  sidebar.addEventListener(
    'focusout',
    ({ target, relatedTarget }) => {
      const row = rowAt(target)
      if (row) tips.trigger.onBlur({ currentTarget: row, relatedTarget })
    },
    { signal },
  )
  sidebar.addEventListener(
    'keydown',
    ({ target, key }) => {
      const row = rowAt(target)
      if (row) tips.trigger.onKeyDown({ currentTarget: row, key })
    },
    { signal },
  )

  return () => {
    listening.abort()
    tips.hide()
    for (const row of told) row.removeAttribute(OWN_TOOLTIP)
  }
}
