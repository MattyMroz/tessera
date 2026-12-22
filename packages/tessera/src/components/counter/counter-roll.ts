import { readMotion } from '../../sliding/motion'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Column = { readonly place: number; readonly now: string; readonly was?: string }

export type Way = 1 | -1

// ── Constants ─────────────────────────────────────────────────────────────────

const REACH = 60
const TOO_OFTEN = 250
const DIGIT = /\d/
const COMING = "[data-slot='coming']"
const LEAVING = "[data-slot='leaving']"
const lastRoll = new WeakMap<Element, number>()

// ── Columns ───────────────────────────────────────────────────────────────────

export function columnsOf(text: string, before: string): readonly Column[] {
  const [now, was] = [[...text], [...before]]
  return now.map((sign, index) => {
    const place = now.length - index
    const old = was[was.length - place]
    return sign !== old && DIGIT.test(sign) && old !== undefined && DIGIT.test(old) ? { place, now: sign, was: old } : { place, now: sign }
  })
}

// ── Driver ────────────────────────────────────────────────────────────────────

export function rollDigits(root: HTMLElement, way: Way): void {
  const now = performance.now()
  const rested = now - (lastRoll.get(root) ?? Number.NEGATIVE_INFINITY)
  lastRoll.set(root, now)
  const { choice, ease } = readMotion(root)
  if (choice <= 0 || rested < TOO_OFTEN) return
  const away = (side: Way): Keyframe => ({ translate: `0 ${side * way * REACH}%`, opacity: 0 })
  const timing: KeyframeAnimationOptions = { duration: choice, easing: ease }
  root.querySelectorAll<HTMLElement>(COMING).forEach((digit) => digit.animate([away(1), {}], timing))
  root.querySelectorAll<HTMLElement>(LEAVING).forEach((digit) => digit.animate([{ translate: '0 0', opacity: 1 }, away(-1)], timing))
}
