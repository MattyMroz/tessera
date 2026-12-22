import { sampleTimes, springTo, type Edge, type Spring } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

type Glide = { readonly spring: Spring; readonly run: Animation }

const VIEW = "[data-slot='view']"
const ROWS = "[data-slot='rows']"
const HIGHLIGHT = 'data-highlighted'
const BY_KEYS = 'data-keys'
const MOVES: ReadonlySet<string> = new Set(['ArrowDown', 'ArrowUp'])
const RESTING: Edge = { at: 0, velocity: 0 }

// ── Driver ────────────────────────────────────────────────────────────────────

export function driveRows(root: HTMLElement | null): (() => void) | undefined {
  const view = root?.querySelector<HTMLElement>(VIEW)
  const rows = root?.querySelector<HTMLElement>(ROWS)
  if (!root || !view || !rows) return undefined
  let known = view.scrollTop
  let carried = RESTING
  let glide: Glide | undefined
  let since: CSSNumberish | null = null
  let frame = 0

  const settle = (): void => {
    if (!glide) return
    const elapsed = glide.run.playState === 'running' ? glide.run.currentTime : null
    carried = typeof elapsed === 'number' ? glide.spring(elapsed) : RESTING
    glide.run.cancel()
    glide = undefined
  }

  const start = (): void => {
    frame = 0
    const from = { at: carried.at + view.scrollTop - known, velocity: carried.velocity }
    known = view.scrollTop
    carried = RESTING
    const { climb, damping } = readMotion(rows).followSlide
    if (climb <= 0 || (from.at === 0 && from.velocity === 0)) return
    const spring = springTo(from, 0, climb, damping)
    const run = rows.animate(
      sampleTimes(climb).map((offset) => ({ offset, translate: `0 ${spring(offset * climb).at}px` })),
      { duration: climb, easing: 'linear' },
    )
    run.startTime = since
    glide = { spring, run }
  }

  const change = (): void => {
    if (!root.hasAttribute(BY_KEYS)) return
    settle()
    if (frame === 0) since = document.timeline.currentTime
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(start)
  }

  const press = ({ key }: KeyboardEvent): void => {
    root.toggleAttribute(BY_KEYS, MOVES.has(key))
    if (MOVES.has(key)) settle()
  }

  const listeners = new AbortController()
  const { signal } = listeners
  const highlights = new MutationObserver(change)
  highlights.observe(rows, { subtree: true, attributes: true, attributeFilter: [HIGHLIGHT] })
  root.addEventListener('keydown', press, { capture: true, signal })
  root.addEventListener('pointermove', ({ movementX, movementY }) => (movementX !== 0 || movementY !== 0) && root.removeAttribute(BY_KEYS), { capture: true, signal })
  view.addEventListener('scroll', () => frame === 0 && (known = view.scrollTop), { passive: true, signal })

  return () => {
    listeners.abort()
    highlights.disconnect()
    cancelAnimationFrame(frame)
    settle()
    root.removeAttribute(BY_KEYS)
  }
}
