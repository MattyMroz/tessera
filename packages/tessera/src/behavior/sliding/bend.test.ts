import { describe, expect, test } from 'vitest'
import { bendAt, type Radii } from './bend'

const FULL: Radii = { foot: 16, corner: 20 }
const SQUARE: Radii = { foot: 0, corner: 0 }

describe('bendAt', () => {
  test('a tab far from the edge keeps the whole foot and the whole corner', () => {
    expect(bendAt(120, FULL)).toEqual(FULL)
    expect(bendAt(36, FULL)).toEqual(FULL)
  })

  test('a gap narrower than two feet is halved between the foot and the corner', () => {
    expect(bendAt(20, FULL)).toEqual({ foot: 10, corner: 10 })
    expect(bendAt(13, FULL)).toEqual({ foot: 6.5, corner: 6.5 })
  })

  test('a gap between two feet and the foot with the corner gives the corner the rest', () => {
    expect(bendAt(34, FULL)).toEqual({ foot: 16, corner: 18 })
  })

  test('a tab at the edge, past it or with square corners has a straight side', () => {
    expect(bendAt(0, FULL)).toEqual(SQUARE)
    expect(bendAt(-40, FULL)).toEqual(SQUARE)
    expect(bendAt(50, SQUARE)).toEqual(SQUARE)
  })
})
