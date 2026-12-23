import { useRef, type RefObject, type SyntheticEvent } from 'react'
import { findWayBack } from './focus-after-removal'

export type WindowPart = {
  readonly ref: RefObject<HTMLDivElement | null>
  readonly initialFocus: (way: string) => HTMLElement | null
  readonly finalFocus: () => HTMLElement | true
  readonly onSubmit: (event: SyntheticEvent) => void
  readonly onReset: (event: SyntheticEvent) => void
}

const FINGER = '(pointer: coarse)'
const FIELD = ":is(input, textarea, [role='combobox'], [role='slider'], [role='radio'], [role='checkbox'], [role='switch'])"
const PASSED_BY = ":is(:disabled, [aria-disabled='true'], [aria-hidden='true'], [type='hidden'], [tabindex='-1'])"
const CONTENT = "[data-block='view'] > [data-part='content']"

export function useWindow(): WindowPart {
  const popup = useRef<HTMLDivElement>(null)
  return {
    ref: popup,
    initialFocus: (way) => (isByFinger(way) ? popup.current : findFirstField(popup.current)),
    finalFocus: () => findWayBack(document) ?? true,
    onSubmit: keepInside,
    onReset: keepInside,
  }
}

function isByFinger(way: string): boolean {
  return way === 'touch' || (way === '' && matchMedia(FINGER).matches)
}

function findFirstField(popup: HTMLElement | null): HTMLElement | null {
  const content = popup?.querySelector(CONTENT)
  const field = content?.querySelector<HTMLElement>(`${FIELD}:not(${PASSED_BY})`)
  return content && field && isInSight(field, content) ? field : null
}

function isInSight(field: Element, content: Element): boolean {
  return field.getBoundingClientRect().bottom <= content.getBoundingClientRect().bottom
}

function keepInside(event: SyntheticEvent): void {
  event.stopPropagation()
}
