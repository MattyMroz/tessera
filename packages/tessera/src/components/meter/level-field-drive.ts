import { writeInstance } from '../../parts/instance'
import { framesOf, planFlight, restingOn, spareOf, type Box, type PillFlight } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

export type CellsDrive = { show(): void; disconnect(): void }

type Running = { readonly flight: PillFlight; readonly animations: readonly Animation[] }

// ── Constants ─────────────────────────────────────────────────────────────────

const CELL = ":scope > [data-slot='cell']"
const FRAME = "[data-slot='frame']"
const FILL = "[data-slot='fill']"
const RTL = ':dir(rtl)'

// ── Cells ─────────────────────────────────────────────────────────────────────

function boxOf(cell: HTMLElement): Box {
  return { x: cell.offsetLeft, y: cell.offsetTop, width: cell.offsetWidth, height: cell.offsetHeight }
}

function elapsedOf(animation: Animation | undefined): number {
  const time = animation?.currentTime
  return typeof time === 'number' ? time : Number.POSITIVE_INFINITY
}

export function driveCells(lane: HTMLElement): CellsDrive {
  const running = new WeakMap<HTMLElement, Running>()
  let shown: readonly Box[] = []

  const cells = (): HTMLElement[] => [...lane.querySelectorAll<HTMLElement>(CELL)]

  const halt = (cell: HTMLElement): void => {
    running.get(cell)?.animations.forEach((animation) => animation.cancel())
    running.delete(cell)
  }

  const fly = (cell: HTMLElement, before: Box, to: Box, end: number): void => {
    const frame = cell.querySelector<HTMLElement>(FRAME)
    const fill = cell.querySelector<HTMLElement>(FILL)
    if (!frame || !fill) return
    const course = running.get(cell)
    const elapsed = elapsedOf(course?.animations[0])
    const from = course && elapsed < course.flight.duration ? course.flight.at(elapsed) : restingOn(before, 'x')
    const flight = planFlight({ axis: 'x', from, to, walls: { start: 0, end }, slide: readMotion(lane).followSlide })
    halt(cell)
    if (!flight) return
    const mirrored = lane.matches(RTL)
    cell.toggleAttribute('data-mirrored', mirrored)
    writeInstance(cell, { '--ts-i-spare': `${spareOf(flight, to)}px` })
    const frames = framesOf(flight, to, mirrored)
    const timing: KeyframeAnimationOptions = { duration: flight.duration, easing: 'linear' }
    running.set(cell, { flight, animations: [frame.animate(frames.frame, timing), fill.animate(frames.fill, timing)] })
  }

  return {
    show() {
      const elements = cells()
      const boxes = elements.map(boxOf)
      const last = shown.at(-1)
      if (shown.length > 0 && shown.length !== boxes.length) {
        const end = lane.offsetWidth
        elements.forEach((cell, index) => {
          const to = boxes[index]
          if (to && last) fly(cell, shown[index] ?? { ...last, x: end, width: 0 }, to, end)
        })
      }
      shown = boxes
    },
    disconnect() {
      cells().forEach(halt)
    },
  }
}
