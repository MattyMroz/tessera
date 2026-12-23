import { springTo, standAt, type Edge } from './spring'

export type Box = { readonly x: number; readonly y: number; readonly width: number; readonly height: number }

export type Sides = { readonly left: Edge; readonly right: Edge; readonly top: Edge }

export type Pace = { readonly lead: number; readonly trail: number; readonly move: number }

export type Flight = { readonly to: Box; readonly duration: number; readonly at: (elapsed: number) => Sides }

export type Moment = { readonly offset: number; readonly sides: Sides }

export type Frames = { readonly frame: Keyframe[]; readonly fill: Keyframe[]; readonly words: Keyframe[] }

const SAMPLES_PER_MILLISECOND = 0.24
const SHORTEST_WAY = 0.5
const DECIMALS = 2

export function restOn({ x, y, width }: Box): Sides {
  return { left: standAt(x), right: standAt(x + width), top: standAt(y) }
}

export function planFlight(from: Sides, to: Box, { lead, trail, move }: Pace): Flight {
  const goal = restOn(to)
  const leftWay = goal.left.at - from.left.at
  const rightWay = goal.right.at - from.right.at
  const drift = leftWay + rightWay
  const across = Math.max(Math.abs(leftWay), Math.abs(rightWay)) >= SHORTEST_WAY ? (drift === 0 ? lead : trail) : 0
  const down = Math.abs(goal.top.at - from.top.at) >= SHORTEST_WAY ? move : 0
  const duration = move > 0 ? Math.max(across, down) : 0
  const left = springTo(from.left, goal.left.at, drift <= 0 ? lead : trail)
  const right = springTo(from.right, goal.right.at, drift >= 0 ? lead : trail)
  const top = springTo(from.top, goal.top.at, move)
  return {
    to,
    duration,
    at: (elapsed) => (elapsed >= duration ? goal : { left: left(elapsed), right: right(elapsed), top: top(elapsed) }),
  }
}

export function measureSpare({ to, duration, at }: Flight): number {
  const widths = sampleTimes(duration).map((time) => {
    const { left, right } = at(time)
    return right.at - left.at
  })
  return Math.max(0, ...widths.map((width) => width - to.width))
}

export function sampleFlight({ duration, at }: Flight): readonly Moment[] {
  return sampleTimes(duration).map((time) => ({ offset: duration > 0 ? time / duration : 1, sides: at(time) }))
}

export function drawFrames(flight: Flight, mirrored: boolean): Frames {
  const rest = restOn(flight.to)
  const steps = sampleFlight(flight).map(({ offset, sides: { left, right, top } }) => {
    const sides = [right.at - rest.right.at, left.at - rest.left.at] as const
    const [held, free] = mirrored ? [sides[1], sides[0]] : sides
    return { offset, held, inside: free - held, down: top.at - rest.top.at }
  })
  return {
    frame: steps.map(({ offset, held, down }) => ({ offset, translate: `${trim(held)}px ${trim(down)}px` })),
    fill: steps.map(({ offset, inside }) => ({ offset, translate: `${trim(inside)}px 0px` })),
    words: steps.map(({ offset, inside }) => ({ offset, translate: `${trim(inside / -2)}px 0px` })),
  }
}

export function coversMiddle({ left, right, top }: Sides, height: number, place: Box): boolean {
  const middle = place.x + place.width / 2
  const row = place.y + place.height / 2
  return left.at <= middle && right.at >= middle && top.at <= row && top.at + height >= row
}

export function findTurns({ duration, at }: Flight, holds: (sides: Sides) => boolean): readonly number[] {
  const times = sampleTimes(duration)
  return times.filter((time, index) => holds(at(time)) !== holds(at(times[index - 1] ?? 0)))
}

function sampleTimes(duration: number): number[] {
  const steps = Math.max(1, Math.ceil(duration * SAMPLES_PER_MILLISECOND))
  return Array.from({ length: steps + 1 }, (_, index) => (index / steps) * duration)
}

export function trim(length: number): number {
  return Number(length.toFixed(DECIMALS))
}
