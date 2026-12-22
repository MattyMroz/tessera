import { readMotion } from '../../sliding/motion'
import { visibleCount } from '../menubar/bar-overflow'

// ── Constants ─────────────────────────────────────────────────────────────────

const FIELD = "[data-slot='field']"
const TAG = "[data-slot='tag']"
const SHOWN = `${TAG}:not([data-overflow])`
const COUNT = "[data-slot='count']"
const INPUT = "[data-slot='input']"
const APPEAR = '--ts-motion-appear-scale'
const LEAST_SHOWN = 1
const FLASH_LENGTH = 3
const FLASH_HOLD = 0.4

// ── Motion ────────────────────────────────────────────────────────────────────

export function watchTags(root: HTMLElement | null): (() => void) | undefined {
  if (!root) return undefined
  const enter = (tag: HTMLElement): void => {
    const { choice, ease } = readMotion(tag)
    if (choice <= 0) return
    tag.animate([{ opacity: 0, scale: getComputedStyle(tag).getPropertyValue(APPEAR) }, { opacity: 1, scale: 1 }], { duration: choice, easing: ease })
  }
  const added = new MutationObserver((changes) => {
    for (const { addedNodes } of changes) for (const node of addedNodes) if (node instanceof HTMLElement && node.matches(SHOWN)) enter(node)
  })
  added.observe(root, { childList: true, subtree: true })
  return () => added.disconnect()
}

export function flashTag(root: Element | null | undefined, tag: string): void {
  const known = Array.from(root?.querySelectorAll<HTMLElement>(TAG) ?? []).find(({ dataset }) => dataset.tag === tag)
  if (!known) return
  const { hoverOut } = readMotion(known)
  known.animate([{ opacity: 1 }, { opacity: 1, offset: FLASH_HOLD }, { opacity: 0 }], { duration: hoverOut * FLASH_LENGTH, pseudoElement: '::after' })
}

export function lastShown(root: Element | null | undefined): HTMLElement | undefined {
  return Array.from(root?.querySelectorAll<HTMLElement>(SHOWN) ?? []).at(-1)
}

// ── Room ──────────────────────────────────────────────────────────────────────

function pixels(value: string): number {
  return Number.parseFloat(value) || 0
}

export function watchRoom(root: HTMLElement, onCount: (count: number) => void): () => void {
  const field = root.querySelector<HTMLElement>(FIELD) ?? root
  const all = (selector: string): HTMLElement[] => Array.from(field.querySelectorAll<HTMLElement>(selector))
  let last = Number.NaN
  const measure = (): void => {
    const { columnGap, paddingInlineStart, paddingInlineEnd } = getComputedStyle(field)
    const [input] = all(INPUT)
    const gap = pixels(columnGap)
    const least = input ? pixels(getComputedStyle(input).minInlineSize) + gap : 0
    const room = field.clientWidth - pixels(paddingInlineStart) - pixels(paddingInlineEnd) - least
    const widths = all(TAG).map(({ offsetWidth }) => offsetWidth)
    const next = Math.max(LEAST_SHOWN, visibleCount(widths, gap, all(COUNT)[0]?.offsetWidth ?? 0, room))
    if (next === last) return
    last = next
    onCount(next)
  }
  const sizes = new ResizeObserver(measure)
  const observe = (): void => {
    sizes.disconnect()
    for (const part of [field, ...all(TAG), ...all(COUNT)]) sizes.observe(part)
  }
  const parts = new MutationObserver(observe)
  parts.observe(field, { childList: true })
  observe()
  measure()
  return () => {
    sizes.disconnect()
    parts.disconnect()
  }
}
