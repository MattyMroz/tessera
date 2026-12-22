import { describe, expect, it } from 'vitest'
import { planFlight, restingOn, type PillFlight, type ScreenAxis } from '../../sliding/edges'
import { covers, frameBefore } from './toolbar-ink'

const SIZE = 28
const MIDDLE = SIZE / 2
const FRAME = 1000 / 60
const SLIDE = { lead: 200, trail: 420, climb: 320, damping: 1 }
const WALLS = { start: Number.NEGATIVE_INFINITY, end: Number.POSITIVE_INFINITY }

const boxAt = (at: number) => ({ x: at, y: at, width: SIZE, height: SIZE })

function flightOf(axis: ScreenAxis, from: number, to: number): PillFlight {
  const flight = planFlight({ axis, from: restingOn(boxAt(from), axis), to: boxAt(to), walls: WALLS, slide: SLIDE })
  if (!flight) throw new Error('Nothing travels')
  return flight
}

const arrival = (axis: ScreenAxis, from: number, to: number) => frameBefore(flightOf(axis, from, to), (state) => covers(state, to + MIDDLE))
const departure = (axis: ScreenAxis, from: number, to: number) => frameBefore(flightOf(axis, from, to), (state) => !covers(state, from + MIDDLE))

const TRIPS: readonly (readonly [axis: ScreenAxis, from: number, to: number])[] = [
  ['x', 0, 30],
  ['x', 0, 90],
  ['x', 90, 0],
  ['y', 0, 30],
  ['y', 90, 0],
]

describe('the last frame before the plate changes the color of an icon', () => {
  it.each(TRIPS)('on %s from %i to %i still has the new icon in the open', (axis, from, to) => {
    const flight = flightOf(axis, from, to)
    const time = arrival(axis, from, to)
    expect(covers(flight.at(time), to + MIDDLE)).toBe(false)
    expect(covers(flight.at(time + FRAME + 1), to + MIDDLE)).toBe(true)
  })

  it.each(TRIPS)('on %s from %i to %i still has the old icon under the plate', (axis, from, to) => {
    const flight = flightOf(axis, from, to)
    const time = departure(axis, from, to)
    expect(covers(flight.at(time), from + MIDDLE)).toBe(true)
    expect(covers(flight.at(time + FRAME + 1), from + MIDDLE)).toBe(false)
  })

  it('comes later for a tool further away, and sooner for the tool the plate leaves', () => {
    expect(arrival('x', 0, 90)).toBeGreaterThan(arrival('x', 0, 30))
    expect(departure('x', 0, 90)).toBeLessThan(departure('x', 0, 30))
  })

  it('leaves the old icon sooner down a bar than along it, where the plate stretches', () => {
    expect(departure('y', 0, 30)).toBeLessThan(departure('x', 0, 30))
  })

  it('is the end of the flight when the plate never gets there', () => {
    expect(frameBefore(flightOf('x', 0, 30), () => false)).toBe(SLIDE.trail)
  })
})
