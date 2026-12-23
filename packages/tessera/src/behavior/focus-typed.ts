import type { MouseEvent } from 'react'
import { isRightToLeft } from './direction'

type Press = Pick<MouseEvent<HTMLElement>, 'button' | 'clientX' | 'currentTarget' | 'preventDefault' | 'target'>

const TYPED = 'input, textarea'
const USABLE = 'a, button, input, textarea, [tabindex], [contenteditable]'

export function focusTyped(press: Press): void {
  const { button, currentTarget, target } = press
  const typed = currentTarget.querySelector(TYPED)
  if (button !== 0 || !isTyped(typed) || isOnUsable(currentTarget, target)) return
  press.preventDefault()
  typed.focus()
  if (typed.selectionStart === null) return
  const { left, width } = typed.getBoundingClientRect()
  const isOnStart = press.clientX < left + width / 2 !== isRightToLeft(typed)
  const at = isOnStart ? 0 : typed.value.length
  typed.setSelectionRange(at, at)
}

function isTyped(element: Element | null): element is HTMLInputElement | HTMLTextAreaElement {
  return element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement
}

function isOnUsable(field: Element, target: EventTarget): boolean {
  const usable = target instanceof Element ? target.closest(USABLE) : null
  return usable !== null && usable !== field && field.contains(usable)
}
