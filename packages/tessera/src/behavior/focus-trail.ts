const LAYER = "[data-block='layer']"
const OPENER = '[aria-controls]'

export type Step = { readonly element: Element; readonly layer: Element | null; readonly place: Range }

export type PathWatch = { readonly follow: (trail: readonly Step[]) => void; readonly stop: () => void }

export function enterTrail(trail: readonly Step[], element: Element): readonly Step[] {
  const layer = element.closest(LAYER)
  const step = { element, layer, place: keepPlace(element.ownerDocument.createRange(), element) }
  if (!layer) return [step]
  const inside = trail.findIndex((one) => one.layer === layer)
  if (inside >= 0) return [...trail.slice(0, inside), step]
  const opener = findOpener(element, layer)
  const isKnown = !opener || opener === trail.at(-1)?.element
  return [...(isKnown ? trail : enterTrail(trail, opener)), step]
}

export function isInSight({ element, layer }: Step): boolean {
  return element.isConnected || !layer || layer.isConnected
}

export function watchPaths(answer: () => void): PathWatch {
  const watch = new MutationObserver(answer)
  return {
    follow(trail) {
      watch.disconnect()
      for (const { element, place } of trail) {
        if (element.isConnected && place.startContainer !== element) keepPlace(place, element)
        for (let around = element.parentNode; around; around = around.parentNode) watch.observe(around, { childList: true })
      }
    },
    stop: () => watch.disconnect(),
  }
}

function keepPlace(place: Range, element: Element): Range {
  place.setStart(element, 0)
  place.collapse(true)
  return place
}

function findOpener(element: Element, layer: Element): Element | undefined {
  return [...element.ownerDocument.querySelectorAll(OPENER)].find((opener) => {
    const id = opener.getAttribute('aria-controls')
    return id !== null && id !== '' && layer.querySelector(`#${CSS.escape(id)}`)?.contains(element) === true
  })
}
