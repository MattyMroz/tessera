import { describe, expect, it } from 'vitest'
import { springTo } from '../../sliding/edges'
import { frameBeforeCrossing } from './toolbar-ink'

const LEAD = 200
const TRAIL = 420
const FRAME = 1000 / 60

describe('the frame before an edge of the plate crosses the middle of an icon', () => {
  it.each([
    [30, 16, LEAD],
    [90, 76, LEAD],
    [30, 14, TRAIL],
    [90, 14, TRAIL],
  ])('is the last one before a way of %i passes %i', (way, mark, settle) => {
    const edge = springTo({ at: 0, velocity: 0 }, way, settle, 1)
    const time = frameBeforeCrossing(way, mark, settle, 1)
    expect(edge(time).at).toBeLessThan(mark)
    expect(edge(time + FRAME + 1).at).toBeGreaterThanOrEqual(mark)
  })

  it('comes later for a tool further away, and sooner for the tool the plate leaves', () => {
    expect(frameBeforeCrossing(90, 76, LEAD, 1)).toBeGreaterThan(frameBeforeCrossing(30, 16, LEAD, 1))
    expect(frameBeforeCrossing(90, 14, TRAIL, 1)).toBeLessThan(frameBeforeCrossing(30, 14, TRAIL, 1))
  })

  it('is now when nothing travels', () => {
    expect(frameBeforeCrossing(0, 0, LEAD, 1)).toBe(0)
    expect(frameBeforeCrossing(30, 16, 0, 1)).toBe(0)
  })

  it('is the end of the flight when the edge never gets past the mark', () => {
    expect(frameBeforeCrossing(30, 31, LEAD, 1)).toBe(LEAD)
  })
})
