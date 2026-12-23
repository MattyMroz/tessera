import { readPillar } from '../pillar'
import type { Pace } from './flight'

export function readFlightPace(element: Element): Pace {
  return {
    lead: readPillar(element, '--ts-motion-lead'),
    trail: readPillar(element, '--ts-motion-trail'),
    move: readPillar(element, '--ts-motion-move'),
  }
}
