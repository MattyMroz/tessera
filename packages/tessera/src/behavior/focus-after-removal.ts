import { listHeirs } from './focus-heirs'
import { enterTrail, isInSight, watchPaths, type Step } from './focus-trail'
import { sharePageWatch } from './page-watch'
import { DISABLED } from './things'

const LED_BY_KEYS = ':focus-visible'

const openersOf = new WeakMap<Document, () => Step | undefined>()

export const watchRemovedFocus = sharePageWatch((page: Document) => {
  const listening = new AbortController()
  let openers: readonly Step[] = []
  let focused: Step | undefined
  let isCaught = false

  const trail = (): readonly Step[] => (focused ? [...openers, focused] : openers)
  const stand = (before: readonly Step[], now: Step | undefined): void => {
    openers = before
    focused = now
    isCaught = false
    paths.follow(trail())
  }
  const enter = (target: EventTarget | null): void => {
    if (!(target instanceof Element) || target === page.body) return
    if (focused?.element.isConnected === false) {
      isCaught ||= target.contains(focused.place.startContainer)
      return
    }
    const next = enterTrail(trail(), target)
    stand(next.slice(0, -1), next.at(-1))
  }
  const passOn = (): void => {
    const steps = trail()
    const at = steps.findLastIndex(isInSight)
    const step = steps[at]
    const around = steps.slice(0, Math.max(at, 0))
    if (!step || step.element.isConnected) return stand(around, step)
    const isLost = isCaught || isNobody(page.activeElement, step) || isAmong(around, page.activeElement)
    stand(around, undefined)
    if (isLost) focusHeir(step)
    enter(page.activeElement)
    const heir = page.activeElement
    queueMicrotask(() => heir instanceof HTMLElement && isAmong(around, page.activeElement) && heir.focus({ preventScroll: true }))
  }
  const forgetIfLeft = (): void => {
    if (focused && !focused.layer && focused.element.isConnected && page.activeElement === page.body) stand([], undefined)
  }
  const paths = watchPaths(() => (focused?.element.isConnected === false ? passOn() : paths.follow(trail())))

  page.addEventListener('focusin', ({ target }) => enter(target), { capture: true, signal: listening.signal })
  page.addEventListener('focusout', ({ relatedTarget }) => relatedTarget ?? queueMicrotask(forgetIfLeft), { capture: true, signal: listening.signal })
  openersOf.set(page, () => openers.findLast(isInSight))
  enter(page.activeElement)
  return () => {
    listening.abort()
    paths.stop()
    openersOf.delete(page)
  }
})

export function findWayBack(page: Document): HTMLElement | undefined {
  const opener = openersOf.get(page)?.()
  if (!opener || opener.element.isConnected) return undefined
  const [heir] = listHeirs(opener)
  return heir
}

export function returnFocus(page: Document): void {
  const opener = openersOf.get(page)?.()
  if (opener?.element instanceof HTMLElement && opener.element.isConnected) takeFocus(opener.element)
  else if (opener) focusHeir(opener)
}

export function findHeir<Thing>(before: readonly Thing[], now: readonly Thing[], gone: Thing): Thing | undefined {
  const place = before.indexOf(gone)
  const stays = (thing: Thing): boolean => now.includes(thing)
  return place < 0 ? undefined : (before.slice(place + 1).find(stays) ?? before.slice(0, place).findLast(stays))
}

function isNobody(active: Element | null, { place }: Step): boolean {
  return !active || active.matches(DISABLED) || active.contains(place.startContainer)
}

function isAmong(trail: readonly Step[], active: Element | null): boolean {
  return trail.some(({ element }) => element === active)
}

function focusHeir(step: Step): void {
  for (const control of listHeirs(step)) if (takeFocus(control)) return
}

function takeFocus(control: HTMLElement): boolean {
  control.focus({ preventScroll: true })
  const isTaken = control === control.ownerDocument.activeElement
  if (isTaken && control.matches(LED_BY_KEYS)) control.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  return isTaken
}
