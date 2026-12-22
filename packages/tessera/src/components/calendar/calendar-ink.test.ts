import { expect, it } from 'vitest'
import { planFlight, restingOn, type Box } from '../../sliding/edges'
import { MOTION } from '../../../test/fixtures/motion'
import { frameBefore } from '../toolbar/toolbar-ink'
import { coversMiddle } from './calendar-ink'

const DAY = 28
const WALLS = { start: 0, end: 196 }

function day(column: number, row: number): Box {
  return { x: column * DAY, y: row * DAY, width: DAY, height: DAY }
}

function arrival(from: Box, to: Box): number {
  const flight = planFlight({ axis: 'x', from: restingOn(from, 'x'), to, walls: WALLS, slide: MOTION.slide })
  if (!flight) throw new Error('nothing flies')
  return frameBefore(flight, (state) => coversMiddle(state, to, DAY))
}

it('covers the middle of a day only when the pill is on its row too', () => {
  expect(coversMiddle(restingOn(day(3, 2), 'x'), day(3, 2), DAY)).toBe(true)
  expect(coversMiddle(restingOn(day(3, 1), 'x'), day(3, 2), DAY)).toBe(false)
  expect(coversMiddle(restingOn(day(2, 2), 'x'), day(3, 2), DAY)).toBe(false)
})

it('turns the digit later when the pill comes from farther away, sideways and down', () => {
  expect(arrival(day(0, 0), day(6, 0))).toBeGreaterThan(arrival(day(5, 0), day(6, 0)))
  expect(arrival(day(3, 0), day(3, 5))).toBeGreaterThan(arrival(day(3, 4), day(3, 5)))
})
