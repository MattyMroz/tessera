import { describe, expect, test } from 'vitest'
import { findTabStop, moveByKey, NOTHING_TYPED, type Named, type Shape, type Stroke, type Walk } from './collection'

const PAUSE = 500
const DAYS = nameAll(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'])
const SOME_DAYS = DAYS.map((day) => ({ ...day, disabled: day.name === 'Tue' || day.name === 'Fri' }))
const NO_DAYS = DAYS.map((day) => ({ ...day, disabled: true }))
const MONTHS = nameAll(['March', 'May', 'June', 'Mars', 'July'])
const GRID: Shape = { columns: 3 }

function nameAll(names: readonly string[]): readonly Named[] {
  return names.map((name) => ({ name, disabled: false }))
}

function press(key: string, held: Partial<Stroke> = {}): Stroke {
  return { key, ctrlKey: false, altKey: false, metaKey: false, isComposing: false, ...held }
}

function walk(key: string, at: number, changes: Partial<Walk> = {}): Walk {
  const rest = { things: DAYS, shape: { axis: 'both' }, mirrored: false, wraps: true, typed: NOTHING_TYPED, now: 0, typingPause: PAUSE } as const
  return { ...rest, at, stroke: press(key), ...changes }
}

function goTo(key: string, at: number, changes: Partial<Walk> = {}): number | undefined {
  return moveByKey(walk(key, at, changes)).to
}

function type(things: readonly Named[], from: number, keys: readonly (readonly [key: string, now: number])[]): (number | undefined)[] {
  let [at, typed] = [from, NOTHING_TYPED]
  return keys.map(([key, now]) => {
    const move = moveByKey(walk(key, at, { things, typed, now }))
    at = move.to ?? at
    typed = move.typed
    return move.to
  })
}

describe('moveByKey in a list and in a track', () => {
  test.each([
    ['ArrowRight', 1, 2],
    ['ArrowDown', 1, 2],
    ['ArrowLeft', 1, 0],
    ['ArrowUp', 1, 0],
    ['ArrowRight', 4, 0],
    ['ArrowLeft', 0, 4],
    ['Home', 3, 0],
    ['End', 1, 4],
  ])('%s goes from thing %i to thing %i and wraps at the ends', (key, from, to) => {
    expect(goTo(key, from)).toBe(to)
  })

  test('a list that does not wrap stops at its ends', () => {
    expect([goTo('ArrowDown', 4, { wraps: false }), goTo('ArrowUp', 0, { wraps: false })]).toEqual([undefined, undefined])
  })

  test('a track takes only the arrows along it and a list only the ones down', () => {
    const [track, list] = [{ shape: { axis: 'row' } }, { shape: { axis: 'column' } }] as const
    expect([goTo('ArrowRight', 1, track), goTo('ArrowDown', 1, track)]).toEqual([2, undefined])
    expect([goTo('ArrowRight', 1, list), goTo('ArrowDown', 1, list)]).toEqual([undefined, 2])
  })

  test('from right to left the sideways arrows swap and the others stay', () => {
    const moves = ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp'].map((key) => goTo(key, 1, { mirrored: true }))
    expect(moves).toEqual([2, 0, 2, 0])
  })
})

describe('moveByKey past the things it cannot choose', () => {
  test('disabled things are skipped by every key', () => {
    const things = SOME_DAYS
    expect([goTo('ArrowRight', 0, { things }), goTo('ArrowLeft', 0, { things }), goTo('End', 0, { things })]).toEqual([2, 3, 3])
    expect([goTo('t', 0, { things }), goTo('f', 0, { things })]).toEqual([3, undefined])
  })

  test('without a current thing the arrows enter at the ends', () => {
    expect([goTo('ArrowRight', -1), goTo('ArrowLeft', -1), goTo('t', -1)]).toEqual([0, 4, 1])
  })

  test('an empty list and a list of disabled things have nowhere to go', () => {
    expect([goTo('Home', 0, { things: [] }), goTo('a', 0, { things: [] }), goTo('ArrowRight', 0, { things: NO_DAYS })]).toEqual([
      undefined,
      undefined,
      undefined,
    ])
  })

  test.each(['Tab', 'Enter', ' ', 'Escape'])('%j is left to somebody else', (key) => {
    expect(moveByKey(walk(key, 1))).toEqual({ to: undefined, typed: NOTHING_TYPED })
  })

  test('a held Ctrl, Alt or Meta makes the key a shortcut of somebody else', () => {
    for (const held of [{ ctrlKey: true }, { altKey: true }, { metaKey: true }]) {
      expect([goTo('ArrowDown', 1, { stroke: press('ArrowDown', held) }), goTo('w', 1, { stroke: press('w', held) })]).toEqual([undefined, undefined])
    }
  })
})

describe('moveByKey in a grid of three columns', () => {
  const things = nameAll(['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'c1', 'c2'])
  const grid = { things, shape: GRID, wraps: false }

  test.each([
    ['ArrowRight', 2, 3],
    ['ArrowLeft', 3, 2],
    ['ArrowDown', 1, 4],
    ['ArrowUp', 4, 1],
    ['ArrowDown', 5, undefined],
    ['Home', 4, 3],
    ['End', 4, 5],
    ['End', 6, 7],
  ])('%s goes from cell %i to cell %s', (key, from, to) => {
    expect(goTo(key, from, grid)).toBe(to)
  })

  test('with Ctrl, Home and End go to the first and the last cell of all', () => {
    const held = { ctrlKey: true }
    expect([goTo('Home', 4, { ...grid, stroke: press('Home', held) }), goTo('End', 4, { ...grid, stroke: press('End', held) })]).toEqual([0, 7])
  })

  test('a grid that wraps goes round its column and skips disabled cells there', () => {
    const wrapped = { ...grid, wraps: true }
    expect([goTo('ArrowDown', 7, wrapped), goTo('ArrowDown', 5, wrapped)]).toEqual([1, 2])
    const holed = things.map((cell, index) => ({ ...cell, disabled: index === 4 }))
    expect(goTo('ArrowDown', 1, { ...wrapped, things: holed })).toBe(7)
  })
})

describe('moveByKey by letters', () => {
  test('a letter goes to the next name that starts with it, in any case', () => {
    expect([goTo('w', 0), goTo('F', 0), goTo('x', 0)]).toEqual([2, 4, undefined])
  })

  test('the same letter again goes round the names that start with it', () => {
    expect(type(MONTHS, 0, [['m', 0], ['m', 100], ['m', 200]])).toEqual([1, 3, 0])
  })

  test('more letters narrow the name and keep the thing that still fits', () => {
    expect(type(MONTHS, 2, [['m', 0], ['a', 100], ['r', 200], ['s', 300]])).toEqual([3, undefined, undefined, undefined])
  })

  test('a pause starts a new name', () => {
    expect(type(DAYS, 0, [['t', 0], ['h', PAUSE]])).toEqual([1, 3])
    expect(type(DAYS, 0, [['t', 0], ['h', PAUSE + 1]])).toEqual([1, undefined])
  })

  test('a space counts only inside a name', () => {
    const things = nameAll(['Align left', 'Align right', 'Justify'])
    const keys = [...'align r'].map((key, index) => [key, index * 100] as const)
    expect(type(things, 2, keys).at(-1)).toBe(1)
  })

  test('letters typed through a composition are not a name', () => {
    expect(goTo('w', 0, { stroke: press('w', { isComposing: true }) })).toBeUndefined()
  })

  test('an arrow forgets the typed letters', () => {
    const { typed } = moveByKey(walk('t', 0))
    expect(typed.text).toBe('t')
    expect(moveByKey(walk('ArrowRight', 1, { typed, now: 1 })).typed).toEqual(NOTHING_TYPED)
  })
})

describe('findTabStop', () => {
  test.each([
    ['the chosen thing', DAYS, 2, 2],
    ['the first thing while nothing is chosen', DAYS, -1, 0],
    ['the first enabled thing while the chosen one is disabled', SOME_DAYS, 1, 0],
    ['nothing while every thing is disabled', NO_DAYS, 2, undefined],
  ])('Tab stops on %s', (_, things, chosen, stop) => {
    expect(findTabStop(things, chosen)).toBe(stop)
  })
})
