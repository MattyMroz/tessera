import { readMotion } from '../../sliding/motion'

// ── Constants ─────────────────────────────────────────────────────────────────

const SHIFT = '--ts-motion-appear-shift'
const SWAYS = [0, -1, 1, -0.5, 0.5, 0]

// ── Shake ─────────────────────────────────────────────────────────────────────

export function shake(element: HTMLElement): void {
  const { choice, ease } = readMotion(element)
  if (choice <= 0) return
  const reach = Number.parseFloat(getComputedStyle(element).getPropertyValue(SHIFT))
  element.animate(
    SWAYS.map((sway) => ({ translate: `${sway * reach}px 0` })),
    { duration: choice, easing: ease },
  )
}
