import { findThing, isUsable, listThings } from '../things'
import { HIGHLIGHTED, LIT } from './look'

type Lamp = {
  readonly hover: (thing: Element | undefined) => void
  readonly focus: (thing: Element | undefined) => void
  readonly clear: () => void
}

export type LitWatch = { readonly clear: () => void; readonly stop: () => void }

export function followLit(host: HTMLElement): LitWatch {
  const listening = new AbortController()
  const lamp = createLamp()
  followPointer(host, lamp, listening.signal)
  followFocus(host, lamp, listening.signal)
  return {
    clear: lamp.clear,
    stop: () => {
      listening.abort()
      lamp.clear()
    },
  }
}

function createLamp(): Lamp {
  let hovered: Element | undefined
  let focused: Element | undefined
  let lit: Element | undefined
  const light = (): void => {
    const next = hovered ?? focused
    if (next === lit) return
    lit?.removeAttribute(LIT)
    next?.setAttribute(LIT, '')
    lit = next
  }
  return {
    hover(thing) {
      hovered = thing
      light()
    },
    focus(thing) {
      focused = thing
      if (thing) hovered = undefined
      light()
    },
    clear() {
      hovered = undefined
      focused = undefined
      light()
    },
  }
}

function followPointer(host: HTMLElement, { hover }: Lamp, signal: AbortSignal): void {
  let keysLead = false
  const enter = (event: PointerEvent): void => {
    if (keysLead || event.pointerType === 'touch' || listThings(host, HIGHLIGHTED).length > 0) return
    const thing = findThing(host, event.target)
    if (thing && isUsable(thing)) hover(thing)
  }
  const move = (event: PointerEvent): void => {
    if (!keysLead || (event.movementX === 0 && event.movementY === 0)) return
    keysLead = false
    enter(event)
  }
  host.addEventListener('pointerover', enter, { signal })
  host.addEventListener('pointermove', move, { signal })
  host.addEventListener('pointerleave', () => hover(undefined), { signal })
  host.addEventListener('focusin', (event) => (keysLead = isKeyboardFocus(event)), { signal })
}

function followFocus(host: HTMLElement, { focus }: Lamp, signal: AbortSignal): void {
  const enter = (event: FocusEvent): void => focus(isKeyboardFocus(event) ? findThing(host, event.target) : undefined)
  const leave = ({ relatedTarget }: FocusEvent): void => {
    if (!(relatedTarget instanceof Node && host.contains(relatedTarget))) focus(undefined)
  }
  host.addEventListener('focusin', enter, { signal })
  host.addEventListener('focusout', leave, { signal })
}

function isKeyboardFocus({ target }: Event): boolean {
  return target instanceof Element && target.matches(':focus-visible')
}
