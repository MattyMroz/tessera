import { coversMiddle, findTurns, type Box, type Flight, type Sides } from './flight'
import { dropRun, startNow } from './runs'

export type CoverMarks = {
  readonly follow: (flight: Flight, passed: ReadonlyMap<Element, Box>) => void
  readonly clear: () => void
}

const COVERED = 'data-covered'

export function createCoverMarks(): CoverMarks {
  const places = new Map<Element, Box>()
  let turns: Animation[] = []

  const dropTurns = (): void => {
    turns.forEach(dropRun)
    turns = []
  }

  return {
    follow(flight, passed) {
      dropTurns()
      for (const [thing, place] of passed) places.set(thing, place)
      for (const [thing, place] of places) {
        const covers = (sides: Sides): boolean => coversMiddle(sides, flight.to.height, place)
        thing.toggleAttribute(COVERED, covers(flight.at(0)))
        for (const moment of findTurns(flight, covers)) {
          turns.push(startNow(createTimer(thing, moment), () => thing.toggleAttribute(COVERED)))
        }
      }
    },
    clear() {
      dropTurns()
      for (const thing of places.keys()) thing.removeAttribute(COVERED)
      places.clear()
    },
  }
}

function createTimer(thing: Element, time: number): Animation {
  const timer = new Animation(new KeyframeEffect(thing, null, time), thing.ownerDocument.timeline)
  timer.play()
  return timer
}
