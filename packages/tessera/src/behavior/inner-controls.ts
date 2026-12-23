import type { FocusEvent, SyntheticEvent } from 'react'

const CONTROL = 'a[href], button, input, select, textarea, label'
const OPEN = 'data-open'

export function comesFromControl({ currentTarget, target }: SyntheticEvent<HTMLElement>): boolean {
  if (!(target instanceof Element) || !currentTarget.contains(target)) return true
  const control = target.closest(CONTROL)
  return control !== null && control !== currentTarget && currentTarget.contains(control)
}

export function markOwnPopup({ currentTarget, target }: FocusEvent<HTMLElement>): void {
  currentTarget.toggleAttribute(OPEN, !(target instanceof Node && currentTarget.contains(target)))
}

export function unmarkOwnPopup({ currentTarget }: FocusEvent<HTMLElement>): void {
  currentTarget.removeAttribute(OPEN)
}
