import { describe, expect, test } from 'vitest'
import { coversMiddle, drawFrames, findTurns, measureSpare, planFlight, restOn, type Box, type Pace, type Sides } from './flight'

const PACE: Pace = { lead: 160, trail: 336, move: 240 }
const LEFT: Box = { x: 4, y: 4, width: 60, height: 24 }
const RIGHT: Box = { x: 180, y: 4, width: 90, height: 24 }
const BELOW: Box = { ...LEFT, y: 106 }
const TIMES = Array.from({ length: 34 }, (_, index) => index * 10)

function widthOf({ left, right }: Sides): number {
  return right.at - left.at
}

function shareOf(from: number, to: number, at: number): number {
  return (at - from) / (to - from)
}

function readShift(frame: Keyframe | undefined): readonly number[] {
  return String(frame?.translate)
    .split(' ')
    .map((length) => Number.parseFloat(length))
}

function createDice(seed: number): (sides: number) => number {
  let state = seed
  return (sides) => {
    state = (state * 1103515245 + 12345) % 2147483648
    return (state / 2147483648) * sides
  }
}

describe('planFlight', () => {
  test.each([
    ['right', LEFT, RIGHT, 'right', 'left'],
    ['left', RIGHT, LEFT, 'left', 'right'],
  ] as const)('on the way %s the leading edge runs ahead of the trailing one', (_, from, to, lead, trail) => {
    const flight = planFlight(restOn(from), to, PACE)
    for (const time of [30, 60, 90, 120]) {
      const now = flight.at(time)
      const ahead = shareOf(restOn(from)[lead].at, restOn(to)[lead].at, now[lead].at)
      const behind = shareOf(restOn(from)[trail].at, restOn(to)[trail].at, now[trail].at)
      expect(ahead).toBeGreaterThan(behind + 0.05)
    }
  })

  test('there and back take the same time', () => {
    expect(planFlight(restOn(LEFT), RIGHT, PACE).duration).toBe(planFlight(restOn(RIGHT), LEFT, PACE).duration)
  })

  test('a way down moves both sides as one piece for the time of a move', () => {
    const flight = planFlight(restOn(LEFT), BELOW, PACE)
    expect(flight.duration).toBe(PACE.move)
    for (const time of TIMES) expect(widthOf(flight.at(time))).toBeCloseTo(LEFT.width, 6)
  })

  test('a slanted way lasts as long as its slowest edge', () => {
    expect(planFlight(restOn(LEFT), { ...RIGHT, y: 106 }, PACE).duration).toBe(PACE.trail)
  })

  test('a place that only grows around its middle has two leading edges', () => {
    expect(planFlight(restOn(LEFT), { ...LEFT, x: 0, width: 68 }, PACE).duration).toBe(PACE.lead)
  })

  test('a flight stands on its target from the moment it ends', () => {
    const flight = planFlight(restOn(LEFT), RIGHT, PACE)
    expect(flight.at(PACE.trail)).toEqual(restOn(RIGHT))
    expect(flight.at(5000)).toEqual(restOn(RIGHT))
  })

  test('a way shorter than half a pixel or a motion turned off is no flight', () => {
    expect(planFlight(restOn(LEFT), { ...LEFT, x: LEFT.x + 0.4 }, PACE).duration).toBe(0)
    expect(planFlight(restOn(LEFT), RIGHT, { lead: 0, trail: 0, move: 0 }).duration).toBe(0)
    expect(planFlight(restOn(LEFT), RIGHT, { lead: 0, trail: 0, move: 0 }).at(0)).toEqual(restOn(RIGHT))
  })
})

describe('planFlight from a running flight', () => {
  test('a flight taken over keeps the place and the speed of every edge', () => {
    const now = planFlight(restOn(LEFT), RIGHT, PACE).at(70)
    const next = planFlight(now, BELOW, PACE).at(0)
    for (const side of ['left', 'right', 'top'] as const) {
      expect(next[side].at).toBeCloseTo(now[side].at, 6)
      expect(next[side].velocity).toBeCloseTo(now[side].velocity, 6)
    }
  })

  test('flights taken over at random never leave the track and never get thinner than its thinnest thing', () => {
    const roll = createDice(7)
    for (let round = 0; round < 300; round += 1) {
      const widths = Array.from({ length: 3 + Math.floor(roll(6)) }, () => 24 + roll(160))
      const places = widths.map((width, index): Box => ({ ...LEFT, x: widths.slice(0, index).reduce((sum, before) => sum + before + 2, 0), width }))
      const end = widths.reduce((sum, width) => sum + width + 2, -2)
      let now = restOn(LEFT)
      for (let hop = 0; hop < 6; hop += 1) {
        const to = places[Math.floor(roll(places.length))] ?? LEFT
        const flight = planFlight(hop === 0 ? restOn(to) : now, to, PACE)
        const seen = TIMES.map((time) => flight.at(time))
        expect(Math.min(...seen.map(({ left }) => left.at))).toBeGreaterThan(-0.5)
        expect(Math.max(...seen.map(({ right }) => right.at))).toBeLessThan(end + 0.5)
        expect(Math.min(...seen.map(widthOf))).toBeGreaterThan(Math.min(...widths) - 1)
        now = flight.at(roll(PACE.trail))
      }
    }
  })
})

describe('drawFrames', () => {
  test('a frame stands at every 1/240 of a second, so a 200 Hz screen follows the spring', () => {
    expect(drawFrames(planFlight(restOn(LEFT), RIGHT, PACE), false).frame).toHaveLength(82)
  })

  test.each([
    [false, 'right', 'left'],
    [true, 'left', 'right'],
  ] as const)('the frame holds one edge and the fill the other, mirrored: %s', (mirrored, held, free) => {
    const flight = planFlight(restOn(LEFT), RIGHT, PACE)
    const { frame, fill } = drawFrames(flight, mirrored)
    frame.forEach((step, index) => {
      const now = flight.at(Number(step.offset) * flight.duration)
      const [along = Number.NaN] = readShift(step)
      const [inside = Number.NaN] = readShift(fill[index])
      expect(along).toBeCloseTo(now[held].at - restOn(RIGHT)[held].at, 1)
      expect(along + inside).toBeCloseTo(now[free].at - restOn(RIGHT)[free].at, 1)
    })
  })

  test('both pieces end on their own places', () => {
    const { frame, fill } = drawFrames(planFlight(restOn(LEFT), RIGHT, PACE), false)
    expect([readShift(frame.at(-1)), readShift(fill.at(-1))]).toEqual([
      [0, 0],
      [0, 0],
    ])
  })

  test('a way down shifts only the frame', () => {
    const { frame, fill } = drawFrames(planFlight(restOn(LEFT), BELOW, PACE), false)
    expect(readShift(frame[0])).toEqual([0, LEFT.y - BELOW.y])
    expect(fill.map((step) => readShift(step)).flat().some((length) => length !== 0)).toBe(false)
  })
})

describe('measureSpare', () => {
  test('the fill needs as much spare length as the pill stretches past its target', () => {
    const flight = planFlight(restOn(LEFT), RIGHT, PACE)
    const longest = Math.max(...TIMES.map((time) => widthOf(flight.at(time))))
    expect(measureSpare(flight)).toBeGreaterThanOrEqual(longest - RIGHT.width)
    expect(measureSpare(flight)).toBeLessThan(RIGHT.x)
  })

  test('a pill that moves as one piece needs none', () => {
    expect(measureSpare(planFlight(restOn(LEFT), BELOW, PACE))).toBe(0)
  })
})

describe('findTurns', () => {
  const coverTurns = (from: Sides, to: Box, place: Box): readonly number[] =>
    findTurns(planFlight(from, to, PACE), (sides) => coversMiddle(sides, LEFT.height, place))

  test('the pill covers the target once and later when it is further', () => {
    const [near = Number.NaN, ...others] = coverTurns(restOn(LEFT), { ...LEFT, x: 66 }, { ...LEFT, x: 66 })
    const [far = Number.NaN] = coverTurns(restOn(LEFT), RIGHT, RIGHT)
    expect(others).toEqual([])
    expect(far).toBeGreaterThan(near)
    expect(far).toBeLessThan(PACE.lead)
  })

  test('the pill uncovers its origin once', () => {
    const flight = planFlight(restOn(LEFT), RIGHT, PACE)
    const [left = Number.NaN, ...others] = coverTurns(restOn(LEFT), RIGHT, LEFT)
    expect(others).toEqual([])
    expect(coversMiddle(flight.at(left), LEFT.height, LEFT)).toBe(false)
    expect(coversMiddle(flight.at(left - 5), LEFT.height, LEFT)).toBe(true)
  })

  test('the pill covers and uncovers a thing on its way', () => {
    expect(coverTurns(restOn(LEFT), RIGHT, { ...LEFT, x: 100, width: 40 })).toHaveLength(2)
  })
})
