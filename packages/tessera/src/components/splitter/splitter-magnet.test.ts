import { describe, expect, it } from 'vitest'
import { magnet, MAGNET_REACH } from './splitter-magnet'

const STOP = 200
const HOLD = MAGNET_REACH / 3
const PIXELS = Array.from({ length: 101 }, (_, index) => STOP - 50 + index)

describe('a magnet with one stop', () => {
  it('holds the position on the stop while the pointer is within a third of the reach', () => {
    for (const away of [-HOLD, -1, 0, 1, HOLD]) expect(magnet(STOP + away, [STOP])).toEqual({ position: STOP, held: true })
  })

  it('leaves the position alone from the end of its reach on', () => {
    for (const away of [-50, -MAGNET_REACH, MAGNET_REACH, 50]) expect(magnet(STOP + away, [STOP])).toEqual({ position: STOP + away, held: false })
  })

  it('pulls stronger the nearer the pointer is and never goes further from it than the hold', () => {
    const pulls = [11, 10, 9, 8, 7, 6, 5].map((away) => STOP + away - magnet(STOP + away, [STOP]).position)
    for (const [index, pull] of pulls.entries()) expect(pull).toBeGreaterThan(pulls[index - 1] ?? 0)
    expect(Math.max(...pulls)).toBeLessThan(HOLD)
  })

  it('moves only forward when the pointer moves forward, without a jump at the end of its reach', () => {
    const positions = PIXELS.map((pixel) => magnet(pixel, [STOP]).position)
    for (const [index, position] of positions.slice(1).entries()) expect(position).toBeGreaterThanOrEqual(positions[index] ?? 0)
    expect(magnet(STOP + MAGNET_REACH - 0.01, [STOP]).position).toBeCloseTo(STOP + MAGNET_REACH, 1)
  })

  it('pulls from both sides alike', () => {
    for (const away of [5, 7, 9, 11]) expect(magnet(STOP - away, [STOP]).position - STOP).toBeCloseTo(STOP - magnet(STOP + away, [STOP]).position, 10)
  })

  it('takes a reach of its own', () => {
    expect(magnet(STOP + 10, [STOP], 30)).toEqual({ position: STOP, held: true })
    expect(magnet(STOP + 10, [STOP], 9)).toEqual({ position: STOP + 10, held: false })
  })
})

describe('a magnet with more stops', () => {
  it('takes the nearest stop in any order', () => {
    expect(magnet(301, [400, 100, 300, 200]).position).toBe(300)
    expect(magnet(102, [400, 100, 300, 200]).position).toBe(100)
  })

  it('shortens the reach of two near stops, so that the way from one to the other has no jump', () => {
    const near = [100, 112]
    const positions = Array.from({ length: 25 }, (_, index) => magnet(94 + index, near).position)
    for (const [index, position] of positions.slice(1).entries()) expect(position).toBeGreaterThanOrEqual(positions[index] ?? 0)
    expect(magnet(106, near)).toEqual({ position: 106, held: false })
    expect(magnet(101, near)).toEqual({ position: 100, held: true })
    expect(magnet(111, near)).toEqual({ position: 112, held: true })
  })

  it('counts a stop given twice once', () => {
    expect(magnet(103, [100, 100])).toEqual({ position: 100, held: true })
  })

  it('changes nothing without stops', () => {
    expect(magnet(123.5, [])).toEqual({ position: 123.5, held: false })
  })
})
