import type { Motion } from '../../src/sliding/motion'

export const MOTION: Motion = {
  pressHold: 50,
  follow: 100,
  hoverOut: 150,
  choice: 220,
  ease: 'ease-out',
  fill: 260,
  slide: { lead: 200, trail: 420, climb: 320, damping: 1 },
  followSlide: { lead: 120, trail: 260, climb: 280, damping: 1 },
}
