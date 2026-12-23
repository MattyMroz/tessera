import { isKeyHeld, watchHeldKey } from './held-key'
import { followLit } from './lit'
import { chooseStep, HIGHLIGHTED, placeOf, readLook, STATES, type Followed } from './look'
import { createPlate } from './plate'
import type { Drawing } from './rider'
import { createTrip, type TripPace } from './trip'

export type HighlightPace = TripPace

export type HighlightRules = {
  readonly follows: Followed
  readonly marksCovered?: boolean | undefined
  readonly drawing?: Drawing | undefined
  readonly readPace: () => HighlightPace
  readonly onMark?: ((thing: Element, host: HTMLElement) => void) | undefined
}

export function followHighlight(pill: HTMLElement, { follows, marksCovered, drawing, readPace, onMark }: HighlightRules): () => void {
  const host = findHost(pill)
  const page = host.ownerDocument
  const trip = createTrip(host, pill, { follows, marksCovered: marksCovered ?? false, drawing: drawing ?? createPlate(pill), readPace })
  const lit = follows === 'lit' ? followLit(host) : undefined
  const leaveKeys = watchHeldKey(page)
  let look = readLook(host, follows)

  const update = (): void => {
    const before = look
    look = readLook(host, follows)
    if (look.marked?.matches(HIGHLIGHTED)) lit?.clear()
    const step = chooseStep(before, look)
    const to = placeOf(look)
    if (to && step !== 'stay') onMark?.(to, host)
    if (step === 'stay') trip.verify()
    else if (step === 'leave') trip.leave(placeOf(before))
    else if (to && !isKeyHeld(page) && (step === 'fly' || trip.isSeen())) trip.fly(placeOf(before), to)
    else trip.stop()
  }

  const showMarked = (): void => {
    const thing = placeOf(look)
    if (thing) onMark?.(thing, host)
  }
  const sizes = new ResizeObserver(showMarked)
  const changes = new MutationObserver(update)
  if (onMark) sizes.observe(host)
  if (onMark) void page.fonts.ready.then(showMarked)
  changes.observe(host, { subtree: true, childList: true, attributes: true, attributeFilter: [...STATES[follows]] })
  return () => {
    sizes.disconnect()
    changes.disconnect()
    leaveKeys()
    lit?.stop()
    trip.stop()
  }
}

function findHost(pill: HTMLElement): HTMLElement {
  if (!pill.parentElement) throw new Error('A pill has to stand in a track or in a list')
  return pill.parentElement
}
