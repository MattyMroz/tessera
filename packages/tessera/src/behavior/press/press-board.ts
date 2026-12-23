export const PRESSING = 'data-pressing'

export type PressBoard = {
  readonly press: (element: Element, at: number) => void
  readonly release: (element: Element, at: number) => void
  readonly lift: (element: Element) => void
  readonly liftAll: () => void
}

export function countDown(pressedAt: number, releasedAt: number, shortest: number): number {
  return Math.max(0, shortest - (releasedAt - pressedAt))
}

export function createPressBoard(readShortest: (element: Element) => number): PressBoard {
  const pressedAt = new Map<Element, number>()
  const lifts = new Map<Element, ReturnType<typeof setTimeout>>()

  const forgetLift = (element: Element): void => {
    clearTimeout(lifts.get(element))
    lifts.delete(element)
  }

  const lift = (element: Element): void => {
    forgetLift(element)
    pressedAt.delete(element)
    element.removeAttribute(PRESSING)
  }

  return {
    press(element, at) {
      forgetLift(element)
      pressedAt.set(element, at)
      element.setAttribute(PRESSING, '')
    },
    release(element, at) {
      const shortest = element.isConnected ? readShortest(element) : 0
      const left = countDown(pressedAt.get(element) ?? at, at, shortest)
      if (left === 0) lift(element)
      else lifts.set(element, setTimeout(() => lift(element), left))
    },
    lift,
    liftAll() {
      for (const element of [...pressedAt.keys()]) lift(element)
    },
  }
}
