import { readMotion } from '../../sliding/motion'

// ── Constants ─────────────────────────────────────────────────────────────────

const AWAY: Keyframe = { translate: '0 60%', opacity: 0 }
const HERE: Keyframe = { translate: '0 0', opacity: 1 }
const REACHABLE = '[tabindex="0"], a[href], button:not(:disabled), input:not(:disabled)'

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

export function giveFocusBack(bar: HTMLElement, before: HTMLElement | null): void {
  if (!bar.contains(bar.ownerDocument.activeElement)) return
  const around = bar.parentElement?.parentElement
  const next = before?.isConnected ? before : [...(around?.querySelectorAll<HTMLElement>(REACHABLE) ?? [])].find((element) => !bar.contains(element))
  next?.focus({ preventScroll: true })
}
