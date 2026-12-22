import { followDrags } from '../../behavior/drag'
import { TAP_SLOP } from '../../parts/range'
import { readMotion } from '../../sliding/motion'
import { SUBMENU_REST } from '../menu/submenu-pointer'
import { landingOf, nearestPlace, pageFrom, placesOf, stopsOf, type Span, type Way } from './carousel-values'

// ── Constants ─────────────────────────────────────────────────────────────────

const SLIDE = ":scope > [data-slot='slide']"
const HELD = 'data-held'
const RTL = ':dir(rtl)'
const OWN_DRAG = "input, textarea, select, [contenteditable], [role='slider'], [role='scrollbar']"

// ── Types ─────────────────────────────────────────────────────────────────────

export type CarouselRules = {
  readonly centered: boolean
  readonly first: number
  readonly onStops: (stops: readonly number[]) => void
  readonly onPlace: (index: number) => void
}

export type CarouselDrive = {
  go(index: number): void
  step(way: Way): void
  disconnect(): void
}

// ── Scrolling ─────────────────────────────────────────────────────────────────

function wayOf(lane: Element): Way {
  return lane.matches(RTL) ? -1 : 1
}

function scrollTo(lane: Element, place: number, still = false): void {
  const smooth = !still && readMotion(lane).choice > 0
  lane.scrollTo({ left: place * wayOf(lane), behavior: smooth ? 'smooth' : 'instant' })
}

function slideUnder(lane: HTMLElement, x: number): number {
  return [...lane.querySelectorAll(SLIDE)].findIndex((slide) => {
    const { left, right } = slide.getBoundingClientRect()
    return x >= left && x <= right
  })
}

export function revealThumb(strip: HTMLElement, thumb: HTMLElement): void {
  const frame = strip.getBoundingClientRect()
  const box = thumb.getBoundingClientRect()
  const past = box.left + box.width / 2 - frame.left - frame.width / 2
  scrollTo(strip, (strip.scrollLeft + past) * wayOf(strip))
}

// ── Driver ────────────────────────────────────────────────────────────────────

export function driveCarousel(lane: HTMLElement, { centered, first, onStops, onPlace }: CarouselRules): CarouselDrive {
  let spans: readonly Span[] = []
  let places: readonly number[] = []
  let stops: readonly number[] = []
  let current = first
  let goal: number | undefined
  let dragged = false
  let gripped = false

  const offset = (): number => lane.scrollLeft * wayOf(lane)

  const reached = (place: number | undefined): boolean => place === undefined || Math.abs(place - offset()) <= 1

  const measure = (): void => {
    const frame = lane.getBoundingClientRect()
    const way = wayOf(lane)
    const at = offset()
    spans = [...lane.querySelectorAll(SLIDE)].map((slide) => {
      const box = slide.getBoundingClientRect()
      const middle = way * (box.left + box.width / 2 - frame.left - frame.width / 2)
      const edge = way > 0 ? box.left - frame.left : frame.right - box.right
      return { start: at + (centered ? middle : edge), size: box.width }
    })
    places = placesOf(
      spans.map(({ start }) => start),
      lane.scrollWidth - lane.clientWidth,
    )
    const next = stopsOf(places)
    if (next.length === stops.length && next.every((stop, index) => stop === stops[index])) return
    stops = next
    onStops(next)
  }

  const show = (index: number): void => {
    if (index === current) return
    current = index
    onPlace(index)
  }

  const settle = (): void => {
    if (gripped || (goal !== undefined && !reached(places[goal]))) return
    goal = undefined
    lane.removeAttribute(HELD)
    show(nearestPlace(places, offset()))
  }

  const go = (index: number): void => {
    const place = places[index]
    if (place === undefined) return
    goal = nearestPlace(places, place)
    show(goal)
    if (reached(place)) settle()
    else scrollTo(lane, place)
  }

  const onScroll = (): void => {
    if (goal === undefined) show(nearestPlace(places, offset()))
  }

  const letGo = (): void => {
    goal = undefined
  }

  const onClick = (event: MouseEvent): void => {
    const byKeyboard = event.detail === 0
    if (dragged && !byKeyboard) {
      dragged = false
      event.preventDefault()
      event.stopPropagation()
      return
    }
    if (centered && event.target === lane) go(slideUnder(lane, event.clientX))
  }

  const stopDrags = followDrags(lane, (press) => {
    dragged = false
    const target = press.target instanceof Element ? press.target : null
    if (press.pointerType !== 'mouse' || target?.closest(OWN_DRAG) || lane.scrollWidth <= lane.clientWidth) return undefined
    const from = offset()
    const index = goal ?? current
    const way = wayOf(lane)
    let velocity = 0
    let lastX = press.clientX
    let lastAt = press.timeStamp
    const clickThrough = (): void => {
      if (!dragged && lane.hasPointerCapture(press.pointerId)) lane.releasePointerCapture(press.pointerId)
    }
    queueMicrotask(clickThrough)
    return {
      move(event) {
        if (!dragged && Math.abs(event.clientX - press.clientX) <= TAP_SLOP) return
        if (!dragged) {
          dragged = true
          gripped = true
          letGo()
          lane.setAttribute(HELD, '')
          lane.setPointerCapture(event.pointerId)
        }
        velocity = (way * (lastX - event.clientX)) / Math.max(1, event.timeStamp - lastAt)
        lastX = event.clientX
        lastAt = event.timeStamp
        lane.scrollLeft = way * from + press.clientX - event.clientX
      },
      end() {
        if (!gripped) return
        gripped = false
        const speed = performance.now() - lastAt > SUBMENU_REST ? 0 : velocity
        go(landingOf(places, index, offset(), speed, readMotion(lane).choice))
      },
    }
  })

  const resizes = new ResizeObserver(() => {
    const at = current
    measure()
    const place = places[at]
    if (place !== undefined && goal === undefined && !lane.hasAttribute(HELD)) scrollTo(lane, place, true)
  })
  resizes.observe(lane)
  for (const slide of lane.querySelectorAll(SLIDE)) resizes.observe(slide)
  measure()
  if (first > 0) scrollTo(lane, places[first] ?? 0, true)
  lane.addEventListener('scroll', onScroll, { passive: true })
  lane.addEventListener('scrollend', settle)
  lane.addEventListener('wheel', letGo, { passive: true })
  lane.addEventListener('touchstart', letGo, { passive: true })
  lane.addEventListener('click', onClick, { capture: true })

  return {
    go,
    step(way) {
      const from = goal ?? current
      const last = stops.at(-1) ?? 0
      const next = centered ? from + way : pageFrom(spans, from, way, lane.clientWidth)
      go(Math.min(last, Math.max(0, next)))
    },
    disconnect() {
      stopDrags()
      resizes.disconnect()
      lane.removeEventListener('scroll', onScroll)
      lane.removeEventListener('scrollend', settle)
      lane.removeEventListener('wheel', letGo)
      lane.removeEventListener('touchstart', letGo)
      lane.removeEventListener('click', onClick, { capture: true })
    },
  }
}
