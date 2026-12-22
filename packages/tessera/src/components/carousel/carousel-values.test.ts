import { expect, it } from 'vitest'
import { landingOf, nearestPlace, pageFrom, placesOf, stopsOf } from './carousel-values'

const PLACES = [0, 200, 400, 600]

it('keeps the place of a slide inside the way that can be scrolled', () => {
  expect(placesOf([0, 200, 400, 600], 450)).toEqual([0, 200, 400, 450])
  expect(placesOf([-40, 160], -10)).toEqual([0, 0])
})

it.each([
  [0, 0],
  [90, 0],
  [110, 1],
  [390, 2],
  [900, 3],
])('finds at %s the slide %s', (at, index) => {
  expect(nearestPlace(PLACES, at)).toBe(index)
})

it('counts one stop for the slides that share the last place', () => {
  expect(stopsOf([0, 200, 400, 450, 450, 450])).toEqual([0, 1, 2, 3])
  expect(stopsOf([0, 0, 0])).toEqual([0])
})

it.each([
  ['a full screen of slides forward, to the slide that was cut', 0, 1, 500, 2],
  ['to the last slide when nothing is cut', 4, 1, 900, 5],
  ['one slide forward when each one fills the frame', 1, 1, 200, 2],
  ['a full screen of slides back', 4, -1, 500, 2],
  ['one slide back when each one fills the frame', 3, -1, 200, 2],
  ['to the first slide and no further', 1, -1, 900, 0],
] as const)('goes %s', (_name, from, way, room, page) => {
  const spans = Array.from({ length: 6 }, (_, index) => ({ start: index * 200, size: 190 }))
  expect(pageFrom(spans, from, way, room)).toBe(page)
})

it.each([
  [1, 210, 0, 1],
  [1, 320, 0, 2],
  [1, 230, 1, 2],
  [1, 170, -1, 0],
  [1, 170, 1, 1],
  [3, 640, 1, 3],
  [1, 250, 3, 3],
])('lands from the slide %s let go at %s with the speed %s on the slide %s', (from, at, velocity, landing) => {
  expect(landingOf(PLACES, from, at, velocity, 120)).toBe(landing)
})
