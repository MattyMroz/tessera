import { describe, expect, test, vi } from 'vitest'
import { createPageList, sharePageWatch } from './page-watch'

function setUp() {
  const stop = vi.fn()
  const start = vi.fn(() => stop)
  return { start, stop, watch: sharePageWatch(start) }
}

describe('createPageList', () => {
  test('a page keeps its items in the order of their coming, apart from other pages', () => {
    const { list, add } = createPageList<string, object>()
    const [page, other] = [{}, {}]
    const removeFirst = add(page, 'first')
    add(page, 'second')
    add(other, 'elsewhere')
    expect(list(page)).toEqual(['first', 'second'])
    removeFirst()
    expect(list(page)).toEqual(['second'])
    expect(list(other)).toEqual(['elsewhere'])
    expect(list({})).toEqual([])
  })
})

describe('sharePageWatch', () => {
  test('many users of one page share one watch that stops with the last of them', () => {
    const { start, stop, watch } = setUp()
    const page = {}
    const leaveFirst = watch(page)
    const leaveSecond = watch(page)
    expect(start).toHaveBeenCalledOnce()
    leaveFirst()
    expect(stop).not.toHaveBeenCalled()
    leaveSecond()
    expect(stop).toHaveBeenCalledOnce()
  })

  test('a user that leaves twice counts once', () => {
    const { stop, watch } = setUp()
    const page = {}
    const leave = watch(page)
    watch(page)
    leave()
    leave()
    expect(stop).not.toHaveBeenCalled()
  })

  test('every page has its own watch and a page left by all starts again', () => {
    const { start, watch } = setUp()
    const page = {}
    watch(page)()
    watch(page)
    watch({})
    expect(start).toHaveBeenCalledTimes(3)
  })
})
