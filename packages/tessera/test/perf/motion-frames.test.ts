import { expect, test } from 'vitest'
import { measureHandFrames, type TraceEvent } from './motion-frames'

const PAGE_THREAD = '1 1'

function event(name: string, at: number, lasts = 0, thread = PAGE_THREAD): TraceEvent {
  return { name, phase: 'X', at: at * 1000, lasts: lasts * 1000, thread, id: '', data: {} }
}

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
