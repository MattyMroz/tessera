import { describe, expect, test } from 'vitest'
import { apcaOf, layOver, lightnessOf, ratioOf } from './contrast'
import type { Color } from './pillar-values'

const PAIRS = [
  { letters: '888888', ground: 'ffffff', apca: 63.056 },
  { letters: 'ffffff', ground: '888888', apca: 68.541 },
  { letters: '000000', ground: 'aaaaaa', apca: 58.146 },
  { letters: 'aaaaaa', ground: '000000', apca: 56.241 },
  { letters: '112233', ground: 'ddeeff', apca: 91.668 },
  { letters: 'ddeeff', ground: '112233', apca: 93.067 },
] as const

function read(text: string): Color {
  const [red = 0, green = 0, blue = 0] = [0, 2, 4].map((at) => Number.parseInt(text.slice(at, at + 2), 16) / 255)
  return [red, green, blue, 1]
}

describe('contrast', () => {
  test.each(PAIRS)('counts the APCA of #$letters on #$ground as its author does', ({ letters, ground, apca }) => {
    expect(apcaOf(read(letters), read(ground))).toBeCloseTo(apca, 2)
  })

  test('counts the ratio of WCAG in both directions', () => {
    expect(ratioOf(read('000000'), read('ffffff'))).toBeCloseTo(21, 5)
    expect(ratioOf(read('ffffff'), read('767676'))).toBeCloseTo(4.54, 2)
  })

  test('counts the lightness of OKLab', () => {
    expect(['000000', 'ffffff', 'ff0000', '0000ff'].map((color) => Number(lightnessOf(read(color)).toFixed(3)))).toEqual([0, 1, 0.628, 0.452])
  })

  test('lays a color with an alpha over its ground', () => {
    expect(layOver([0, 0, 0, 0.25], [1, 1, 0, 1])).toEqual([0.75, 0.75, 0, 1])
  })
})
