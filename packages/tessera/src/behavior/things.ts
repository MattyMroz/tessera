const GROUP = ":is([role='group'], [role='radiogroup'], [role='rowgroup'], [role='grid'] > [role='row'], [role='grid'] > [data-part='tiles'] > [role='row'])"
const USABLE = ":is(a[href], button, input, select, textarea, [tabindex], [role='option'])"

export const DISABLED = ":is(:disabled, [aria-disabled='true'], [data-disabled])"

export function listThings(host: Element, state?: string): readonly Element[] {
  const thing = `${state ?? '*'}:not(${GROUP})`
  return [...host.querySelectorAll(`:scope > ${thing}, :scope > ${GROUP} > ${thing}`)]
}

export function findThing(host: Element, target: EventTarget | null): Element | undefined {
  let thing = target instanceof Element ? target : null
  while (thing && !isHolder(host, thing.parentElement)) thing = thing.parentElement
  return thing && !thing.matches(GROUP) ? thing : undefined
}

export function isUsable(thing: Element): boolean {
  return !thing.matches(DISABLED) && (thing.matches(USABLE) || thing.querySelector(USABLE) !== null)
}

export function listControls(thing: Element): readonly HTMLElement[] {
  const controls = [thing, ...thing.querySelectorAll('*')].filter((element) => element.matches(`${USABLE}:not(${DISABLED})`))
  return controls.filter((element) => element instanceof HTMLElement)
}

function isHolder(host: Element, parent: Element | null): boolean {
  return parent === host || (parent?.parentElement === host && parent.matches(GROUP))
}
