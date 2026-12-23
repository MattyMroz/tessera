import { useRef, type RefObject, type SyntheticEvent } from 'react'
import { findWayBack } from './focus-after-removal'
import { listControls, PASSED_BY_TAB } from './things'

export type WindowPart = {
  readonly ref: RefObject<HTMLDivElement | null>
  readonly initialFocus: (way: string) => HTMLElement | null
  readonly finalFocus: () => HTMLElement | true
  readonly onSubmit: (event: SyntheticEvent) => void
  readonly onReset: (event: SyntheticEvent) => void
}

const FINGER = '(pointer: coarse)'
const FIELD = ":is(input, textarea, [role='combobox'], [role='slider'], [role='radio'], [role='checkbox'], [role='switch'])"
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
  if (!content) return null
  const field = listControls(content).find((control) => control.matches(FIELD) && !control.matches(PASSED_BY_TAB))
  return field && isInSight(field, content) ? field : null
}

function isInSight(field: Element, content: Element): boolean {
  return field.getBoundingClientRect().bottom <= content.getBoundingClientRect().bottom
}

function keepInside(event: SyntheticEvent): void {
  event.stopPropagation()
}
