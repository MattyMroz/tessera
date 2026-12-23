import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createTipClock, type TipClock, type Told } from './tip-clock'

const TIMES = { wait: 400, warm: 300, stay: 100 }

let isHeld = false
let seen: (string | undefined)[] = []

function name(label: string): Told {
  return { anchor: {}, label }
}

function start(): TipClock<Told> {
  return createTipClock({ readTimes: () => TIMES, isHeld: () => isHeld, onShow: (tip) => seen.push(tip?.label) })
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] })
  isHeld = false
  seen = []
})

afterEach(() => {
  vi.useRealTimers()
})

test('the first tip waits, and a pointer that only passes shows nothing', () => {
  const clock = start()
  clock.aim(name('one'))
  vi.advanceTimersByTime(399)
  clock.aim(undefined)
  vi.advanceTimersByTime(1000)
  expect(seen).toEqual([])
  clock.aim(name('two'))
  vi.advanceTimersByTime(400)
  expect(seen).toEqual(['two'])
})

test('the next tip comes at once while one stands and a moment after it has gone', () => {
  const clock = start()
  clock.show(name('one'))
  clock.aim(name('two'))
  clock.aim(undefined)
  vi.advanceTimersByTime(100)
  expect(seen).toEqual(['one', 'two', undefined])
  vi.advanceTimersByTime(299)
  clock.aim(name('three'))
  expect(seen.at(-1)).toBe('three')
})

test('after the warm moment the next tip waits again', () => {
  const clock = start()
  clock.show(name('one'))
  clock.show(undefined)
  vi.advanceTimersByTime(300)
  clock.aim(name('two'))
  expect(seen.at(-1)).toBeUndefined()
  vi.advanceTimersByTime(400)
  expect(seen.at(-1)).toBe('two')
})

test('a tip stands for a moment after the pointer has left, so the pointer can come back', () => {
  const clock = start()
  const tip = name('one')
  clock.show(tip)
  clock.aim(undefined)
  vi.advanceTimersByTime(99)
  clock.aim(tip)
  vi.advanceTimersByTime(1000)
  expect(seen).toEqual(['one'])
  expect(clock.shown()).toBe(tip)
})

test('a tip stands as long as the pointer rests on it', () => {
  const clock = start()
  clock.show(name('one'))
  isHeld = true
  clock.aim(undefined)
  vi.advanceTimersByTime(1000)
  expect(seen).toEqual(['one'])
  isHeld = false
  vi.advanceTimersByTime(100)
  expect(seen).toEqual(['one', undefined])
})

test('the same tip is shown once, and new words on the same thing are shown at once', () => {
  const clock = start()
  const tip = name('Mute')
  clock.show(tip)
  clock.show({ ...tip })
  clock.show({ ...tip, label: 'Unmute' })
  expect(seen).toEqual(['Mute', 'Unmute'])
})
