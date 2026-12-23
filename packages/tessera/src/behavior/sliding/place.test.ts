import { describe, expect, test } from 'vitest'
import { hasMoved, isDrawn, placeInHost, type Room } from './place'

const HOST = { left: 100, top: 50, width: 300, height: 32 }
const ROOM: Room = { offsetWidth: 300, offsetHeight: 32, clientLeft: 0, clientTop: 0, scrollLeft: 0, scrollTop: 0 }
const THING = { left: 184.4, top: 54, width: 60.8, height: 24 }

describe('placeInHost', () => {
  test('a thing is placed from the inner corner of its host with fractions of a pixel', () => {
    const { x, y, width, height } = placeInHost(THING, HOST, { ...ROOM, clientLeft: 2, clientTop: 1 })
    expect(x).toBeCloseTo(82.4, 6)
    expect({ y, width, height }).toEqual({ y: 3, width: 60.8, height: 24 })
  })

  test('a thing in a scrolled host keeps its place in the content', () => {
    expect(placeInHost(THING, HOST, { ...ROOM, scrollLeft: 40, scrollTop: 200 })).toMatchObject({ y: 204, width: 60.8 })
  })

  test('a host drawn smaller, like an opening window, gives back the size of its layout', () => {
    const scaled = placeInHost({ left: 100 + 84 / 2, top: 52, width: 30, height: 12 }, { ...HOST, width: 150, height: 16 }, ROOM)
    expect(scaled).toEqual({ x: 84, y: 4, width: 60, height: 24 })
  })

  test('a host with a fraction of a pixel in its width is not taken for a scaled one', () => {
    expect(placeInHost(THING, { ...HOST, width: 300.4 }, ROOM).width).toBe(60.8)
  })
})

describe('isDrawn and hasMoved', () => {
  test('a thing without a size is not drawn', () => {
    expect(isDrawn({ x: 4, y: 4, width: 0, height: 0 })).toBe(false)
    expect(isDrawn({ x: 4, y: 4, width: 60, height: 24 })).toBe(true)
  })

  test('a place counts as moved from half a pixel on any side', () => {
    const place = { x: 4, y: 4, width: 60, height: 24 }
    expect(hasMoved(place, { ...place, x: 4.4, width: 60.4 })).toBe(false)
    expect(hasMoved(place, { ...place, y: 38 })).toBe(true)
    expect(hasMoved(place, { ...place, width: 60.5 })).toBe(true)
  })
})
