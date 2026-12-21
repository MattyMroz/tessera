import { writeInstance } from '../../parts/instance'
import type { ScreenAxis } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'
import { THEME_CONFIG } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ScrollAreaLook = { readonly always: boolean; readonly fades: ScreenAxis | null }

type Lane = { readonly axis: ScreenAxis; readonly track: HTMLElement; readonly thumb: HTMLElement }

type Reach = { readonly room: number; readonly range: number; readonly length: number; readonly travel: number; readonly edge: number }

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
const NOWHERE: Reach = { room: 0, range: 0, length: 0, travel: 0, edge: 0 }

// ── Lengths ───────────────────────────────────────────────────────────────────

export function thumbLength(room: number, size: number, lane: number, least: number): number {
  if (size - room < ROUNDING || lane <= 0) return 0
  return Math.min(lane, Math.max(least, (lane * room) / size))
}

export function shareOf(way: number, whole: number): number {
  return whole <= 0 ? 0 : Math.min(1, Math.max(0, way / whole))
}

function pixels(value: string): number {
  return Number.parseFloat(value) || 0
}

function alongOf<T>(axis: ScreenAxis, x: T, y: T): T {
  return axis === 'x' ? x : y
}

function moved(axis: ScreenAxis, way: number): string {
  return alongOf(axis, `${way}px 0`, `0 ${way}px`)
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
  const linked = 'ScrollTimeline' in window
  const reasons = new Set<Reason>(always ? ['always'] : [])
  let reaches: readonly Reach[] = []
  let measured = ''
  let runs: readonly Animation[] = []
  let wanted: number | null = null

  const way = (axis: ScreenAxis): number => (axis === 'x' && root.matches(RTL) ? -1 : 1)
  const scrolledOf = (axis: ScreenAxis): number => alongOf(axis, viewport.scrollLeft, viewport.scrollTop)
  const thumbAt = ({ axis }: Lane, distance: number): string => moved(axis, way(axis) * distance)

  const scrollTo = (axis: ScreenAxis, position: number, instant = readMotion(root).choice <= 0): void =>
    viewport.scrollTo({ [alongOf(axis, 'left', 'top')]: position, behavior: instant ? 'instant' : 'smooth' })

  // ── Places ──────────────────────────────────────────────────────────────────

  const place = (): void => {
    const positions = lanes.map(({ axis }) => way(axis) * scrolledOf(axis))
    lanes.forEach((lane, index) => {
      const position = positions[index] ?? 0
      const { range, travel, edge } = reaches[index] ?? NOWHERE
      lane.thumb.style.translate = thumbAt(lane, travel * shareOf(position, range))
      if (lane.axis === fades) writeInstance(viewport, { '--ts-i-start': shareOf(position, edge), '--ts-i-value': shareOf(range - position, edge) })
    })
  }

  const link = (): void => {
    if (!linked || runs.length > 0) return
    runs = lanes.flatMap((lane, index) => {
      const { axis, thumb } = lane
      const { range, travel, edge } = reaches[index] ?? NOWHERE
      const along = (part: HTMLElement, from: number, to: number, ...frames: Keyframe[]): Animation =>
        part.animate(frames, { timeline: new ScrollTimeline({ source: viewport, axis }), fill: 'both', rangeStart: `${from}px`, rangeEnd: `${to}px` })
      if (range <= 0) return []
      const slide = along(thumb, 0, range, { translate: thumbAt(lane, 0) }, { translate: thumbAt(lane, travel) })
      if (edge <= 0) return [slide]
      return [slide, along(viewport, 0, edge, { '--ts-i-start': 0 }, { '--ts-i-start': 1 }), along(viewport, range - edge, range, { '--ts-i-value': 1 }, { '--ts-i-value': 0 })]
    })
  }

  const unlink = (): void => {
    place()
    runs.forEach((run) => run.cancel())
    runs = []
  }

  const measure = (): void => {
    const { scrollPaddingInlineStart, scrollPaddingBlockStart } = getComputedStyle(viewport)
    const next = lanes.map(({ axis, track, thumb }): Reach => {
      const { width, height } = getComputedStyle(track)
      const { minWidth, minHeight } = getComputedStyle(thumb)
      const room = alongOf(axis, viewport.clientWidth, viewport.clientHeight)
      const size = alongOf(axis, viewport.scrollWidth, viewport.scrollHeight)
      const lane = pixels(alongOf(axis, width, height))
      const length = thumbLength(room, size, lane, pixels(alongOf(axis, minWidth, minHeight)))
      const edge = axis === fades ? pixels(alongOf(axis, scrollPaddingInlineStart, scrollPaddingBlockStart)) : 0
      return length === 0 ? NOWHERE : { room, range: size - room, length, travel: lane - length, edge }
    })
    const seen = JSON.stringify(next)
    if (seen === measured) return
    measured = seen
    reaches = next
    lanes.forEach(({ axis, track, thumb }, index) => {
      const { length } = next[index] ?? NOWHERE
      track.toggleAttribute(OVERFLOW, length > 0)
      writeInstance(thumb, { [alongOf(axis, '--ts-i-inline-size', '--ts-i-block-size')]: `${length}px` })
    })
    viewport.tabIndex = next.some(({ length }) => length > 0) ? 0 : -1
    const scrolling = runs.length > 0
    unlink()
    if (scrolling) link()
  }

  // ── Showing ─────────────────────────────────────────────────────────────────

  const show = (reason: Reason, on: boolean): void => {
    if (on) reasons.add(reason)
    else reasons.delete(reason)
    root.toggleAttribute(SHOWN, reasons.size > 0)
  }

  const scroll = (): void => {
    link()
    show('scrolling', true)
  }

  const rest = (): void => {
    if (reasons.has('held')) return
    wanted = null
    unlink()
    show('scrolling', false)
    viewport.addEventListener('scroll', scroll, { passive: true, once: true })
  }

  // ── Pointer ─────────────────────────────────────────────────────────────────

  const grab = ({ axis, track }: Lane, { range, travel }: Reach, event: PointerEvent): void => {
    const from = alongOf(axis, event.clientX, event.clientY)
    const scrolled = scrolledOf(axis)
    const grip = new AbortController()
    const follow = ({ clientX, clientY }: PointerEvent): void => scrollTo(axis, scrolled + ((alongOf(axis, clientX, clientY) - from) * range) / travel, true)
    const release = (): void => {
      grip.abort()
      track.removeAttribute(HELD)
      show('held', false)
      rest()
    }
    track.setPointerCapture(event.pointerId)
    track.addEventListener('pointermove', follow, { signal: grip.signal })
    track.addEventListener('lostpointercapture', release, { signal: grip.signal })
    track.setAttribute(HELD, '')
    show('held', true)
  }

  const down = (lane: Lane, reach: Reach, event: PointerEvent): void => {
    if (event.button !== PRIMARY_BUTTON) return
    const { axis, thumb } = lane
    const { left, top, right, bottom } = thumb.getBoundingClientRect()
    const at = alongOf(axis, event.clientX, event.clientY)
    const page = reach.room * PAGE_SHARE
    if (at < alongOf(axis, left, top)) scrollTo(axis, scrolledOf(axis) - page)
    else if (at > alongOf(axis, right, bottom)) scrollTo(axis, scrolledOf(axis) + page)
    else grab(lane, reach, event)
  }

  const wheelOverLane = (event: WheelEvent): void => {
    if (event.ctrlKey) return
    const { scrollLeft, scrollTop } = viewport
    viewport.scrollBy({ left: event.deltaX, top: event.deltaY, behavior: 'instant' })
    if (scrollLeft !== viewport.scrollLeft || scrollTop !== viewport.scrollTop) event.preventDefault()
  }

  const wheelSideways = (event: WheelEvent): void => {
    if (event.ctrlKey || event.shiftKey || event.deltaX !== 0) return
    const from = wanted ?? way('x') * scrolledOf('x')
    const next = Math.min(viewport.scrollWidth - viewport.clientWidth, Math.max(0, from + event.deltaY))
    if (next === from) return
    event.preventDefault()
    wanted = next
    scrollTo('x', way('x') * next)
  }

  // ── Life ────────────────────────────────────────────────────────────────────

  const listeners = new AbortController()
  const { signal } = listeners
  const resizes = new ResizeObserver(measure)
  for (const part of [viewport, content, ...lanes.map(({ track }) => track)]) resizes.observe(part)
  measure()
  root.toggleAttribute(SHOWN, always)
  root.addEventListener('pointerenter', ({ pointerType }) => pointerType !== TOUCH && show('inside', true), { signal })
  root.addEventListener('pointerleave', () => show('inside', false), { signal })
  viewport.addEventListener('scroll', scroll, { passive: true, once: true })
  viewport.addEventListener('scrollend', rest, { signal })
  window.addEventListener(THEME_CONFIG.changeEvent, measure, { signal })
  if (!linked) viewport.addEventListener('scroll', place, { passive: true, signal })
  if (lanes.every(({ axis }) => axis === 'x')) viewport.addEventListener('wheel', wheelSideways, { passive: false, signal })
  lanes.forEach((lane, index) => {
    lane.track.addEventListener('pointerdown', (event) => down(lane, reaches[index] ?? NOWHERE, event), { signal })
    lane.track.addEventListener('mousedown', (event) => event.preventDefault(), { signal })
    lane.track.addEventListener('wheel', wheelOverLane, { passive: false, signal })
  })

  return () => {
    listeners.abort()
    viewport.removeEventListener('scroll', scroll)
    resizes.disconnect()
    runs.forEach((run) => run.cancel())
    root.removeAttribute(SHOWN)
  }
}
