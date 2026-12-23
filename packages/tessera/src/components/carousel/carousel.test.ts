import { expect, test } from 'vitest'
import { chooseLanding, clampPlaces, findNearest, findThing, numberStops } from './carousel-places'

const PLACES = [0, 200, 400, 600]
const WIDE = [0, 0, 316, 644, 960, 960]

test('the place of a thing never lies outside what can be scrolled', () => {
  expect(clampPlaces([-340, -12, 316, 972], 960)).toEqual([0, 0, 316, 960])
  expect(clampPlaces([-40, 160], -10)).toEqual([0, 0])
})

test('things that share a place share a stop', () => {
  expect(numberStops(WIDE)).toEqual([0, 0, 1, 2, 3, 3])
  expect(numberStops([0, 0.4, 0.9])).toEqual([0, 0, 0])
  expect(numberStops(PLACES)).toEqual([0, 1, 2, 3])
})

test('the first stop stands for the first thing and the last stop for the last one', () => {
  const stops = numberStops(WIDE)
  expect([0, 1, 2, 3].map((stop) => findThing(stops, stop))).toEqual([0, 2, 3, 5])
  expect(findThing([0, 0, 0], 0)).toBe(0)
})

test.each([
  [0, 0],
  [90, 0],
  [110, 1],
  [390, 2],
  [900, 3],
])('at %s the nearest thing is %s', (at, index) => {
  expect(findNearest(PLACES, at)).toBe(index)
})

test.each([
  ['stays at the nearest one without a push', 1, 210, 0, 1],
  ['goes to the nearest one without a push', 1, 320, 0, 2],
  ['goes on by one after a short push forward', 1, 230, 60, 2],
  ['goes on by one after a short push back', 1, 170, -60, 0],
  ['stays when the hand turned back', 1, 170, 60, 1],
  ['stays at the end', 3, 640, 120, 3],
  ['flies over a few after a strong push', 1, 250, 360, 3],
])('a thing let go %s', (_name, from, at, reach, landing) => {
  expect(chooseLanding(PLACES, { from, at, reach })).toBe(landing)
})

test('a short push from things that share a place goes to the next place', () => {
  expect(chooseLanding(WIDE, { from: 0, at: 30, reach: 60 })).toBe(2)
  expect(chooseLanding(WIDE, { from: 5, at: 930, reach: -60 })).toBe(3)
})
