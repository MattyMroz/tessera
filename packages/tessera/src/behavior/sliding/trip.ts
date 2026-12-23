import { createAim } from './aim'
import { createCoverMarks } from './cover'
import { planFlight, restOn, type Box, type Flight, type Pace } from './flight'
import type { Followed } from './look'
import { isDrawn, measurePlace } from './place'
import { createRider, type Drawing, type Fade, type Seen } from './rider'

export type TripPace = Pace & Fade

export type TripRules = {
  readonly follows: Followed
  readonly marksCovered: boolean
  readonly drawing: Drawing
  readonly readPace: () => TripPace
}

export type Trip = {
  readonly isSeen: () => boolean
  readonly fly: (from: Element | undefined, to: Element) => void
  readonly leave: (from: Element | undefined) => void
  readonly verify: () => void
  readonly stop: () => void
}

type Ride = { readonly flight: Flight; readonly place: Box; readonly passed: ReadonlyMap<Element, Box> }

const FULL = 1
const TONE = 'data-tone'
const LIGHT = '--_light'

export function createTrip(host: HTMLElement, pill: HTMLElement, { follows, marksCovered, drawing, readPace }: TripRules): Trip {
  const marks = marksCovered ? createCoverMarks() : undefined
  const land = (): void => {
    aim.drop()
    marks?.clear()
  }
  const stop = (): void => {
    rider.stop()
    land()
  }
  const aim = createAim(host, follows, stop)
  const rider = createRider(pill, drawing, land)

  return {
    isSeen: () => rider.look() !== undefined,
    fly(from, to) {
      const seen = rider.look()
      aim.claim(to)
      copyPaint(to, pill)
      const pace = readPace()
      const mirrored = isMirrored(host)
      const ride = planRide(host, from, to, seen, pace)
      if (!ride || (ride.flight.duration === 0 && (seen?.strength ?? FULL) === FULL)) return stop()
      aim.hold(ride.place)
      rider.ride(ride.flight, mirrored)
      rider.appear(pace)
      marks?.follow(ride.flight, ride.passed)
    },
    leave(from) {
      const pace = readPace()
      const mirrored = isMirrored(host)
      const place = from?.isConnected && !rider.look() ? measurePlace(host, from) : undefined
      if (follows === 'chosen' || pace.out <= 0 || !from?.isConnected || (place && !isDrawn(place))) return stop()
      land()
      copyPaint(from, pill)
      if (place) rider.ride(planFlight(restOn(place), place, pace), mirrored)
      rider.vanish(pace)
    },
    verify: aim.verify,
    stop,
  }
}

function planRide(host: HTMLElement, from: Element | undefined, to: Element, seen: Seen | undefined, pace: Pace): Ride | undefined {
  const place = measurePlace(host, to)
  const origin = from?.isConnected ? measurePlace(host, from) : undefined
  const sides = seen?.sides ?? (origin && isDrawn(origin) ? restOn(origin) : undefined)
  if (!sides || !isDrawn(place)) return undefined
  const passed = new Map([[to, place]])
  if (from && origin) passed.set(from, origin)
  return { flight: planFlight(sides, place, pace), place, passed }
}

function copyPaint(thing: Element, pill: HTMLElement): void {
  const tone = thing.getAttribute(TONE)
  if (tone === null) pill.removeAttribute(TONE)
  else pill.setAttribute(TONE, tone)
  pill.style.setProperty(LIGHT, getComputedStyle(thing).getPropertyValue(LIGHT))
}

function isMirrored(host: HTMLElement): boolean {
  return getComputedStyle(host).direction === 'rtl'
}
