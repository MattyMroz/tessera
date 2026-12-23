import type { Step } from './focus-trail'
import { isUsable, listControls } from './things'

const PASSED_BY = "[tabindex='-1']"

export function* listHeirs({ element, layer, place }: Step): Generator<HTMLElement> {
  const scope = layer ?? element.ownerDocument.body
  const start = place.startContainer
  const isAfter = (thing: Element): boolean => place.comparePoint(thing, 0) > 0
  let twin: Element | undefined = element
  for (let host = start instanceof Element ? start : start.parentElement; host && scope.contains(host); host = host.parentElement) {
    const things = [...host.children].filter((thing) => !thing.contains(start) && isUsable(thing))
    const before = things.filter((thing) => !isAfter(thing)).toReversed()
    for (const heir of [...things.filter(isAfter), ...before]) {
      const control = chooseControl(heir, twin)
      if (control?.checkVisibility()) yield control
    }
    twin = undefined
  }
}

function chooseControl(heir: Element, twin: Element | undefined): HTMLElement | undefined {
  const controls = listControls(heir)
  const same = twin && controls[listControls(findRoot(twin)).findIndex((control) => control === twin)]
  if (same && same.localName === twin.localName && same.role === twin.role) return same
  return controls.find((control) => !control.matches(PASSED_BY)) ?? controls[0]
}

function findRoot(gone: Element): Element {
  return gone.parentElement ? findRoot(gone.parentElement) : gone
}
