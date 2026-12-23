import { describe, expect, test } from 'vitest'
import { close, dragTo, findClosed, findTurn, shareOf, takeTurn, type Place, type Room, type Turn } from './splitter-share'

const ROOM: Room = { whole: 1000, least: 160, most: 840, closes: 'start' }
const FROM_THE_END: Room = { ...ROOM, closes: 'end' }
const MAGNET = { hold: 4, reach: 12 }
const SLACK = 3
const STEP = 8

const openAt = (at: number): Place => ({ at, closed: undefined })
const drag = (at: number, last = openAt(300), room = ROOM): Place => dragTo(at, last, room, MAGNET, SLACK)
const turn = (way: Turn, place = openAt(300), room = ROOM, lastOpen?: number): Place => takeTurn(way, place, room, STEP, lastOpen)

describe('a dragged edge', () => {
  test('follows the hand one to one away from the stops', () => {
    expect([301, 420, 700].map((at) => drag(at).at)).toEqual([301, 420, 700])
  })

  test('stays within the least sizes of both panes', () => {
    expect(drag(120).at).toBe(160)
    expect(drag(990).at).toBe(840)
  })

  test('holds at a quarter, a half and three quarters', () => {
    expect([246, 254, 497, 503, 746, 754].map((at) => shareOf(drag(at), ROOM))).toEqual([0.25, 0.25, 0.5, 0.5, 0.75, 0.75])
  })

  test('leaves a stop without a jump and is free again at the end of its reach', () => {
    const places = Array.from({ length: 90 }, (_, step) => drag(500 + step / 10).at)
    const steps = places.slice(1).map((place, index) => place - (places[index] ?? 0))
    expect(Math.min(...steps)).toBeGreaterThanOrEqual(0)
    expect(Math.max(...steps)).toBeLessThan(1)
    expect(drag(512).at).toBe(512)
  })

  test('passes the stops without a magnet', () => {
    expect(dragTo(502, openAt(502), ROOM, undefined, SLACK).at).toBe(502)
  })

  test('skips a stop that a pane is too big for', () => {
    expect(drag(251, openAt(300), { ...ROOM, least: 252 }).at).toBe(252)
  })

  test('leaves room between two stops when the panes are small', () => {
    const small = { ...ROOM, whole: 80, least: 0, most: 80 }
    expect(shareOf(drag(30, openAt(30), small), small)).toBeCloseTo(0.375, 3)
  })
})

describe('a pane that closes', () => {
  test('closes under a half of its least size and opens again past it', () => {
    expect(drag(80)).toEqual(openAt(160))
    const closed = drag(79)
    expect(closed).toEqual({ at: 0, closed: 'start' })
    expect(drag(81, closed)).toEqual(closed)
    expect(drag(83, closed)).toEqual(openAt(160))
  })

  test('closes at the end as well', () => {
    expect(drag(900, openAt(800), FROM_THE_END)).toEqual(openAt(840))
    expect(drag(930, openAt(840), FROM_THE_END)).toEqual({ at: 1000, closed: 'end' })
    expect(drag(10, openAt(300), FROM_THE_END)).toEqual(openAt(160))
  })

  test('never closes without the permission', () => {
    expect(drag(-500, openAt(300), { ...ROOM, closes: undefined })).toEqual(openAt(160))
  })

  test('has the share 0 at the start and 1 at the end', () => {
    expect(shareOf(close('start', ROOM), ROOM)).toBe(0)
    expect(shareOf(close('end', ROOM), ROOM)).toBe(1)
    expect([findClosed(0, 'start'), findClosed(1, 'start'), findClosed(1, 'end'), findClosed(0, undefined)]).toEqual(['start', undefined, 'end', undefined])
  })
})

describe('the keys', () => {
  test('follow the axis and turn round from right to left', () => {
    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Enter', 'a']
    const read = (axis: 'row' | 'column', isMirrored: boolean) => keys.map((key) => findTurn(key, { axis, isMirrored }))
    const ends = ['least', 'most', 'fold', undefined]
    expect(read('row', false)).toEqual(['back', 'forward', undefined, undefined, ...ends])
    expect(read('row', true)).toEqual(['forward', 'back', undefined, undefined, ...ends])
    expect(read('column', true)).toEqual([undefined, undefined, 'back', 'forward', ...ends])
  })

  test('move the edge by a step and to both ends', () => {
    expect([turn('forward').at, turn('back').at, turn('least').at, turn('most').at]).toEqual([308, 292, 160, 840])
    expect([turn('back', openAt(164)).at, turn('forward', openAt(836)).at]).toEqual([160, 840])
  })

  test('close a pane and open it where it was', () => {
    const closed = turn('fold')
    expect(closed).toEqual({ at: 0, closed: 'start' })
    expect(turn('fold', closed, ROOM, 0.4)).toEqual(openAt(400))
    expect(turn('fold', turn('fold', openAt(300), FROM_THE_END), FROM_THE_END, 0.4)).toEqual(openAt(400))
  })

  test('open a pane that was never open at its least size', () => {
    expect(turn('fold', close('start', ROOM))).toEqual(openAt(160))
    expect(turn('fold', close('end', FROM_THE_END), FROM_THE_END)).toEqual(openAt(840))
  })

  test('leave an edge that closes nothing where it is', () => {
    expect(turn('fold', openAt(300), { ...ROOM, closes: undefined })).toEqual(openAt(300))
  })

  test('open a closed pane only towards the room', () => {
    const [start, end] = [close('start', ROOM), close('end', FROM_THE_END)]
    expect([turn('back', start), turn('forward', start)]).toEqual([start, openAt(160)])
    expect([turn('forward', end, FROM_THE_END), turn('back', end, FROM_THE_END)]).toEqual([end, openAt(840)])
  })
})

test('an empty room has no share', () => {
  expect(shareOf(openAt(0), { whole: 0, least: 0, most: 0, closes: undefined })).toBe(0)
})
