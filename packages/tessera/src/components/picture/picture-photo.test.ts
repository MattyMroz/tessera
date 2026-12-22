import { describe, expect, it } from 'vitest'
import { watchPhoto } from './picture-photo'

class FakeFrame {
  readonly states: (string | null)[] = []

  setAttribute(_name: string, value: string): void {
    this.states.push(value)
  }

  removeAttribute(): void {
    this.states.push(null)
  }
}

class FakePhoto extends EventTarget {
  readonly parentElement = new FakeFrame()

  constructor(
    public complete: boolean,
    public naturalWidth: number,
  ) {
    super()
  }
}

function watch(photo: FakePhoto) {
  return watchPhoto(photo as unknown as HTMLImageElement)
}

describe('watchPhoto', () => {
  it('waits for a picture that is still on its way and shows it when it comes', () => {
    const photo = new FakePhoto(false, 0)
    watch(photo)
    photo.naturalWidth = 640
    photo.dispatchEvent(new Event('load'))
    expect(photo.parentElement.states).toEqual(['waiting', 'shown'])
  })

  it('shows a picture from the cache at once', () => {
    const photo = new FakePhoto(true, 640)
    watch(photo)
    expect(photo.parentElement.states).toEqual(['shown'])
  })

  it('says that a picture failed, also when it failed before the page woke up', () => {
    const late = new FakePhoto(false, 0)
    watch(late)
    late.dispatchEvent(new Event('error'))
    const early = new FakePhoto(true, 0)
    watch(early)
    expect([late.parentElement.states, early.parentElement.states]).toEqual([['waiting', 'failed'], ['failed']])
  })

  it('stops listening and clears the state with its picture', () => {
    const photo = new FakePhoto(false, 0)
    watch(photo)?.()
    photo.dispatchEvent(new Event('load'))
    expect(photo.parentElement.states).toEqual(['waiting', null])
    expect(watchPhoto(null)).toBeUndefined()
  })
})
