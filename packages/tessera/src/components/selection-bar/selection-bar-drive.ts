import { readMotion } from '../../sliding/motion'

// ── Constants ─────────────────────────────────────────────────────────────────

const AWAY: Keyframe = { translate: '0 60%', opacity: 0 }
const HERE: Keyframe = { translate: '0 0', opacity: 1 }
const WIDGET = '[role="listbox"], [role="grid"], [role="tree"], table, ul, ol'
const STOP = '[tabindex="0"]'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Origin = { readonly element: HTMLElement; readonly widget: HTMLElement | null }

// ── Motion ────────────────────────────────────────────────────────────────────

export function moveBar(bar: HTMLElement, open: boolean, gone: () => void): void {
  const { translate, opacity } = getComputedStyle(bar)
  const running = bar.getAnimations()
  const from: Keyframe = running.length > 0 ? { translate, opacity } : open ? AWAY : HERE
  const { choice, hoverOut, ease } = readMotion(bar)
  const duration = open ? choice : hoverOut
  running.forEach((animation) => animation.cancel())
  if (duration <= 0) {
    if (!open) gone()
    return
  }
  const flight = bar.animate([from, open ? HERE : { ...from, opacity: 0 }], { duration, easing: ease, fill: open ? 'none' : 'forwards' })
  if (!open) flight.onfinish = gone
}

// ── Focus ─────────────────────────────────────────────────────────────────────

export function originOf(element: HTMLElement): Origin {
  return { element, widget: element.closest<HTMLElement>(WIDGET) }
}

export function giveFocusBack(bar: HTMLElement, origin: Origin | null): void {
  if (!origin || !bar.contains(bar.ownerDocument.activeElement)) return
  const { element, widget } = origin
  const next = element.isConnected ? element : (widget?.querySelector<HTMLElement>(STOP) ?? widget)
  next?.focus({ preventScroll: true })
}
