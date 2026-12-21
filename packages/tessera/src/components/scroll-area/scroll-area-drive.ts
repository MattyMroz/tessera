import { writeInstance } from '../../parts/instance'
import type { ScreenAxis } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ScrollAreaLook = { readonly always: boolean; readonly fades: ScreenAxis | null }

type Lane = { readonly axis: ScreenAxis; readonly track: HTMLElement; readonly thumb: HTMLElement }

type Reach = { readonly room: number; readonly range: number; readonly length: number; readonly travel: number }

type Run = { readonly part: HTMLElement; readonly axis: ScreenAxis; readonly frames: Keyframe[]; readonly from: number; readonly to: number }

type Reason = 'always' | 'inside' | 'scrolling' | 'held'

const VIEWPORT = ":scope > [data-slot='viewport']"
const CONTENT = ":scope > [data-slot='content']"
const LANE = ":scope > [data-slot='lane']"
const THUMB = ":scope > [data-slot='thumb']"
const SHOWN = 'data-shown'
const HELD = 'data-held'
const OVERFLOW = 'data-overflow'
const RTL = ':dir(rtl)'
const TOUCH = 'touch'
const PRIMARY_BUTTON = 0
const PAGE_SHARE = 0.9
const ROUNDING = 1
const WHOLE = 1
const NOWHERE: Reach = { room: 0, range: 0, length: 0, travel: 0 }

// ── Lengths ───────────────────────────────────────────────────────────────────

export function thumbLength(room: number, size: number, lane: number, least: number): number {
  if (size - room < ROUNDING || lane <= 0) return 0
  return Math.min(lane, Math.max(least, (lane * room) / size))
}

export function shareOf(position: number, from: number, to: number): number {
  return to <= from ? 1 : Math.min(1, Math.max(0, (position - from) / (to - from)))
}

function pixels(value: string): number {
  return Number.parseFloat(value) || 0
}

function alongOf(axis: ScreenAxis, x: number, y: number): number {
  return axis === 'x' ? x : y
}

function moved(axis: ScreenAxis, way: number): string {
  return axis === 'x' ? `${way}px 0` : `0 ${way}px`
}

function same(a: Reach, b: Reach): boolean {
  return a.room === b.room && a.range === b.range && a.length === b.length && a.travel === b.travel
}

// ── Driver ────────────────────────────────────────────────────────────────────

export function driveScrollArea(root: HTMLElement, { always, fades }: ScrollAreaLook): () => void {
  const viewport = root.querySelector<HTMLElement>(VIEWPORT)
  const content = viewport?.querySelector<HTMLElement>(CONTENT)
  if (!viewport || !content) throw new Error('driveScrollArea needs a viewport and its content')
  const lanes = [...root.querySelectorAll<HTMLElement>(LANE)].flatMap((track): Lane[] => {
    const thumb = track.querySelector<HTMLElement>(THUMB)
    return thumb ? [{ axis: track.dataset.axis === 'x' ? 'x' : 'y', track, thumb }] : []
  })
  const reaches = new Map<Lane, Reach>()
  const reasons = new Set<Reason>(always ? ['always'] : [])
  let thumbRuns: (() => void)[] = []
  let fadeRuns: (() => void)[] = []
  let wanted: number | null = null

  const way = (axis: ScreenAxis): number => (axis === 'x' && root.matches(RTL) ? -1 : 1)
  const positionOf = (axis: ScreenAxis): number => Math.abs(alongOf(axis, viewport.scrollLeft, viewport.scrollTop))
  const reachOf = (lane: Lane): Reach => reaches.get(lane) ?? NOWHERE
  const scrollBehavior = (): ScrollBehavior => (readMotion(root).choice > 0 ? 'smooth' : 'instant')

  // ── Runs ────────────────────────────────────────────────────────────────────

  const runAlong = ({ part, axis, frames, from, to }: Run): (() => void) => {
    if ('ScrollTimeline' in window) {
      const timeline = new ScrollTimeline({ source: viewport, axis })
      const run = part.animate(frames, { timeline, fill: 'both', rangeStart: `${from}px`, rangeEnd: `${to}px` })
      return () => run.cancel()
    }
    const run = part.animate(frames, { duration: WHOLE, fill: 'both' })
    const place = (): void => {
      run.currentTime = shareOf(positionOf(axis), from, to) * WHOLE
    }
    run.pause()
    place()
    viewport.addEventListener('scroll', place, { passive: true })
    return () => {
      viewport.removeEventListener('scroll', place)
      run.cancel()
    }
  }

  const stopThumbs = (): void => {
    thumbRuns.forEach((stop) => stop())
    thumbRuns = []
  }

  const runThumbs = (): void => {
    stopThumbs()
    thumbRuns = lanes.flatMap((lane) => {
      const { range, travel } = reachOf(lane)
      if (travel <= 0) return []
      const frames = [{ translate: moved(lane.axis, 0) }, { translate: moved(lane.axis, way(lane.axis) * travel) }]
      return [runAlong({ part: lane.thumb, axis: lane.axis, frames, from: 0, to: range })]
    })
  }

  const runFades = (): void => {
    fadeRuns.forEach((stop) => stop())
    fadeRuns = []
    const lane = lanes.find(({ axis }) => axis === fades)
    if (!lane) return
    const { axis } = lane
    const { range } = reachOf(lane)
    if (range <= 0) return
    const style = getComputedStyle(viewport)
    const edge = pixels(axis === 'x' ? style.scrollPaddingInlineStart : style.scrollPaddingBlockStart)
    fadeRuns = [
      runAlong({ part: viewport, axis, frames: [{ '--ts-i-start': 0 }, { '--ts-i-start': 1 }], from: 0, to: edge }),
      runAlong({ part: viewport, axis, frames: [{ '--ts-i-value': 1 }, { '--ts-i-value': 0 }], from: range - edge, to: range }),
    ]
  }

  // ── Showing ─────────────────────────────────────────────────────────────────

  const show = (): void => {
    const shown = reasons.size > 0
    if (shown === root.hasAttribute(SHOWN)) return
    root.toggleAttribute(SHOWN, shown)
    if (shown) {
      runThumbs()
      return
    }
    const fading = lanes.flatMap(({ track }) => track.getAnimations().map((animation) => animation.finished))
    void Promise.allSettled(fading).then(() => {
      if (!root.hasAttribute(SHOWN)) stopThumbs()
    })
  }

  const keep = (reason: Reason): void => {
    reasons.add(reason)
    show()
  }

  const drop = (reason: Reason): void => {
    reasons.delete(reason)
    show()
  }

  const measure = (): void => {
    const next = lanes.map(({ axis, track, thumb }): Reach => {
      const [room, size] = axis === 'x' ? [viewport.clientWidth, viewport.scrollWidth] : [viewport.clientHeight, viewport.scrollHeight]
      const lane = pixels(axis === 'x' ? getComputedStyle(track).width : getComputedStyle(track).height)
      const least = pixels(axis === 'x' ? getComputedStyle(thumb).minWidth : getComputedStyle(thumb).minHeight)
      const length = thumbLength(room, size, lane, least)
      return length === 0 ? NOWHERE : { room, range: size - room, length, travel: lane - length }
    })
    if (lanes.every((lane, index) => same(reachOf(lane), next[index] ?? NOWHERE) && reaches.has(lane))) return
    lanes.forEach((lane, index) => {
      const reach = next[index] ?? NOWHERE
      reaches.set(lane, reach)
      lane.track.toggleAttribute(OVERFLOW, reach.length > 0)
      writeInstance(lane.thumb, { [lane.axis === 'x' ? '--ts-i-inline-size' : '--ts-i-block-size']: `${reach.length}px` })
    })
    viewport.tabIndex = next.some(({ length }) => length > 0) ? 0 : -1
    runFades()
    if (root.hasAttribute(SHOWN)) runThumbs()
  }

  // ── Pointer ─────────────────────────────────────────────────────────────────

  const grab = (lane: Lane, event: PointerEvent): void => {
    const { axis, track } = lane
    const { range, travel } = reachOf(lane)
    const from = alongOf(axis, event.clientX, event.clientY)
    const scrolled = alongOf(axis, viewport.scrollLeft, viewport.scrollTop)
    const follow = (move: PointerEvent): void => {
      const position = scrolled + ((alongOf(axis, move.clientX, move.clientY) - from) * range) / travel
      viewport.scrollTo(axis === 'x' ? { left: position, behavior: 'instant' } : { top: position, behavior: 'instant' })
    }
    const release = (): void => {
      track.removeEventListener('pointermove', follow)
      track.removeEventListener('pointerup', release)
      track.removeEventListener('pointercancel', release)
      track.removeAttribute(HELD)
      drop('held')
    }
    track.setPointerCapture(event.pointerId)
    track.addEventListener('pointermove', follow)
    track.addEventListener('pointerup', release)
    track.addEventListener('pointercancel', release)
    track.setAttribute(HELD, '')
    keep('held')
  }

  const turnPage = ({ axis }: Lane, ahead: boolean, room: number): void => {
    const page = (ahead ? room : -room) * PAGE_SHARE
    viewport.scrollBy({ [axis === 'x' ? 'left' : 'top']: page, behavior: scrollBehavior() })
  }

  const down = (lane: Lane, event: PointerEvent): void => {
    if (event.button !== PRIMARY_BUTTON) return
    const { left, top, width, height } = lane.thumb.getBoundingClientRect()
    const start = alongOf(lane.axis, left, top)
    const at = alongOf(lane.axis, event.clientX, event.clientY)
    if (at >= start && at <= start + alongOf(lane.axis, width, height)) grab(lane, event)
    else turnPage(lane, at > start, reachOf(lane).room)
  }

  const wheelOverLane = (event: WheelEvent): void => {
    if (event.ctrlKey) return
    const before = [viewport.scrollLeft, viewport.scrollTop]
    viewport.scrollBy({ left: event.deltaX, top: event.deltaY, behavior: 'instant' })
    if (before[0] !== viewport.scrollLeft || before[1] !== viewport.scrollTop) event.preventDefault()
  }

  const wheelSideways = (event: WheelEvent): void => {
    if (event.ctrlKey || event.shiftKey || event.deltaX !== 0) return
    const limit = viewport.scrollWidth - viewport.clientWidth
    const from = wanted ?? positionOf('x')
    const next = Math.min(limit, Math.max(0, from + event.deltaY))
    if (next === from) return
    event.preventDefault()
    wanted = next
    viewport.scrollTo({ left: way('x') * next, behavior: scrollBehavior() })
  }

  const enter = (event: PointerEvent): void => {
    if (event.pointerType !== TOUCH) keep('inside')
  }
  const leave = (): void => drop('inside')
  const scroll = (): void => keep('scrolling')
  const rest = (): void => {
    wanted = null
    drop('scrolling')
    viewport.addEventListener('scroll', scroll, { passive: true, once: true })
  }
  const keepFocus = (event: MouseEvent): void => event.preventDefault()

  // ── Life ────────────────────────────────────────────────────────────────────

  const listeners = new AbortController()
  const { signal } = listeners
  const resizes = new ResizeObserver(measure)
  for (const part of [viewport, content, ...lanes.map(({ track }) => track)]) resizes.observe(part)
  measure()
  show()
  root.addEventListener('pointerenter', enter, { signal })
  root.addEventListener('pointerleave', leave, { signal })
  viewport.addEventListener('scroll', scroll, { passive: true, once: true, signal })
  viewport.addEventListener('scrollend', rest, { signal })
  if (lanes.every(({ axis }) => axis === 'x')) viewport.addEventListener('wheel', wheelSideways, { passive: false, signal })
  for (const lane of lanes) {
    lane.track.addEventListener('pointerdown', (event) => down(lane, event), { signal })
    lane.track.addEventListener('mousedown', keepFocus, { signal })
    lane.track.addEventListener('wheel', wheelOverLane, { passive: false, signal })
  }

  return () => {
    listeners.abort()
    viewport.removeEventListener('scroll', scroll)
    resizes.disconnect()
    fadeRuns.forEach((stop) => stop())
    stopThumbs()
    root.removeAttribute(SHOWN)
  }
}
