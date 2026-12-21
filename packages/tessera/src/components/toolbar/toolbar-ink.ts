import { sampleTimes, springTo, type ScreenAxis } from '../../sliding/edges'
import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

type Span = { readonly start: number; readonly end: number; readonly middle: number }

export type ToolInk = { show(tool: HTMLElement): void; hide(tool: HTMLElement): void }

const INKED = 'data-inked'

// ── Crossings ─────────────────────────────────────────────────────────────────

export function frameBeforeCrossing(way: number, mark: number, settle: number, damping: number): number {
  if (way <= 0 || settle <= 0) return 0
  const edge = springTo({ at: 0, velocity: 0 }, way, settle, damping)
  const frames = sampleTimes(settle).map((share) => share * settle)
  const crossed = frames.findIndex((time) => edge(time).at >= mark)
  return frames.at(crossed === -1 ? -1 : Math.max(0, crossed - 1)) ?? 0
}

function spanOf(tool: HTMLElement, axis: ScreenAxis): Span {
  const { left, top, width, height } = tool.getBoundingClientRect()
  const [start, size] = axis === 'x' ? [left, width] : [top, height]
  return { start, end: start + size, middle: start + size / 2 }
}

function mirrored({ start, end, middle }: Span): Span {
  return { start: -end, end: -start, middle: -middle }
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
      const { slide } = readMotion(tool)
      const spans = [spanOf(from, axis), spanOf(tool, axis)] as const
      const [old, next] = spans[1].middle >= spans[0].middle ? spans : [mirrored(spans[0]), mirrored(spans[1])]
      from.toggleAttribute(INKED, true)
      turn(from, false, frameBeforeCrossing(next.start - old.start, old.middle - old.start, Math.max(slide.lead, slide.trail), slide.damping))
      turn(tool, true, frameBeforeCrossing(next.end - old.end, next.middle - old.end, slide.lead, slide.damping))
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
