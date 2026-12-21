import { sampleTimes, springTo, type Edge, type Slide, type Spring } from '../../sliding/edges'

// ── Types ─────────────────────────────────────────────────────────────────────

export type TipSpan = { readonly left: number; readonly right: number; readonly arrow: number }

type TipSprings = { readonly left: Spring; readonly right: Spring; readonly arrow: Spring }

export type TipFrames = { readonly bubble: Keyframe[]; readonly arrow: Keyframe[]; readonly duration: number }

export type TipCourse = TipSprings & { readonly runs: readonly Animation[] }

// ── Courses ───────────────────────────────────────────────────────────────────

function speedOf(spring: Spring | undefined, elapsed: number | undefined): number {
  return spring && elapsed !== undefined ? spring(elapsed).velocity : 0
}

export function movingFrom(span: TipSpan, course: TipCourse | undefined): Readonly<Record<keyof TipSpan, Edge>> {
  const [run] = course?.runs ?? []
  const elapsed = run?.playState === 'running' && typeof run.currentTime === 'number' ? run.currentTime : undefined
  return {
    left: { at: span.left, velocity: speedOf(course?.left, elapsed) },
    right: { at: span.right, velocity: speedOf(course?.right, elapsed) },
    arrow: { at: span.arrow, velocity: speedOf(course?.arrow, elapsed) },
  }
}

export function springsTo(from: Readonly<Record<keyof TipSpan, Edge>>, to: TipSpan, { lead, trail, damping }: Slide): TipSprings {
  const ahead = to.left + to.right >= from.left.at + from.right.at
  const slow = Math.max(lead, trail)
  return {
    left: springTo(from.left, to.left, ahead ? slow : lead, damping),
    right: springTo(from.right, to.right, ahead ? lead : slow, damping),
    arrow: springTo(from.arrow, to.arrow, lead, damping),
  }
}

export function tipFrames(springs: TipSprings, slide: Slide, top: number): TipFrames {
  const duration = Math.max(slide.lead, slide.trail)
  const bubble: Keyframe[] = []
  const arrow: Keyframe[] = []
  for (const offset of sampleTimes(duration)) {
    const elapsed = offset * duration
    const left = springs.left(elapsed).at
    bubble.push({ offset, translate: `${left}px ${top}px`, width: `${Math.max(0, springs.right(elapsed).at - left)}px` })
    arrow.push({ offset, translate: `calc(${springs.arrow(elapsed).at - left}px + var(--ts-size-arrow-shift)) 0px` })
  }
  return { bubble, arrow, duration }
}
