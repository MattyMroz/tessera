// ── Constants ─────────────────────────────────────────────────────────────────

export const SAMPLE_STEP = 1 / 60
export const SETTLED = 0.5

const MILLISECONDS_PER_SECOND = 1000
const CRITICAL_DAMPING = 1
const CRITICAL_SETTLE = 7.43
const SPRINGY_SETTLE = 5.3

// ── Types ─────────────────────────────────────────────────────────────────────

export type ScreenAxis = 'x' | 'y'

export type Box = { readonly x: number; readonly y: number; readonly width: number; readonly height: number }

export type Walls = { readonly start: number; readonly end: number }

export type Edge = { readonly at: number; readonly velocity: number }

export type Slide = { readonly lead: number; readonly trail: number; readonly climb: number; readonly damping: number }

export type PillState = { readonly start: Edge; readonly end: Edge; readonly cross: Edge }

export type PillFlight = {
  readonly axis: ScreenAxis
  readonly to: Box
  readonly duration: number
  at(elapsed: number): PillState
}

export type FlightRequest = {
  readonly axis: ScreenAxis
  readonly from: PillState
  readonly to: Box
  readonly walls: Walls
  readonly slide: Slide
}

export type PieceFrames = { readonly frame: Keyframe[]; readonly fill: Keyframe[] }

export type Spring = (elapsed: number) => Edge

// ── Springs ───────────────────────────────────────────────────────────────────

function still(at: number): Edge {
  return { at, velocity: 0 }
}

export function springTo(from: Edge, target: number, settle: number, damping: number): Spring {
  if (settle <= 0) return () => still(target)
  const away = from.at - target
  if (damping >= CRITICAL_DAMPING) {
    const speed = CRITICAL_SETTLE / settle
    const push = from.velocity + speed * away
    return (elapsed) => {
      const fade = Math.exp(-speed * elapsed)
      return { at: target + (away + push * elapsed) * fade, velocity: (push - speed * (away + push * elapsed)) * fade }
    }
  }
  const speed = SPRINGY_SETTLE / (damping * settle)
  const decay = damping * speed
  const turn = speed * Math.sqrt(1 - damping * damping)
  const push = (from.velocity + decay * away) / turn
  return (elapsed) => {
    const fade = Math.exp(-decay * elapsed)
    const cos = Math.cos(turn * elapsed)
    const sin = Math.sin(turn * elapsed)
    return {
      at: target + (away * cos + push * sin) * fade,
      velocity: ((push * turn - decay * away) * cos - (away * turn + decay * push) * sin) * fade,
    }
  }
}

// ── Flights ───────────────────────────────────────────────────────────────────

function spanOf(box: Box, axis: ScreenAxis): Walls {
  return axis === 'x' ? { start: box.x, end: box.x + box.width } : { start: box.y, end: box.y + box.height }
}

function crossOf(box: Box, axis: ScreenAxis): number {
  return axis === 'x' ? box.y : box.x
}

export function restingOn(box: Box, axis: ScreenAxis): PillState {
  const { start, end } = spanOf(box, axis)
  return { start: still(start), end: still(end), cross: still(crossOf(box, axis)) }
}

function held(edge: Edge, walls: Walls): Edge {
  if (edge.at < walls.start) return still(walls.start)
  return edge.at > walls.end ? still(walls.end) : edge
}

export function planFlight({ axis, from, to, walls, slide }: FlightRequest): PillFlight | undefined {
  const target = spanOf(to, axis)
  const cross = crossOf(to, axis)
  const way = Math.max(Math.abs(target.start - from.start.at), Math.abs(target.end - from.end.at), Math.abs(cross - from.cross.at))
  const lead = axis === 'x' ? slide.lead : slide.climb
  if (way < SETTLED || lead <= 0) return undefined
  const drift = target.start + target.end - from.start.at - from.end.at
  const trail = axis === 'x' ? Math.max(slide.lead, slide.trail) : lead
  const pace = (leads: boolean): number => (leads ? lead : trail)
  const start = springTo(from.start, target.start, pace(drift <= 0), slide.damping)
  const end = springTo(from.end, target.end, pace(drift >= 0), slide.damping)
  const across = springTo(from.cross, cross, lead, CRITICAL_DAMPING)
  const room = { start: Math.min(walls.start, target.start, from.start.at), end: Math.max(walls.end, target.end, from.end.at) }
  const duration = drift === 0 ? lead : pace(false)
  return {
    axis,
    to,
    duration,
    at: (elapsed) => {
      if (elapsed >= duration) return restingOn(to, axis)
      return { start: held(start(elapsed), room), end: held(end(elapsed), room), cross: across(elapsed) }
    },
  }
}

// ── Frames ────────────────────────────────────────────────────────────────────

export function sampleTimes(duration: number): number[] {
  const samples = Math.max(1, Math.ceil(duration / MILLISECONDS_PER_SECOND / SAMPLE_STEP))
  return Array.from({ length: samples + 1 }, (_, index) => index / samples)
}

function moved(axis: ScreenAxis, along: number, across: number): string {
  return axis === 'x' ? `${along}px ${across}px` : `${across}px ${along}px`
}

export function framesOf({ axis, duration, at }: PillFlight, base: Box, mirrored: boolean): PieceFrames {
  const rest = restingOn(base, axis)
  const frame: Keyframe[] = []
  const fill: Keyframe[] = []
  for (const offset of sampleTimes(duration)) {
    const state = at(offset * duration)
    const start = state.start.at - rest.start.at
    const end = state.end.at - rest.end.at
    const held = mirrored ? start : end
    frame.push({ offset, translate: moved(axis, held, state.cross.at - rest.cross.at) })
    fill.push({ offset, translate: moved(axis, start + end - held - held, 0) })
  }
  return { frame, fill }
}

export function footFrames({ axis, duration, at }: PillFlight, base: Box): readonly [Keyframe[], Keyframe[]] {
  const rest = restingOn(base, axis)
  const side = (edge: 'start' | 'end'): Keyframe[] =>
    sampleTimes(duration).map((offset) => {
      const state = at(offset * duration)
      return { offset, translate: moved(axis, state[edge].at - rest[edge].at, state.cross.at - rest.cross.at) }
    })
  return [side('start'), side('end')]
}

export function spareOf({ axis, duration, at }: PillFlight, base: Box): number {
  const lengths = sampleTimes(duration).map((offset) => {
    const { start, end } = at(offset * duration)
    return end.at - start.at
  })
  return Math.max(0, Math.max(...lengths) - (axis === 'x' ? base.width : base.height))
}
