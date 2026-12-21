import { planFlight, restingOn, sampleTimes, type Box, type PillFlight, type PillState, type ScreenAxis, type Walls } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ToolInk = { show(tool: HTMLElement): void; hide(tool: HTMLElement): void }

const INKED = 'data-inked'
const NO_WALLS: Walls = { start: Number.NEGATIVE_INFINITY, end: Number.POSITIVE_INFINITY }

// ── Crossings ─────────────────────────────────────────────────────────────────

export function covers({ start, end }: PillState, point: number): boolean {
  return start.at <= point && end.at >= point
}

export function frameBefore({ duration, at }: PillFlight, holds: (state: PillState) => boolean): number {
  const frames = sampleTimes(duration).map((share) => share * duration)
  const first = frames.findIndex((time) => holds(at(time)))
  return frames.at(first === -1 ? -1 : Math.max(0, first - 1)) ?? 0
}

function middleOf({ x, y, width, height }: Box, axis: ScreenAxis): number {
  return axis === 'x' ? x + width / 2 : y + height / 2
}

// ── Ink ───────────────────────────────────────────────────────────────────────

export function createToolInk(axis: ScreenAxis): ToolInk {
  const turns = new Map<HTMLElement, number>()
  let left: HTMLElement | null = null

  const turn = (tool: HTMLElement, inked: boolean, delay: number): void => {
    window.clearTimeout(turns.get(tool))
    turns.delete(tool)
    if (delay > 0) turns.set(tool, window.setTimeout(() => turn(tool, inked, 0), delay))
    else tool.toggleAttribute(INKED, inked)
  }

  return {
    show(tool) {
      const from = left
      left = null
      if (!from?.isConnected) {
        turn(tool, true, 0)
        return
      }
      const old = from.getBoundingClientRect()
      const next = tool.getBoundingClientRect()
      const flight = planFlight({ axis, from: restingOn(old, axis), to: next, walls: NO_WALLS, slide: readMotion(tool).slide })
      if (!flight) {
        turn(tool, true, 0)
        return
      }
      from.toggleAttribute(INKED, true)
      turn(from, false, frameBefore(flight, (state) => !covers(state, middleOf(old, axis))))
      turn(tool, true, frameBefore(flight, (state) => covers(state, middleOf(next, axis))))
    },
    hide(tool) {
      turn(tool, false, 0)
      left = tool
      queueMicrotask(() => {
        left = null
      })
    },
  }
}
