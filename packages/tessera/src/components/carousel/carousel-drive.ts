import { TAP_SLOP } from '../../parts/range'
import { readMotion } from '../../sliding/motion'
import { landingOf, nearestPlace, placesOf } from './carousel-values'

// ── Constants ─────────────────────────────────────────────────────────────────

const PRIMARY_BUTTON = 0
const SLIDE = ":scope > [data-slot='slide']"
const HELD = 'data-held'
const RTL = ':dir(rtl)'

// ── Types ─────────────────────────────────────────────────────────────────────

export type CarouselAlign = 'start' | 'center'

export type CarouselOptions = {
  readonly align: CarouselAlign
  readonly onPlace: (index: number) => void
}

export type CarouselDrive = { go(index: number): void; disconnect(): void }

type Grip = { readonly pointer: number; readonly x: number; readonly from: number; readonly index: number; last: number; at: number; velocity: number; moved: boolean }

// ── Driver ────────────────────────────────────────────────────────────────────

export function driveCarousel(lane: HTMLElement, { align, onPlace }: CarouselOptions): CarouselDrive {
  let places: number[] = []
  let current = 0
  let grip: Grip | undefined

  const way = (): number => (lane.matches(RTL) ? -1 : 1)
  const offset = (): number => lane.scrollLeft * way()

  const measure = (): void => {
    const frame = lane.getBoundingClientRect()
    const sign = way()
    const at = offset()
    const starts = [...lane.querySelectorAll(SLIDE)].map((slide) => {
      const box = slide.getBoundingClientRect()
      if (align === 'center') return at + sign * (box.left + box.width / 2 - frame.left - frame.width / 2)
      return at + (sign > 0 ? box.left - frame.left : frame.right - box.right)
    })
    places = placesOf(starts, lane.scrollWidth - lane.clientWidth)
  }

  const show = (): void => {
    const next = nearestPlace(places, offset())
    if (next === current) return
    current = next
    onPlace(next)
  }

  const go = (index: number): void => {
    const place = places[index]
    if (place === undefined) return
    lane.scrollTo({ left: place * way(), behavior: readMotion(lane).choice > 0 ? 'smooth' : 'instant' })
  }

  const settle = (): void => {
    if (!grip) lane.removeAttribute(HELD)
  }

  const move = (event: PointerEvent): void => {
    if (!grip || event.pointerId !== grip.pointer) return
    if (!grip.moved && Math.abs(event.clientX - grip.x) <= TAP_SLOP) return
    if (!grip.moved) {
      grip.moved = true
      lane.setAttribute(HELD, '')
      lane.setPointerCapture(event.pointerId)
    }
    const elapsed = Math.max(1, event.timeStamp - grip.at)
    grip.velocity = (way() * (grip.last - event.clientX)) / elapsed
    grip.last = event.clientX
    grip.at = event.timeStamp
    lane.scrollLeft = (grip.from + way() * (grip.x - event.clientX)) * way()
  }

  const stop = (event: MouseEvent): void => {
    event.preventDefault()
    event.stopPropagation()
  }

  const up = (event: PointerEvent): void => {
    const held = grip
    if (!held || event.pointerId !== held.pointer) return
    grip = undefined
    lane.removeEventListener('pointermove', move)
    lane.removeEventListener('pointerup', up)
    lane.removeEventListener('pointercancel', up)
    if (!held.moved) return
    lane.addEventListener('click', stop, { capture: true, once: true })
    requestAnimationFrame(() => lane.removeEventListener('click', stop, { capture: true }))
    go(landingOf(places, held.index, offset(), held.velocity, readMotion(lane).choice))
  }

  const down = (event: PointerEvent): void => {
    if (event.button !== PRIMARY_BUTTON || event.pointerType !== 'mouse' || grip) return
    grip = { pointer: event.pointerId, x: event.clientX, from: offset(), index: current, last: event.clientX, at: event.timeStamp, velocity: 0, moved: false }
    lane.addEventListener('pointermove', move)
    lane.addEventListener('pointerup', up)
    lane.addEventListener('pointercancel', up)
  }

  const resizes = new ResizeObserver(() => {
    measure()
    show()
  })
  resizes.observe(lane)
  lane.querySelectorAll(SLIDE).forEach((slide) => resizes.observe(slide))
  measure()
  show()
  lane.addEventListener('scroll', show, { passive: true })
  lane.addEventListener('scrollend', settle)
  lane.addEventListener('pointerdown', down)

  return {
    go,
    disconnect() {
      resizes.disconnect()
      lane.removeEventListener('scroll', show)
      lane.removeEventListener('scrollend', settle)
      lane.removeEventListener('pointerdown', down)
      lane.removeEventListener('pointermove', move)
      lane.removeEventListener('pointerup', up)
      lane.removeEventListener('pointercancel', up)
    },
  }
}
