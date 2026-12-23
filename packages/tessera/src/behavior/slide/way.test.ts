import { expect, test } from 'vitest'
import { findGrip, holdShare, moveGrip, placeOfLine, pullBeyond, shareUnder, stepBehind, valueByKey, type Way } from './way'

const TENS = { min: 0, max: 100, step: 10 }
const WAY: Way = { start: 100, travel: 300, reach: 12, lines: [9, 15], isMirrored: false }
const MIRRORED: Way = { ...WAY, start: 424, isMirrored: true }

test('a line stands where its share says, and the share under it is the same one', () => {
  expect(placeOfLine(WAY, 1, 0.5)).toBe(265)
  expect(shareUnder(WAY, 1, 265)).toBe(0.5)
  expect(placeOfLine(MIRRORED, 1, 0.5)).toBe(259)
  expect(shareUnder(MIRRORED, 1, 259)).toBe(0.5)
})

test('the nearer of two grips answers, also when both hold one value', () => {
  expect(findGrip(WAY, [0.2, 0.8], 200)).toBe(0)
  expect(findGrip(WAY, [0.2, 0.8], 300)).toBe(1)
  expect(findGrip(WAY, [0.5, 0.5], 250)).toBe(0)
  expect(findGrip(WAY, [0.5, 0.5], 270)).toBe(1)
})

test('a grip never passes the other one', () => {
  expect(holdShare(0.9, [0.2, 0.6], 0)).toBe(0.6)
  expect(holdShare(0.1, [0.2, 0.6], 1)).toBe(0.2)
  expect(holdShare(1.4, [0.2, 0.6], 1)).toBe(1)
  expect(moveGrip([20, 60], 0, 90)).toEqual([60, 60])
  expect(moveGrip([20, 60], 1, 10)).toEqual([20, 20])
  expect(moveGrip([20], 0, 90)).toEqual([90])
})

test.each([
  [0.34, 0, 30],
  [0.39, 0, 30],
  [0.4, 0, 40],
  [0.61, 100, 70],
  [0.6, 100, 60],
  [0.02, 0, 0],
  [2, 0, 100],
])('a grip at share %d that comes from %d stands on %d, never ahead of the pointer', (share, last, value) => {
  expect(stepBehind(share, last, TENS)).toBe(value)
})

test('the track gives way less and less and then stops', () => {
  expect(pullBeyond(0, 8)).toBe(0)
  expect(pullBeyond(60, 8)).toBe(6)
  expect(pullBeyond(120, 8)).toBe(8)
  expect(pullBeyond(900, 8)).toBe(8)
})

const PLAIN = { shiftKey: false, altKey: false, ctrlKey: false, metaKey: false }

test.each([
  ['ArrowRight', false, false, 60],
  ['ArrowRight', true, false, 40],
  ['ArrowUp', true, false, 60],
  ['ArrowDown', false, true, 0],
  ['PageUp', false, false, 100],
  ['Home', false, false, 0],
  ['End', false, false, 100],
  ['a', false, false, undefined],
] as const)('%s (mirrored %s, fast %s) goes to %s', (key, isMirrored, shiftKey, value) => {
  expect(valueByKey({ ...PLAIN, key, shiftKey }, isMirrored, 50, TENS)).toBe(value)
})

test('End goes to the last whole step, like a hand', () => {
  expect(valueByKey({ ...PLAIN, key: 'End' }, false, 0, { min: 0, max: 10, step: 3 })).toBe(9)
})

test.each(['altKey', 'ctrlKey', 'metaKey'])('a key held together with %s belongs to the browser', (held) => {
  expect(valueByKey({ ...PLAIN, key: 'ArrowRight', [held]: true }, false, 50, TENS)).toBeUndefined()
})
