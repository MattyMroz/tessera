import type { Box } from './flight'
import type { Followed } from './look'
import { hasMoved, measurePlace } from './place'

export type Aim = {
  readonly claim: (thing: Element) => void
  readonly hold: (place: Box) => void
  readonly drop: () => void
  readonly verify: () => void
}

type Goal = { readonly thing: Element; place?: Box }

const FLOWN = 'data-flown'

export function createAim(host: HTMLElement, follows: Followed, onMove: () => void): Aim {
  let goal: Goal | undefined

  const verify = (): void => {
    if (goal?.place && hasMoved(goal.place, measurePlace(host, goal.thing))) onMove()
  }
  const resizes = new ResizeObserver(verify)
  const drop = (): void => {
    resizes.disconnect()
    if (goal) toggleFlown(goal.thing, follows, false)
    goal = undefined
  }

  return {
    claim(thing) {
      drop()
      goal = { thing }
      toggleFlown(thing, follows, true)
    },
    hold(place) {
      if (!goal) return
      goal.place = place
      for (const element of [host, goal.thing]) resizes.observe(element, { box: 'border-box' })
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
