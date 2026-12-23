import { describe, expect, test } from 'vitest'
import { springTo, standAt } from './spring'

const TIMES = Array.from({ length: 101 }, (_, index) => index * 2)

describe('springTo', () => {
  test('a spring caught in flight starts from its place and its speed', () => {
    const spring = springTo({ at: 40, velocity: -0.7 }, 100, 200)
    expect(spring(0).at).toBeCloseTo(40, 6)
    expect(spring(0).velocity).toBeCloseTo(-0.7, 6)
  })

  test('the velocity is the slope of the place', () => {
    const spring = springTo({ at: 0, velocity: 0.4 }, 100, 200)
    for (const time of [20, 60, 120, 190]) {
      expect(spring(time).velocity).toBeCloseTo((spring(time + 0.01).at - spring(time - 0.01).at) / 0.02, 3)
    }
  })

  test('a spring from rest gets closer at every moment and never passes the target', () => {
    const spring = springTo(standAt(0), 300, 200)
    const places = TIMES.map((time) => spring(time).at)
    expect(places.toSorted((first, second) => first - second)).toEqual(places)
    expect(Math.max(...places)).toBeLessThanOrEqual(300)
  })

  test('a spring lands exactly on the target without a last leap', () => {
    const spring = springTo(standAt(0), 1000, 240)
    expect(1000 - spring(239.99).at).toBeLessThan(0.01)
    expect(spring(240)).toEqual(standAt(1000))
    expect(spring(900)).toEqual(standAt(1000))
  })

  test('a spring without time stands on the target at once', () => {
    expect(springTo({ at: 0, velocity: 3 }, 100, 0)(0)).toEqual(standAt(100))
  })
})
