const GROUP = ":is([role='group'], [role='radiogroup'], [role='rowgroup'], [role='grid'] > [role='row'])"
const USABLE = ":is(a[href], button, input, [tabindex], [role='option'])"
const DISABLED = ":is(:disabled, [aria-disabled='true'], [data-disabled])"

export function listThings(host: Element, state: string): Element[] {
  return [...host.querySelectorAll(`:scope > ${state}, :scope > ${GROUP} > ${state}`)]
}

export function findThing(host: Element, target: EventTarget | null): Element | undefined {
  let thing = target instanceof Element ? target : null
  while (thing && !isHolder(host, thing.parentElement)) thing = thing.parentElement
  return thing && !thing.matches(GROUP) ? thing : undefined
}

export function isUsable(thing: Element): boolean {
  return !thing.matches(DISABLED) && (thing.matches(USABLE) || thing.querySelector(USABLE) !== null)
}

function isHolder(host: Element, parent: Element | null): boolean {
  return parent === host || (parent?.parentElement === host && parent.matches(GROUP))
}
