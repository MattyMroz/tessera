import { expect, test } from 'vitest'
import { findRoom } from './edge-room'

const NEAR = 8
const SELF = { from: 8, to: 48, start: 100, end: 300 }
const TAB_BAR = { from: 0, to: 48, start: 0, end: 400 }

test.each([
  ['an empty edge leaves no room', [], 0],
  ['a bar at the edge gives its height', [TAB_BAR], 48],
  ['a thing that floats over the bar counts too, in any order', [{ from: 56, to: 88, start: 90, end: 310 }, TAB_BAR], 88],
  ['a thing beside takes no room', [TAB_BAR, { from: 56, to: 88, start: 300, end: 380 }], 48],
  ['a bar that has just left the edge has no room under it', [{ from: 24, to: 72, start: 0, end: 400 }], 72],
  ['a thing with room under it takes none', [{ from: 56, to: 104, start: 0, end: 400 }], 0],
  ['a bar pushed out of the view takes no room', [{ from: -300, to: -252, start: 0, end: 400 }], 0],
])('%s', (_, others, room) => {
  expect(findRoom(SELF, others, NEAR)).toBe(room)
})
