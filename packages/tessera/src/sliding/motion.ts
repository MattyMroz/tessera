import type { Slide } from './edges'

export type Motion = {
  readonly pressHold: number
  readonly follow: number
  readonly hoverOut: number
  readonly choice: number
  readonly ease: string
  readonly fill: number
  readonly slide: Slide
  readonly followSlide: Slide
}

export const MILLISECONDS_PER_SECOND = 1000

export function milliseconds(value: string): number {
  const text = value.trim()
  const amount = Number.parseFloat(text)
  if (!Number.isFinite(amount)) return 0
  if (text.endsWith('ms')) return amount
  return text.endsWith('s') ? amount * MILLISECONDS_PER_SECOND : 0
}

export function parseMotion(read: (name: string) => string): Motion {
  const damping = Number.parseFloat(read('--ts-motion-slide-damping')) || 1
  const slide = (lead: string, trail: string, climb: string): Slide => ({
    lead: milliseconds(read(lead)),
    trail: milliseconds(read(trail)),
    climb: milliseconds(read(climb)),
    damping,
  })
  return {
    pressHold: milliseconds(read('--ts-motion-press-hold')),
    follow: milliseconds(read('--ts-motion-duration-follow')),
    hoverOut: milliseconds(read('--ts-motion-duration-hover-out')),
    choice: milliseconds(read('--ts-motion-duration-choice')),
    ease: read('--ts-motion-ease-hover').trim(),
    fill: milliseconds(read('--ts-motion-duration-fill')),
    slide: slide('--ts-motion-duration-lead', '--ts-motion-duration-trail', '--ts-motion-duration-climb'),
    followSlide: slide('--ts-motion-duration-follow-lead', '--ts-motion-duration-follow-trail', '--ts-motion-duration-follow-climb'),
  }
}

export function readMotion(element: Element): Motion {
  const style = getComputedStyle(element)
  return parseMotion((name) => style.getPropertyValue(name))
}
