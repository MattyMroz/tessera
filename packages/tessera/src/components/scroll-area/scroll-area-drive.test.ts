import { describe, expect, it } from 'vitest'
import { shareOf, thumbLength } from './scroll-area-drive'

describe('length of the thumb', () => {
  it('is the share of the content that is in sight', () => {
    expect(thumbLength(200, 800, 192, 28)).toBe(48)
    expect(thumbLength(200, 250, 200, 28)).toBe(160)
  })

  it('stays long enough to grab and never longer than its lane', () => {
    expect(thumbLength(200, 20000, 192, 28)).toBe(28)
    expect(thumbLength(200, 20000, 20, 28)).toBe(20)
  })

  it('is nothing when the content fits, also with half a pixel of rounding', () => {
    expect(thumbLength(200, 200, 192, 28)).toBe(0)
    expect(thumbLength(200, 200.5, 192, 28)).toBe(0)
    expect(thumbLength(0, 0, 0, 28)).toBe(0)
  })
})

describe('share of a run', () => {
  it('grows from the start to the end of the run and stops there', () => {
    expect([shareOf(0, 0, 12), shareOf(6, 0, 12), shareOf(12, 0, 12), shareOf(90, 0, 12)]).toEqual([0, 0.5, 1, 1])
    expect([shareOf(0, 88, 100), shareOf(94, 88, 100)]).toEqual([0, 0.5])
  })

  it('is over at once when the run has no length', () => {
    expect(shareOf(0, 0, 0)).toBe(1)
  })
})
