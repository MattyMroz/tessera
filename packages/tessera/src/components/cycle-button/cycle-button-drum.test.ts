import { describe, expect, it } from 'vitest'
import { facesOf, placeOf, turnedTo, type Drum, type Way } from './cycle-button-drum'

const places = (count: number, turn: number, way: Way = 1): string =>
  Array.from({ length: count }, (_, face) => placeOf(face, { turn, way }, count))
    .map((place) => ({ before: '-', here: '0', after: '+' })[place])
    .join('')

describe('faces of the drum', () => {
  it('doubles two modes, so the one that leaves is never the one that comes', () => {
    expect(facesOf(['on', 'off'])).toEqual(['on', 'off', 'on', 'off'])
    expect(facesOf(['a', 'b', 'c'])).toEqual(['a', 'b', 'c'])
  })
})

describe('places of the faces', () => {
  it('sends the old face up and brings the new one from below on the way forward', () => {
    expect(places(3, 0)).toBe('0+-')
    expect(places(3, 1)).toBe('-0+')
    expect(places(4, 0)).toBe('0+--')
    expect(places(4, 1)).toBe('-0+-')
  })

  it('sends the old face down and brings the new one from above on the way back', () => {
    expect(places(3, -1, -1)).toBe('+-0')
    expect(places(4, 0, -1)).toBe('0++-')
    expect(places(4, -1, -1)).toBe('++-0')
  })

  it('keeps turning the same way after a whole round', () => {
    expect(places(3, 3)).toBe(places(3, 0))
    expect(places(4, 9)).toBe(places(4, 1))
  })
})

describe('turn to a mode', () => {
  const from = (turn: number): Drum => ({ turn, way: 1 })

  it('takes the shorter way and keeps the count of the rounds', () => {
    expect(turnedTo(from(0), 1, 4)).toEqual({ turn: 1, way: 1 })
    expect(turnedTo(from(0), 3, 4)).toEqual({ turn: -1, way: -1 })
    expect(turnedTo(from(7), 0, 4)).toEqual({ turn: 8, way: 1 })
  })

  it('goes forward when both ways are equally long', () => {
    expect(turnedTo(from(0), 2, 4)).toEqual({ turn: 2, way: 1 })
    expect(turnedTo(from(1), 0, 2)).toEqual({ turn: 2, way: 1 })
  })
})
