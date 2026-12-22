import { writeInstance } from '../../parts/instance'
import { framesOf, planFlight, restingOn, spareOf, type Box, type PillFlight, type Slide } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'

// ── Constants ─────────────────────────────────────────────────────────────────

const PRIMARY_BUTTON = 0
const HOLD_DELAY = 400
const HOLD_PACE = 80
const CELL = ":scope > [data-slot='cell']"
const FRAME = "[data-slot='frame']"
const FILL = "[data-slot='fill']"
const STEP = '[data-step]'
const SPENT = ":disabled, [aria-disabled='true']"
const RTL = ':dir(rtl)'

// ── Types ─────────────────────────────────────────────────────────────────────

export type CellsDrive = { show(): void; disconnect(): void }

export type HoldOptions = { step(way: number): boolean; settle(): void }

type Course = { readonly flight: PillFlight; readonly animations: readonly Animation[] }

type Layout = { readonly width: number; readonly boxes: readonly Box[] }

// ── Cells ─────────────────────────────────────────────────────────────────────

function boxOf(cell: HTMLElement): Box {
  return { x: cell.offsetLeft, y: 0, width: cell.offsetWidth, height: cell.offsetHeight }
}

function elapsedOf(animation: Animation | undefined): number {
  const time = animation?.currentTime
  return typeof time === 'number' ? time : Number.POSITIVE_INFINITY
}

function together(duration: number): Slide {
  return { lead: duration, trail: duration, climb: duration, damping: 1 }
}

export function driveCells(lane: HTMLElement): CellsDrive {
  const courses = new WeakMap<HTMLElement, Course>()
  let shown: Layout | undefined

  const cells = (): HTMLElement[] => [...lane.querySelectorAll<HTMLElement>(CELL)]

  const halt = (cell: HTMLElement): void => {
    courses.get(cell)?.animations.forEach((animation) => animation.cancel())
    courses.delete(cell)
  }

  const fly = (cell: HTMLElement, before: Box, to: Box, width: number, mirrored: boolean): void => {
    const frame = cell.querySelector<HTMLElement>(FRAME)
    const fill = cell.querySelector<HTMLElement>(FILL)
    if (!frame || !fill) return
    const course = courses.get(cell)
    const elapsed = elapsedOf(course?.animations[0])
    const from = course && elapsed < course.flight.duration ? course.flight.at(elapsed) : restingOn(before, 'x')
    const flight = planFlight({ axis: 'x', from, to, walls: { start: 0, end: width }, slide: together(readMotion(lane).slide.climb) })
    halt(cell)
    cell.toggleAttribute('data-mirrored', mirrored)
    if (!flight) return
    writeInstance(cell, { '--ts-i-spare': `${spareOf(flight, to)}px` })
    const frames = framesOf(flight, to, mirrored)
    const timing: KeyframeAnimationOptions = { duration: flight.duration, easing: 'linear' }
    courses.set(cell, { flight, animations: [frame.animate(frames.frame, timing), fill.animate(frames.fill, timing)] })
  }

  return {
    show() {
      const elements = cells()
      const width = lane.offsetWidth
      const boxes = elements.map(boxOf)
      const before = shown
      shown = { width, boxes }
      if (!before || before.boxes.length === boxes.length || before.width === 0) return
      const mirrored = lane.matches(RTL)
      const stretch = width / before.width
      const emerging: Box = { x: mirrored ? 0 : width, y: 0, width: 0, height: 0 }
      elements.forEach((cell, index) => {
        const to = boxes[index]
        const old = before.boxes[index]
        if (to) fly(cell, old ? { ...old, x: old.x * stretch, width: old.width * stretch } : emerging, to, width, mirrored)
      })
    },
    disconnect() {
      cells().forEach(halt)
    },
  }
}

// ── Buttons ───────────────────────────────────────────────────────────────────

export function holdSteps(root: HTMLElement, { step, settle }: HoldOptions): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined
  let listening: AbortController | undefined

  const stop = (): void => {
    clearTimeout(timer)
    if (!listening) return
    listening.abort()
    listening = undefined
    settle()
  }

  const down = (event: PointerEvent): void => {
    const button = event.target instanceof Element ? event.target.closest<HTMLElement>(STEP) : null
    stop()
    if (event.button !== PRIMARY_BUTTON || !button || button.matches(SPENT)) return
    const way = Number(button.dataset.step)
    const tapped = event.pointerType !== 'mouse'
    let stepped = false
    const repeat = (wait: number): void => {
      timer = setTimeout(() => {
        stepped = step(way)
        if (stepped) repeat(HOLD_PACE)
      }, wait)
    }
    listening = new AbortController()
    const everywhere = { capture: true, signal: listening.signal }
    root.ownerDocument.addEventListener(
      'pointerup',
      () => {
        if (tapped && !stepped) step(way)
        stop()
      },
      everywhere,
    )
    root.ownerDocument.addEventListener('pointercancel', stop, everywhere)
    button.addEventListener('pointerleave', stop, { signal: listening.signal })
    if (!tapped) step(way)
    repeat(HOLD_DELAY)
  }

  root.addEventListener('pointerdown', down)
  return () => {
    stop()
    root.removeEventListener('pointerdown', down)
  }
}
