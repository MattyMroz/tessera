import type { Box } from './flight'
import type { Followed } from './look'
import { hasMoved, measurePlace } from './place'

export type Goal = { readonly thing: Element; readonly place: Box }

export type Aim = {
  readonly take: (goal: Goal) => void
  readonly drop: () => void
  readonly verify: () => void
}

const FLOWN = 'data-flown'

export function createAim(host: HTMLElement, follows: Followed, onMove: () => void): Aim {
  let goal: Goal | undefined

  const verify = (): void => {
    if (goal && hasMoved(goal.place, measurePlace(host, goal.thing))) onMove()
  }
  const resizes = new ResizeObserver(verify)
  const drop = (): void => {
    resizes.disconnect()
    if (goal) toggleFlown(goal.thing, follows, false)
    goal = undefined
  }

  return {
    take(next) {
      drop()
      goal = next
      toggleFlown(next.thing, follows, true)
      for (const element of [host, next.thing]) resizes.observe(element, { box: 'border-box' })
    },
    drop,
    verify,
  }
}

function toggleFlown(thing: Element, state: Followed, on: boolean): void {
  const others = (thing.getAttribute(FLOWN) ?? '').split(' ').filter((other) => other !== '' && other !== state)
  const states = on ? [...others, state] : others
  if (states.length === 0) thing.removeAttribute(FLOWN)
  else thing.setAttribute(FLOWN, states.join(' '))
}
