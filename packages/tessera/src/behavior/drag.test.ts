import { describe, expect, it } from 'vitest'
import { followDrags, type DragEnd } from './drag'

class FakeHandle extends EventTarget {
  readonly ownerDocument = new EventTarget()
  captured: number | undefined

  setPointerCapture(pointer: number): void {
    this.captured = pointer
  }

  hasPointerCapture(pointer: number): boolean {
    return this.captured === pointer
  }

  releasePointerCapture(): void {
    this.captured = undefined
  }
}

type Fields = { pointerId?: number; button?: number; buttons?: number; clientX?: number }

function event(type: string, { pointerId = 1, button = 0, buttons = 1, clientX = 0 }: Fields = {}): Event {
  const made = new Event(type, { cancelable: true })
  for (const [name, value] of Object.entries({ pointerId, button, buttons, clientX })) Object.defineProperty(made, name, { value })
  return made
}

function setup(accepts = true) {
  const handle = new FakeHandle()
  const path: number[] = []
  const ends: DragEnd[] = []
  const stop = followDrags(handle as unknown as HTMLElement, () => (accepts ? { move: ({ clientX }) => path.push(clientX), end: (how) => ends.push(how) } : undefined))
  return { handle, page: handle.ownerDocument, path, ends, stop }
}

describe('followDrags', () => {
  it('follows the pointer over the whole page until it is released', () => {
    const { handle, page, path, ends } = setup()
    handle.dispatchEvent(event('pointerdown'))
    page.dispatchEvent(event('pointermove', { clientX: 5 }))
    page.dispatchEvent(event('pointermove', { clientX: 900 }))
    page.dispatchEvent(event('pointerup'))
    page.dispatchEvent(event('pointermove', { clientX: 1 }))
    expect(path).toEqual([5, 900])
    expect(ends).toEqual(['released'])
    expect(handle.captured).toBeUndefined()
  })

  it('goes on when the capture is lost', () => {
    const { handle, page, path } = setup()
    handle.dispatchEvent(event('pointerdown'))
    handle.releasePointerCapture()
    page.dispatchEvent(event('pointermove', { clientX: 40 }))
    expect(path).toEqual([40])
  })

  it('ends with the first move without a button when the release was missed', () => {
    const { handle, page, path, ends } = setup()
    handle.dispatchEvent(event('pointerdown'))
    page.dispatchEvent(event('pointermove', { clientX: 40, buttons: 0 }))
    expect(path).toEqual([])
    expect(ends).toEqual(['lost'])
    handle.dispatchEvent(event('pointerdown'))
    page.dispatchEvent(event('pointermove', { clientX: 7 }))
    expect(path).toEqual([7])
  })

  it('keeps the browser from dragging a selected text away during a drag only', () => {
    const { handle, page } = setup()
    const before = event('dragstart')
    page.dispatchEvent(before)
    handle.dispatchEvent(event('pointerdown'))
    const during = event('dragstart')
    page.dispatchEvent(during)
    expect([before.defaultPrevented, during.defaultPrevented]).toEqual([false, true])
  })

  it('ignores a second pointer, another button and a press that starts no drag', () => {
    const { handle, page, path, ends } = setup()
    handle.dispatchEvent(event('pointerdown', { button: 2 }))
    page.dispatchEvent(event('pointermove', { clientX: 3 }))
    handle.dispatchEvent(event('pointerdown'))
    handle.dispatchEvent(event('pointerdown', { pointerId: 2 }))
    page.dispatchEvent(event('pointermove', { pointerId: 2, clientX: 4 }))
    page.dispatchEvent(event('pointerup', { pointerId: 2 }))
    expect([path, ends]).toEqual([[], []])
    const refused = setup(false)
    refused.handle.dispatchEvent(event('pointerdown'))
    expect(refused.handle.captured).toBeUndefined()
  })

  it('ends a running drag when it is disconnected', () => {
    const { handle, ends, stop } = setup()
    handle.dispatchEvent(event('pointerdown'))
    stop()
    expect(ends).toEqual(['lost'])
    handle.dispatchEvent(event('pointerdown'))
    expect(handle.captured).toBeUndefined()
  })
})
