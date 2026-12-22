import { readMotion } from '../../sliding/motion'

const SWAYS = [0, -1, 1, -0.5, 0.5, 0]

export function shake(element: HTMLElement): void {
  const { choice, ease } = readMotion(element)
  const reach = Number.parseFloat(getComputedStyle(element).getPropertyValue('--ts-motion-appear-shift')) || 0
  if (choice <= 0 || reach === 0) return
  element.animate(
    SWAYS.map((sway) => ({ translate: `${sway * reach}px 0` })),
    { duration: choice, easing: ease },
  )
}
