import type { PillarValue } from '../paint'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Move = { readonly title: string; readonly time: PillarValue; readonly ease: PillarValue; readonly text: string }

export type Played = { readonly time: number; readonly ease: string }

// ── Moves ─────────────────────────────────────────────────────────────────────

export const MOVES: readonly Move[] = [
  { title: 'Press', time: '--ts-motion-duration-press-in', ease: '--ts-motion-ease-press-in', text: 'down under your finger' },
  { title: 'Follow', time: '--ts-motion-duration-follow', ease: '--ts-motion-ease-hover', text: 'a tooltip runs after the pointer' },
  { title: 'Hover off', time: '--ts-motion-duration-hover-out', ease: '--ts-motion-ease-hover', text: 'the pointer has left' },
  { title: 'Choice', time: '--ts-motion-duration-choice', ease: '--ts-motion-ease-elastic', text: 'a dot, a color' },
  { title: 'Release', time: '--ts-motion-duration-press-out', ease: '--ts-motion-ease-press-out', text: 'back up' },
  { title: 'Scene', time: '--ts-motion-duration-scene', ease: '--ts-motion-ease-emphasized', text: 'a window comes in' },
  { title: 'Fill', time: '--ts-motion-duration-fill', ease: '--ts-motion-ease-standard', text: 'a bar grows' },
  { title: 'Draw', time: '--ts-motion-duration-draw-in', ease: '--ts-motion-ease-draw', text: 'a check, a line' },
]

// ── Readings ──────────────────────────────────────────────────────────────────

const MILLISECONDS = 1000

export function playedBy(probe: Element): Played {
  const style = getComputedStyle(probe)
  return { time: Number.parseFloat(style.transitionDuration) * MILLISECONDS, ease: style.transitionTimingFunction }
}

export function timeOf(host: Element, name: string): number {
  const text = getComputedStyle(host).getPropertyValue(name).trim()
  return Number.parseFloat(text) * (text.endsWith('ms') ? 1 : MILLISECONDS)
}

const SAMPLES = 60

export function samplesOf(easing: string): readonly number[] {
  const effect = new KeyframeEffect(null, null, { duration: SAMPLES, easing, fill: 'both' })
  const animation = new Animation(effect)
  return Array.from({ length: SAMPLES + 1 }, (_, step) => {
    animation.currentTime = step
    return effect.getComputedTiming().progress ?? 1
  })
}
