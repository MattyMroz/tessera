import { describe, expect, it } from 'vitest'
import { heightAfterKey, linesIn, pulledHeight, readPull, startPull, type HeightLimits, type Reading } from './textarea-height'

const LINE = 18
const OPEN: HeightLimits = { line: LINE, least: 3 * LINE, most: Number.POSITIVE_INFINITY }
const EIGHT_LINES: HeightLimits = { ...OPEN, most: 8 * LINE }
const START: Reading = { height: 90, edge: 400 }

type Layout = (height: number) => number

const fromTop: Layout = (height) => START.edge + height - START.height
const fromMiddle: Layout = (height) => START.edge + (height - START.height) / 2
const fromBottom: Layout = () => START.edge

function drag(layout: Layout, pointers: readonly number[], limits: HeightLimits = OPEN, scale = 1): readonly Reading[] {
  let pull = startPull(START, scale)
  let height = START.height
  return pointers.map((pointer) => {
    pull = readPull(pull, { height, edge: layout(height) })
    height = pulledHeight(pull, pointer, limits)
    return { height, edge: layout(height) }
  })
}

describe('pull', () => {
  it('changes the height as much as the pointer moves when the field stands on its top edge', () => {
    expect(drag(fromTop, [401, 410, 460, 430]).map(({ height }) => height)).toEqual([91, 100, 150, 120])
  })

  it('keeps the edge under the pointer in a field that grows from its middle', () => {
    expect(drag(fromMiddle, [404, 410, 460, 430]).slice(1).map(({ edge }) => edge)).toEqual([410, 460, 430])
  })

  it('is back under the pointer two moves after a centred field starts to push the page down', () => {
    const layout: Layout = (height) => (height < 130 ? fromMiddle(height) : 420 + height - 130)
    const pointers = [404, 410, 419, 430, 445, 470, 480]
    const misses = drag(layout, pointers).map(({ edge }, index) => Math.abs(edge - (pointers[index] ?? 0)))
    expect(misses.slice(1, 3)).toEqual([0, 0])
    expect(misses[4]).toBeLessThan(1)
    expect(misses.slice(5).every((miss) => miss < 0.01)).toBe(true)
  })

  it('grows with the pointer and no faster when the bottom edge of the field cannot move', () => {
    expect(drag(fromBottom, [410, 420, 430, 440]).map(({ height }) => height)).toEqual([100, 110, 120, 130])
  })

  it('stops at the limits and leaves them when the pointer is back at the edge', () => {
    expect(drag(fromTop, [900, 700, 454, 440], EIGHT_LINES).map(({ height }) => height)).toEqual([144, 144, 144, 130])
    expect(drag(fromTop, [100, 200, 364, 380]).map(({ height }) => height)).toEqual([54, 54, 54, 70])
  })

  it('follows the pointer on a zoomed page', () => {
    const zoomed: Layout = (height) => START.edge + (height - START.height) * 2
    expect(drag(zoomed, [420, 460], OPEN, 2).map(({ height }) => height)).toEqual([100, 120])
  })

  it('keeps three lines when the most lines are fewer', () => {
    expect(drag(fromTop, [900], { ...OPEN, most: 2 * LINE }).map(({ height }) => height)).toEqual([54])
  })
})

describe('keys', () => {
  it('adds or removes one line', () => {
    expect(heightAfterKey('ArrowDown', 90, OPEN)).toBe(108)
    expect(heightAfterKey('ArrowUp', 90, OPEN)).toBe(72)
  })

  it('goes from a height between two lines to the nearest whole line in the direction of the key', () => {
    expect(heightAfterKey('ArrowDown', 97, OPEN)).toBe(108)
    expect(heightAfterKey('ArrowUp', 97, OPEN)).toBe(90)
    expect(heightAfterKey('ArrowDown', 89.99, OPEN)).toBe(108)
  })

  it('stops at the least and the most lines', () => {
    expect(heightAfterKey('ArrowUp', 54, OPEN)).toBe(54)
    expect(heightAfterKey('ArrowDown', 144, EIGHT_LINES)).toBe(144)
  })

  it('jumps to the least lines and, when there is a limit, to the most', () => {
    expect(heightAfterKey('Home', 90, EIGHT_LINES)).toBe(54)
    expect(heightAfterKey('End', 90, EIGHT_LINES)).toBe(144)
    expect(heightAfterKey('End', 90, OPEN)).toBeUndefined()
  })

  it('leaves other keys alone', () => {
    expect(heightAfterKey('a', 90, OPEN)).toBeUndefined()
    expect(heightAfterKey('ArrowLeft', 90, OPEN)).toBeUndefined()
  })
})

describe('lines', () => {
  it('counts the nearest number of lines', () => {
    expect(linesIn(90, LINE)).toBe(5)
    expect(linesIn(97, LINE)).toBe(5)
    expect(linesIn(100, LINE)).toBe(6)
  })
})
