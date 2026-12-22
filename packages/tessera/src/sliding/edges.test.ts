import { describe, expect, it } from 'vitest'
import { footFrames, framesOf, legAt, legFrames, planFlight, restingOn, SETTLED, spareOf, springTo, within, type Box, type PillFlight, type Slide, type Walls } from './edges'

const STRETCH: Slide = { lead: 160, trail: 320, climb: 240, damping: 1 }
const GLIDE: Slide = { lead: 200, trail: 200, climb: 240, damping: 1 }
const BOUNCE: Slide = { lead: 260, trail: 260, climb: 300, damping: 0.6 }
const OPEN: Walls = { start: -1000, end: 1000 }
const LEFT: Box = { x: 0, y: 4, width: 60, height: 28 }
const RIGHT: Box = { x: 180, y: 4, width: 90, height: 28 }
const TIMES = Array.from({ length: 41 }, (_, index) => index * 10)

function fly(from: Box, to: Box, slide: Slide, walls: Walls = OPEN): PillFlight {
  const flight = planFlight({ axis: 'x', from: restingOn(from, 'x'), to, walls, slide })
  if (!flight) throw new Error('expected a flight')
  return flight
}

function share(from: number, to: number, at: number): number {
  return (at - from) / (to - from)
}

describe('springTo', () => {
  it.each([1, 0.6])('starts from the given place and speed with damping %s', (damping) => {
    const spring = springTo({ at: 40, velocity: -0.7 }, 100, 200, damping)
    expect(spring(0).at).toBeCloseTo(40, 6)
    expect(spring(0).velocity).toBeCloseTo(-0.7, 6)
  })

  it.each([1, 0.6])('gives a velocity that is the slope of the place with damping %s', (damping) => {
    const spring = springTo({ at: 0, velocity: 0.4 }, 100, 200, damping)
    for (const time of [20, 60, 120]) {
      expect(spring(time).velocity).toBeCloseTo((spring(time + 0.01).at - spring(time - 0.01).at) / 0.02, 3)
    }
  })

  it('leaves half a percent of the way at the settle time', () => {
    expect(springTo({ at: 0, velocity: 0 }, 100, 200, 1)(200).at).toBeCloseTo(99.5, 1)
  })
})

describe('planFlight', () => {
  it.each([
    ['right', LEFT, RIGHT, 'end', 'start'],
    ['left', RIGHT, LEFT, 'start', 'end'],
  ] as const)('sends the leading edge ahead of the trailing one on the way %s', (_, from, to, lead, trail) => {
    const flight = fly(from, to, STRETCH)
    const begin = restingOn(from, 'x')
    const finish = restingOn(to, 'x')
    for (const time of [30, 60, 90, 120]) {
      const state = flight.at(time)
      const ahead = share(begin[lead].at, finish[lead].at, state[lead].at)
      const behind = share(begin[trail].at, finish[trail].at, state[trail].at)
      expect(ahead).toBeGreaterThan(behind + 0.05)
    }
  })

  it('stretches the pill on the way and never makes it shorter than the shorter of the two places', () => {
    const lengths = TIMES.map((time) => fly(LEFT, RIGHT, STRETCH).at(time)).map(({ start, end }) => end.at - start.at)
    expect(Math.max(...lengths)).toBeGreaterThan(RIGHT.width + 40)
    expect(Math.min(...lengths)).toBeGreaterThanOrEqual(LEFT.width - 1e-6)
  })

  it('moves a vertical pill as one piece at its own pace', () => {
    const below: Box = { ...LEFT, y: 104 }
    const flight = planFlight({ axis: 'y', from: restingOn(LEFT, 'y'), to: below, walls: OPEN, slide: STRETCH })
    expect(flight?.duration).toBe(STRETCH.climb)
    for (const time of TIMES) {
      const state = flight?.at(time)
      expect((state?.end.at ?? 0) - (state?.start.at ?? 0)).toBeCloseTo(LEFT.height, 6)
    }
  })

  it('keeps the length of the pill between the two places when both edges share a pace', () => {
    const lengths = TIMES.map((time) => fly(LEFT, RIGHT, GLIDE).at(time)).map(({ start, end }) => end.at - start.at)
    expect(Math.max(...lengths)).toBeLessThanOrEqual(RIGHT.width + 1e-6)
    expect(Math.min(...lengths)).toBeGreaterThanOrEqual(LEFT.width - 1e-6)
  })

  it('goes past the target and back only when it is springy', () => {
    const ends = (slide: Slide) => TIMES.map((time) => fly(LEFT, RIGHT, slide).at(time).end.at)
    expect(Math.max(...ends(STRETCH))).toBeLessThanOrEqual(270 + 1e-6)
    expect(Math.max(...ends(BOUNCE))).toBeGreaterThan(274)
  })

  it('stands exactly on the target from the end of the flight', () => {
    const flight = fly(LEFT, RIGHT, STRETCH)
    expect(flight.duration).toBe(320)
    expect(flight.at(320)).toEqual(restingOn(RIGHT, 'x'))
    expect(flight.at(900)).toEqual(restingOn(RIGHT, 'x'))
  })

  it('takes over a running flight without a jump of the place or the speed', () => {
    const first = fly(LEFT, RIGHT, STRETCH)
    const now = first.at(70)
    const second = planFlight({ axis: 'x', from: now, to: LEFT, walls: OPEN, slide: STRETCH })
    expect(second?.at(0).start.at).toBeCloseTo(now.start.at, 6)
    expect(second?.at(0).end.at).toBeCloseTo(now.end.at, 6)
    expect(second?.at(0).start.velocity).toBeCloseTo(now.start.velocity, 6)
    expect(second?.at(0).end.velocity).toBeCloseTo(now.end.velocity, 6)
  })

  it('stops an edge at the wall of the container', () => {
    const flight = fly(LEFT, RIGHT, BOUNCE, { start: 0, end: 270 })
    expect(Math.max(...TIMES.map((time) => flight.at(time).end.at))).toBe(270)
  })

  it('has nothing to fly when the pill stands on the target or the motion is off', () => {
    const near: Box = { ...LEFT, x: LEFT.x + SETTLED / 2 }
    expect(planFlight({ axis: 'x', from: restingOn(LEFT, 'x'), to: near, walls: OPEN, slide: STRETCH })).toBeUndefined()
    expect(planFlight({ axis: 'x', from: restingOn(LEFT, 'x'), to: RIGHT, walls: OPEN, slide: { ...STRETCH, lead: 0 } })).toBeUndefined()
  })
})

describe('within', () => {
  it.each([
    ['leaves the last edge of the new place when the removed one stood after it', RIGHT, LEFT, { x: 60, y: 4, width: 0, height: 28 }],
    ['leaves the first edge of the new place when the removed one stood before it', LEFT, RIGHT, { x: 180, y: 4, width: 0, height: 28 }],
    ['keeps the common part when the new place took over the removed one', { x: 0, y: 4, width: 90, height: 28 }, LEFT, LEFT],
  ])('%s', (_, removed, room, start) => {
    expect(within(removed, room)).toEqual(start)
  })
})

describe('legAt', () => {
  const corner = { radius: 9, line: 1 }
  const middle = corner.radius - corner.line / 2

  it.each([0, 0.5, 1, 4, 9, 14, 17])('keeps the foot and the corner of the sheet tangent %s px from its edge', (gap) => {
    const foot = { x: gap + corner.line - corner.radius, y: corner.line - corner.radius + legAt(gap, corner).sink }
    const corners = { x: corner.radius, y: corner.radius }
    expect(Math.hypot(corners.x - foot.x, corners.y - foot.y)).toBeCloseTo(middle + middle, 6)
  })

  it('cuts the foot at the point where it meets the corner of the sheet', () => {
    const { drop, sink } = legAt(4, corner)
    const foot = corner.line - corner.radius + sink
    expect(corner.line + drop).toBeCloseTo((foot + corner.radius) / 2, 6)
  })

  it.each([17, 60, -30])('leaves the whole foot in place %s px from the edge', (gap) => {
    expect(legAt(gap, corner)).toEqual({ drop: 0, sink: 0 })
  })
})

describe('legFrames', () => {
  const sheet: Walls = { start: 0, end: 400 }
  const corner = { radius: 9, line: 1 }

  it('moves the leg only on the side that comes near the edge of the sheet', () => {
    const flight = fly(LEFT, RIGHT, STRETCH)
    expect(legFrames(flight, 'start', sheet, corner)?.leg.at(0)).toEqual({ offset: 0, translate: '0px 8px' })
    expect(legFrames(flight, 'start', sheet, corner)?.leg.at(-1)).toEqual({ offset: 1, translate: '0px 0px' })
    expect(legFrames(flight, 'end', sheet, corner)).toBeUndefined()
    expect(footFrames(flight, RIGHT, 'start').at(0)).toEqual({ offset: 0, translate: '-180px 0px' })
  })
})

describe('framesOf', () => {
  const numbers = (value: Keyframe[string] | undefined): number[] => [...String(value).matchAll(/-?[\d.]+(?:e-?\d+)?/g)].map(Number)
  const along = (frames: readonly Keyframe[], index: number): number => numbers(frames[index]?.translate)[0] ?? 0

  it.each([false, true])('ends the frame and the fill on their places at rest, mirrored %s', (mirrored) => {
    const { frame, fill } = framesOf(fly(LEFT, RIGHT, STRETCH), RIGHT, mirrored)
    expect(numbers(frame.at(-1)?.translate)).toEqual([0, 0])
    expect(numbers(fill.at(-1)?.translate)).toEqual([0, 0])
  })

  it.each([
    [false, 'end', 'start'],
    [true, 'start', 'end'],
  ] as const)('holds one edge with the frame and the other with the fill in every frame, mirrored %s', (mirrored, framed, filled) => {
    const flight = fly(LEFT, RIGHT, STRETCH)
    const { frame, fill } = framesOf(flight, RIGHT, mirrored)
    const rest = restingOn(RIGHT, 'x')
    frame.forEach(({ offset }, index) => {
      const state = flight.at(Number(offset) * flight.duration)
      expect(along(frame, index)).toBeCloseTo(state[framed].at - rest[framed].at, 4)
      expect(along(frame, index) + along(fill, index)).toBeCloseTo(state[filled].at - rest[filled].at, 4)
    })
  })

  it('ends on a stretched box as an offset from the place of the pill', () => {
    const squeezed: Box = { ...LEFT, width: LEFT.width + 5 }
    const { frame, fill } = framesOf(fly(LEFT, squeezed, STRETCH), LEFT, false)
    expect(numbers(frame.at(-1)?.translate)).toEqual([5, 0])
    expect(numbers(fill.at(-1)?.translate)).toEqual([-5, 0])
  })

  it('moves a vertical pill along the y axis', () => {
    const below: Box = { ...LEFT, y: 104 }
    const flight = planFlight({ axis: 'y', from: restingOn(LEFT, 'y'), to: below, walls: OPEN, slide: STRETCH })
    expect(numbers(flight && framesOf(flight, below, false).frame[0]?.translate)).toEqual([0, -100])
  })

  it('asks for as much spare length as the pill stretches past its place', () => {
    const flight = fly(LEFT, RIGHT, STRETCH)
    const longest = Math.max(...TIMES.map((time) => flight.at(time).end.at - flight.at(time).start.at))
    expect(spareOf(flight, RIGHT)).toBeGreaterThan(longest - RIGHT.width - 2)
    expect(spareOf(fly(LEFT, RIGHT, GLIDE), RIGHT)).toBeCloseTo(0, 6)
  })
})
