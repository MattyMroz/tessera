import type { SyntheticEvent } from 'react'

const FINGER = '(pointer: coarse)'
const FIELD = ":is(input, textarea, [role='combobox'], [role='slider'], [role='radio'], [role='checkbox'], [role='switch'])"
const PASSED_BY = ":is(:disabled, [aria-disabled='true'], [aria-hidden='true'], [type='hidden'], [tabindex='-1'])"
const CONTENT = "[data-block='view'] > [data-part='content']"

export const OWN_FORM = { onSubmit: keepInside, onReset: keepInside } as const

export function findFirstField(way: string, popup: HTMLElement | null): HTMLElement | null {
  const isByFinger = way === 'touch' || (way === '' && matchMedia(FINGER).matches)
  if (isByFinger) return popup
  const content = popup?.querySelector(CONTENT)
  const field = content?.querySelector<HTMLElement>(`${FIELD}:not(${PASSED_BY})`)
  return content && field && isInSight(field, content) ? field : null
}

function keepInside(event: SyntheticEvent): void {
  event.stopPropagation()
}

function isInSight(field: Element, content: Element): boolean {
  return field.getBoundingClientRect().bottom <= content.getBoundingClientRect().bottom
}
