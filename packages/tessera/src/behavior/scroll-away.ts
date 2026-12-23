import { readPillar } from './pillar'

export type ScrollWatch = { readonly toStart: () => void; readonly stop: () => void }

const SCROLLS = /auto|scroll/

export function findScroller(thing: Element, overflows: RegExp): Element | undefined {
  const { body, documentElement } = thing.ownerDocument
  for (let around = thing.parentElement; around && around !== body && around !== documentElement; around = around.parentElement) {
    if (overflows.test(getComputedStyle(around).overflowY)) return around
  }
  return undefined
}

export function watchScroll(thing: Element, onAway: (isAway: boolean) => void): ScrollWatch {
  const page = thing.ownerDocument
  const own = findScroller(thing, SCROLLS)
  const scroller = own ?? page.documentElement
  const listening = new AbortController()
  const read = (): void => onAway(scroller.scrollTop > scroller.clientHeight)
  const source = own ?? page
  source.addEventListener('scroll', read, { passive: true, signal: listening.signal })
  read()
  return {
    toStart() {
      scroller.scrollTo({ top: 0, behavior: readPillar(thing, '--ts-motion-move') > 0 ? 'smooth' : 'instant' })
      startFocusAt(own instanceof HTMLElement ? own : page.body)
    },
    stop: () => listening.abort(),
  }
}

function startFocusAt(place: HTMLElement): void {
  const isReachable = place.hasAttribute('tabindex')
  if (!isReachable) place.tabIndex = -1
  place.focus({ preventScroll: true })
  place.blur()
  if (!isReachable) place.removeAttribute('tabindex')
}
