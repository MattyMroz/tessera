import { expect, it } from 'vitest'
import { rowsOf } from './link-lines'

it('gives a line to every row of a wrapped link, measured from the end of its last row', () => {
  const boxes = [
    { left: 320, top: 100, width: 80 },
    { left: 100, top: 118, width: 300 },
    { left: 100, top: 136, width: 45 },
  ]
  expect(rowsOf(boxes, 145)).toEqual([
    { x: 175, y: -36, width: 80 },
    { x: -45, y: -18, width: 300 },
    { x: -45, y: 0, width: 45 },
  ])
})

it('skips the empty box a browser leaves at the end of a row', () => {
  const boxes = [
    { left: 400, top: 100, width: 0 },
    { left: 100, top: 118, width: 60 },
    { left: 160, top: 136, width: 0 },
  ]
  expect(rowsOf(boxes, 160)).toEqual([{ x: -60, y: 0, width: 60 }])
})
