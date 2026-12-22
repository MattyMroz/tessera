import { expect, it } from 'vitest'
import { groupCells } from './otp-field-cells'

it('keeps every cell in one group without a division', () => {
  expect(groupCells(4, undefined)).toEqual([[0, 1, 2, 3]])
})

it('divides the cells into the wanted groups in order', () => {
  expect(groupCells(6, [3, 3])).toEqual([
    [0, 1, 2],
    [3, 4, 5],
  ])
  expect(groupCells(8, [4, 2, 2])).toEqual([
    [0, 1, 2, 3],
    [4, 5],
    [6, 7],
  ])
})

it('puts the cells left over into a last group and never makes more cells than the code has', () => {
  expect(groupCells(6, [4])).toEqual([
    [0, 1, 2, 3],
    [4, 5],
  ])
  expect(groupCells(4, [3, 3, 3])).toEqual([[0, 1, 2], [3]])
})
