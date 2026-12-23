import { findThing, isUsable, listControls, listThings } from './things'

export type RemovalRules = { readonly whenEmpty?: (() => HTMLElement | null) | undefined }

type Focused = { readonly thing: Element; readonly control: number }

export function findHeir<Thing>(before: readonly Thing[], now: readonly Thing[], gone: Thing): Thing | undefined {
  const place = before.indexOf(gone)
  const stays = (thing: Thing): boolean => now.includes(thing)
  return place < 0 ? undefined : (before.slice(place + 1).find(stays) ?? before.slice(0, place).findLast(stays))
}

export function keepFocusAfterRemoval(list: HTMLElement, { whenEmpty }: RemovalRules): () => void {
  const page = list.ownerDocument
  const listening = new AbortController()
  let things = listThings(list)
  let focused = findFocused(list, page.activeElement)

  const forgetIfLeft = (): void => {
    if (focused?.thing.isConnected && !list.contains(page.activeElement)) focused = undefined
  }
  const passOn = (): void => {
    const before = things
    things = listThings(list)
    if (!focused || focused.thing.isConnected) return
    const { thing, control } = focused
    focused = undefined
    if (page.activeElement && !page.activeElement.contains(list)) return
    const heir = findHeir(before, things.filter(isUsable), thing)
    const controls = heir ? listControls(heir) : []
    const next = controls[control] ?? controls[0] ?? whenEmpty?.()
    next?.focus()
  }

  const removals = new MutationObserver(passOn)
  removals.observe(list, { childList: true, subtree: true })
  list.addEventListener('focusin', ({ target }) => (focused = findFocused(list, target)), { signal: listening.signal })
  list.addEventListener('focusout', () => queueMicrotask(forgetIfLeft), { signal: listening.signal })
  return () => {
    removals.disconnect()
    listening.abort()
  }
}

function findFocused(list: HTMLElement, target: EventTarget | null): Focused | undefined {
  const thing = findThing(list, target)
  return thing && { thing, control: listControls(thing).findIndex((control) => control === target) }
}
