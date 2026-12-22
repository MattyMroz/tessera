import { describe, expect, it } from 'vitest'
import { springTo } from '../../sliding/edges'
import { courseBetween, travelFrames } from './bento-travel'

const DURATION = 320

describe('courseBetween', () => {
  it('starts a card where it stood before the grid changed', () => {
    expect(courseBetween({ x: 0, y: 160 }, { x: 300, y: 0 })).toEqual({ x: { at: -300, velocity: 0 }, y: { at: 160, velocity: 0 } })
  })

  it('sends nothing when the place did not change', () => {
    expect(courseBetween({ x: 300, y: 0 }, { x: 300, y: 0 })).toBeUndefined()
  })

  it('takes a card over in its flight without a jump', () => {
    const now = { x: { at: -120, velocity: 2 }, y: { at: 40, velocity: -1 } }
    expect(courseBetween({ x: 300, y: 0 }, { x: 0, y: 160 }, now)).toEqual({ x: { at: 180, velocity: 2 }, y: { at: -120, velocity: -1 } })
  })
})

describe('travelFrames', () => {
  const frames = travelFrames(springTo({ at: -300, velocity: 0 }, 0, DURATION, 1), springTo({ at: 160, velocity: 0 }, 0, DURATION, 1), DURATION)

  it('begins at the old place and moves by translate alone', () => {
    expect(frames[0]).toEqual({ offset: 0, translate: '-300px 160px' })
    expect(new Set(frames.flatMap((frame) => Object.keys(frame)))).toEqual(new Set(['offset', 'translate']))
  })

  it('ends within a pixel of the new place', () => {
    const [x = Number.NaN, y = Number.NaN] = String(frames.at(-1)?.translate).split(' ').map(Number.parseFloat)
    expect(Math.abs(x)).toBeLessThan(2)
    expect(Math.abs(y)).toBeLessThan(2)
  })
})
