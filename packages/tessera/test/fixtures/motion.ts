import type { Motion } from '../../src/sliding/motion'

export const MOTION: Motion = {
  pressHold: 50,
  follow: 100,
  hoverOut: 150,
  choice: 220,
  ease: 'ease-out',
  fill: 260,
  slide: { lead: 200, trail: 420, damping: 1 },
  followSlide: { lead: 120, trail: 260, damping: 1 },
}
