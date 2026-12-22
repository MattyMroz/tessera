import { sampleTimes, springTo, type Edge, type Spring } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

type Glide = { readonly spring: Spring; readonly run: Animation }

const HIGHLIGHT = 'data-highlighted'
const BY_KEYS = 'data-keys'
const MOVES: ReadonlySet<string> = new Set(['ArrowDown', 'ArrowUp'])
const RESTING: Edge = { at: 0, velocity: 0 }

// ── Driver ────────────────────────────────────────────────────────────────────

function placeOf(glide: Glide | undefined): Edge {
  const elapsed = glide?.run.playState === 'running' ? glide.run.currentTime : null
  return glide && typeof elapsed === 'number' ? glide.spring(elapsed) : RESTING
}

export function driveRows(root: HTMLElement, viewport: HTMLElement, rows: HTMLElement): () => void {
  let known = viewport.scrollTop
  let glide: Glide | undefined

  const stop = (): void => {
    glide?.run.cancel()
    glide = undefined
  }

  const follow = (): void => {
    const way = viewport.scrollTop - known
    known = viewport.scrollTop
    if (way === 0) return
    const { at, velocity } = placeOf(glide)
    stop()
    const { followSlide } = readMotion(rows)
    if (!root.hasAttribute(BY_KEYS) || followSlide.lead <= 0) return
    const spring = springTo({ at: at + way, velocity }, 0, followSlide.lead, followSlide.damping)
    const frames = sampleTimes(followSlide.lead).map((offset) => ({ offset, translate: `0 ${spring(offset * followSlide.lead).at}px` }))
    glide = { spring, run: rows.animate(frames, { duration: followSlide.lead, easing: 'linear' }) }
  }

  const listeners = new AbortController()
  const { signal } = listeners
  const highlights = new MutationObserver(follow)
  highlights.observe(rows, { subtree: true, attributes: true, attributeFilter: [HIGHLIGHT] })
  root.addEventListener('keydown', ({ key }) => root.toggleAttribute(BY_KEYS, MOVES.has(key)), { capture: true, signal })
  root.addEventListener('pointermove', ({ movementX, movementY }) => (movementX !== 0 || movementY !== 0) && root.removeAttribute(BY_KEYS), { capture: true, signal })
  viewport.addEventListener('scroll', () => (known = viewport.scrollTop), { passive: true, signal })

  return () => {
    listeners.abort()
    highlights.disconnect()
    stop()
    root.removeAttribute(BY_KEYS)
  }
}
