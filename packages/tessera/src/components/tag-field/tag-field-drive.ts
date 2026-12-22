import { visibleCount } from '../menubar/bar-overflow'

// ── Driver ────────────────────────────────────────────────────────────────────

const TAG = "[data-slot='tag']"
const COUNT = "[data-slot='count']"
const LEAST_SHOWN = 1

export function watchRoom(ruler: HTMLElement, onCount: (count: number) => void): () => void {
  let last = Number.NaN
  const measure = (): void => {
    const widths = Array.from(ruler.querySelectorAll<HTMLElement>(TAG), (tag) => tag.offsetWidth)
    const gap = Number.parseFloat(getComputedStyle(ruler).columnGap) || 0
    const more = ruler.querySelector<HTMLElement>(COUNT)?.offsetWidth ?? 0
    const next = Math.max(LEAST_SHOWN, visibleCount(widths, gap, more, ruler.clientWidth))
    if (next === last) return
    last = next
    onCount(next)
  }
  const sizes = new ResizeObserver(measure)
  const observe = (): void => {
    sizes.disconnect()
    sizes.observe(ruler)
    for (const part of ruler.children) sizes.observe(part)
  }
  const parts = new MutationObserver(observe)
  parts.observe(ruler, { childList: true })
  observe()
  measure()
  return () => {
    sizes.disconnect()
    parts.disconnect()
  }
}
