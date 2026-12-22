import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createActionRun, DONE_SHOWN, FAILED_SHOWN, placeOf, type ActionState } from './action-button-run'

type Work = { readonly promise: Promise<void>; readonly resolve: () => void; readonly reject: (error: unknown) => void }

function work(): Work {
  let resolve: Work['resolve'] = () => undefined
  let reject: Work['reject'] = () => undefined
  const promise = new Promise<void>((succeed, fail) => {
    resolve = succeed
    reject = fail
  })
  return { promise, resolve, reject }
}

function recorder() {
  const states: ActionState[] = []
  return { states, run: createActionRun((state) => states.push(state)) }
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

it.each([
  ['idle', 'working', 'past'],
  ['working', 'working', 'now'],
  ['done', 'working', 'next'],
  ['failed', 'idle', 'next'],
] as const)('puts the %s face, while %s is shown, in the %s place', (face, shown, place) => {
  expect(placeOf(face, shown)).toBe(place)
})

it('leads the states of a promise from work to done and back to rest', async () => {
  const { states, run } = recorder()
  const { promise, resolve } = work()
  run.start(() => promise, vi.fn())
  expect(states).toEqual(['working'])
  resolve()
  await promise
  expect(states).toEqual(['working', 'done'])
  await vi.advanceTimersByTimeAsync(DONE_SHOWN)
  expect(states).toEqual(['working', 'done', 'idle'])
})

it('goes straight to done after an action without a promise', () => {
  const { states, run } = recorder()
  run.start(() => undefined, vi.fn())
  expect(states).toEqual(['done'])
})

it('shows a rejected promise as a failure, hands over the error and rests after a longer time', async () => {
  const { states, run } = recorder()
  const fail = vi.fn()
  const { promise, reject } = work()
  run.start(() => promise, fail)
  reject('offline')
  await promise.catch(() => undefined)
  expect(states).toEqual(['working', 'failed'])
  expect(fail).toHaveBeenCalledExactlyOnceWith('offline')
  await vi.advanceTimersByTimeAsync(DONE_SHOWN)
  expect(states).toEqual(['working', 'failed'])
  await vi.advanceTimersByTimeAsync(FAILED_SHOWN - DONE_SHOWN)
  expect(states).toEqual(['working', 'failed', 'idle'])
})

it('shows a thrown error as a failure', () => {
  const { states, run } = recorder()
  const fail = vi.fn()
  run.start(() => {
    throw new Error('no clipboard')
  }, fail)
  expect(states).toEqual(['failed'])
  expect(fail).toHaveBeenCalledOnce()
})

it('ignores a second start while the first one works', () => {
  const { states, run } = recorder()
  const second = vi.fn()
  run.start(() => work().promise, vi.fn())
  run.start(second, vi.fn())
  expect(second).not.toHaveBeenCalled()
  expect(states).toEqual(['working'])
})

it('starts again while the last result is still shown and does not rest too early', async () => {
  const { states, run } = recorder()
  run.start(() => undefined, vi.fn())
  await vi.advanceTimersByTimeAsync(DONE_SHOWN - 1)
  run.start(() => work().promise, vi.fn())
  await vi.advanceTimersByTimeAsync(DONE_SHOWN)
  expect(states).toEqual(['done', 'working'])
})

it('stops the work with its signal, rests at once and ignores the late result', async () => {
  const { states, run } = recorder()
  const fail = vi.fn()
  const { promise, reject } = work()
  let signal: AbortSignal | undefined
  run.start((given) => {
    signal = given
    return promise
  }, fail)
  run.stop()
  expect(signal?.aborted).toBe(true)
  reject(new DOMException('stopped', 'AbortError'))
  await promise.catch(() => undefined)
  expect(states).toEqual(['working', 'idle'])
  expect(fail).not.toHaveBeenCalled()
})

it('shows nothing after the button has left the page and still hands over a failure', async () => {
  const { states, run } = recorder()
  const fail = vi.fn()
  const { promise, reject } = work()
  run.start(() => promise, fail)
  run.leave()
  reject('offline')
  await promise.catch(() => undefined)
  await vi.advanceTimersByTimeAsync(FAILED_SHOWN)
  expect(states).toEqual(['working'])
  expect(fail).toHaveBeenCalledOnce()
})
