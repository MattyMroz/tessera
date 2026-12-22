import { planFlight, restingOn, type Box, type PillState, type Walls } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'
import { frameBefore } from '../toolbar/toolbar-ink'

// ── Types ─────────────────────────────────────────────────────────────────────

export type DayInk = { move(to: HTMLElement | null): void }

const AXIS = 'x'
const NO_WALLS: Walls = { start: Number.NEGATIVE_INFINITY, end: Number.POSITIVE_INFINITY }

// ── Crossings ─────────────────────────────────────────────────────────────────

export function coversMiddle({ start, end, cross }: PillState, { x, y, width, height }: Box, depth: number): boolean {
  const middle = { x: x + width / 2, y: y + height / 2 }
  return start.at <= middle.x && end.at >= middle.x && cross.at <= middle.y && cross.at + depth >= middle.y
}

// ── Ink ───────────────────────────────────────────────────────────────────────

export function createDayInk(attribute: string): DayInk {
  const turns = new Map<HTMLElement, number>()
  let inked: HTMLElement | null = null

  const turn = (day: HTMLElement, on: boolean, wait = 0): void => {
    window.clearTimeout(turns.get(day))
    turns.delete(day)
    if (wait > 0) turns.set(day, window.setTimeout(() => turn(day, on), wait))
    else day.toggleAttribute(attribute, on)
  }

  return {
    move(to) {
      const from = inked
      if (to === from) return
      inked = to
      const [old, next] = [from, to].map((day) => (day?.isConnected ? day.getBoundingClientRect() : undefined))
      const flight = old && next && to ? planFlight({ axis: AXIS, from: restingOn(old, AXIS), to: next, walls: NO_WALLS, slide: readMotion(to).slide }) : undefined
      if (from) turn(from, false, flight && old && frameBefore(flight, (state) => !coversMiddle(state, old, old.height)))
      if (to) turn(to, true, flight && next && frameBefore(flight, (state) => coversMiddle(state, next, next.height)))
    },
  }
}
