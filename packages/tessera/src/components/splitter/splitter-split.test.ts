import { describe, expect, it } from 'vitest'
import { dragTo, HALF, type Pair } from './splitter-split'

const FIXED = { min: 100, collapsible: false }
const FOLDING = { min: 100, collapsible: true }
const PAIR: Pair = { room: 600, gap: 8, before: FOLDING, after: FIXED }

describe('a dragged edge', () => {
  it('stands at the half and marks it while the pointer is near', () => {
    expect(dragTo(303, PAIR, null, HALF)).toEqual({ before: 300, after: 300, shut: null, over: 0, held: true })
  })

  it('follows the pointer without shares to stop at', () => {
    expect(dragTo(303, PAIR, null, [])).toEqual({ before: 303, after: 297, shut: null, over: 0, held: false })
  })

  it('leaves out a stop that would make a panel smaller than its minimum', () => {
    const narrow: Pair = { ...PAIR, room: 380 }
    expect(dragTo(96, narrow, null, [1 / 4])).toEqual({ before: 100, after: 280, shut: null, over: -4, held: false })
  })

  it('stops at the minimum and tells how far the pointer is past it', () => {
    expect(dragTo(560, PAIR, null, HALF)).toEqual({ before: 500, after: 100, shut: null, over: 60, held: false })
  })

  it('closes a folding panel below half of its minimum and opens it 3 px further', () => {
    const shut = { before: 0, after: 608, shut: 'before', over: 0, held: false }
    expect(dragTo(49, PAIR, null, HALF)).toEqual(shut)
    expect(dragTo(52, PAIR, 'before', HALF)).toEqual(shut)
    expect(dragTo(53, PAIR, 'before', HALF)).toMatchObject({ before: 100, shut: null })
  })
})
