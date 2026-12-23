import { expect, test } from 'vitest'
import { analyzeMotion, measureHandFrames, type TraceEvent } from './motion-frames'

const PAGE_THREAD = '1 1'
const FRAME = 16

function event(name: string, at: number, lasts = 0, thread = PAGE_THREAD): TraceEvent {
  return { name, phase: 'X', at: at * 1000, lasts: lasts * 1000, thread, id: '', data: {} }
}

function slideWithPaintIn(...painted: readonly number[]): readonly TraceEvent[] {
  const slide = [
    { ...event('Animation', 2), phase: 'b', id: 'slide', data: { displayName: 'translate' } },
    { ...event('Animation', 18), phase: 'n', id: 'slide' },
    { ...event('Animation', 242), phase: 'e', id: 'slide' },
  ]
  const frames = Array.from({ length: 18 }, (_, frame) => event('BeginMainThreadFrame', frame * FRAME))
  return [...frames, ...slide, ...painted.map((frame) => event('Paint', frame * FRAME + 1, 2))].toSorted((one, other) => one.at - other.at)
}

test('a motion that paints in three frames in a row works on the main thread', () => {
  expect(analyzeMotion(slideWithPaintIn(6, 7, 8))).toEqual({ motions: 1, worst: 2, causes: ['Paint'] })
})

test('a paint that something else asks for in the middle of a motion is not work of the motion', () => {
  expect(analyzeMotion(slideWithPaintIn(5, 8, 9))).toEqual({ motions: 1, worst: 0, causes: [] })
})

test('a frame of a drag takes all tasks of the page between two frames and none of another thread', () => {
  const events = [
    event('BeginMainThreadFrame', 0),
    event('RunTask', 1, 9),
    event('BeginMainThreadFrame', 16),
    event('RunTask', 17, 3),
    event('RunTask', 24, 4),
    event('RunTask', 25, 50, '1 2'),
    event('BeginMainThreadFrame', 32),
    event('RunTask', 33, 2),
    event('BeginMainThreadFrame', 48),
  ]
  expect(measureHandFrames(events)).toEqual([7, 2])
})
