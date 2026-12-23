import { drawFrames, measureSpare, planFlight, restOn, type Flight, type Pace, type Sides } from './flight'
import { dropRun, readElapsed, startNow } from './runs'

export type RidePieces = { readonly thing: HTMLElement; readonly frame: HTMLElement; readonly fill: HTMLElement }

export type Ride = {
  readonly leave: () => void
  readonly forget: () => void
  readonly arrive: (pace: Pace) => void
  readonly stop: () => void
}

const FLYING = 'data-flying'
const REACH = '--_reach'
const SOFT_EDGE = '::after'
const SOFTEN: Keyframe[] = [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }]

export function createRide({ thing, frame, fill }: RidePieces): Ride {
  let flight: Flight | undefined
  let runs: readonly Animation[] = []
  let left: Sides | undefined

  const stop = (): void => {
    runs.forEach(dropRun)
    runs = []
    flight = undefined
    thing.removeAttribute(FLYING)
    thing.style.removeProperty(REACH)
  }
  const fly = (next: Flight): void => {
    const mirrored = getComputedStyle(thing).direction === 'rtl'
    const frames = drawFrames(next, mirrored)
    const timing: KeyframeAnimationOptions = { duration: next.duration, easing: 'linear' }
    thing.style.setProperty(REACH, `${measureSpare(next) + next.to.height}px`)
    thing.setAttribute(FLYING, '')
    flight = next
    runs = [
      frame.animate(frames.frame, timing),
      fill.animate(frames.fill, timing),
      ...[frame, fill].map((part) => part.animate(SOFTEN, { ...timing, pseudoElement: SOFT_EDGE })),
      ...[...fill.children].map((part) => part.animate(frames.words, timing)),
    ]
    for (const run of runs) startNow(run, stop)
  }

  return {
    leave() {
      const { left: x, top: y, width, height } = thing.getBoundingClientRect()
      const sides = flight?.at(readElapsed(runs[0])) ?? restOn({ x: 0, y: 0, width, height })
      left = shiftSides(sides, x, y)
    },
    forget() {
      left = undefined
    },
    arrive(pace) {
      const { left: x, top: y, width, height } = thing.getBoundingClientRect()
      const next = left && planFlight(shiftSides(left, -x, -y), { x: 0, y: 0, width, height }, pace)
      stop()
      if (next && next.duration > 0) fly(next)
    },
    stop,
  }
}

function shiftSides({ left, right, top }: Sides, x: number, y: number): Sides {
  return { left: { ...left, at: left.at + x }, right: { ...right, at: right.at + x }, top: { ...top, at: top.at + y } }
}
