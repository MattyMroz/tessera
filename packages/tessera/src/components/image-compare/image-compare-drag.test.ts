import { describe, expect, it } from 'vitest'
import { shareAfterKey, shareAt } from './image-compare-drag'

const BOX = { left: 100, width: 400 }

describe('shareAt', () => {
  it('counts the share from the start of the frame and never leaves it', () => {
    expect([shareAt(300, BOX, false), shareAt(50, BOX, false), shareAt(900, BOX, false)]).toEqual([50, 0, 100])
  })

  it('counts from the right in a right-to-left page', () => {
    expect(shareAt(200, BOX, true)).toBe(75)
  })
})

describe('shareAfterKey', () => {
  it('moves by one, by ten and to both ends', () => {
    expect(['ArrowRight', 'ArrowLeft', 'PageUp', 'Home', 'End'].map((key) => shareAfterKey(key, 50, false))).toEqual([51, 49, 60, 0, 100])
  })

  it('turns the side arrows around in a right-to-left page and ignores other keys', () => {
    expect([shareAfterKey('ArrowRight', 50, true), shareAfterKey('a', 50, false)]).toEqual([49, undefined])
  })
})
