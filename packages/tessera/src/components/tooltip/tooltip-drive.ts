import { readPillar } from '../../behavior/pillar'
import type { Pace } from '../../behavior/sliding/flight'
import { createRide, type Ride } from '../../behavior/sliding/ride'
import type { TipRules } from '../../behavior/tip/follow-tips'
import { CHOICES } from '../../theme/choices'
import type { Place } from '../../theme/place'

export type TooltipDrive = {
  readonly attach: (layer: HTMLElement | null) => void
  readonly leave: (toNeighbour: boolean) => void
  readonly arrive: (pace: Pace) => void
  readonly covers: TipRules['covers']
}

export type Stand = { readonly near: number; readonly place: Place }

const HOLDER = "[data-block='track'], [data-block='group'], [data-block='surface']"

export function createTooltipDrive(): TooltipDrive {
  let layer: HTMLElement | null = null
  let ride: Ride | undefined

  return {
    attach(next) {
      layer = next
      const frame = next?.querySelector<HTMLElement>("[data-part='content']")
      const fill = frame?.querySelector<HTMLElement>("[data-block='swap']")
      ride = next && frame && fill ? createRide({ thing: next, frame, fill }) : undefined
    },
    leave: (toNeighbour) => (toNeighbour ? ride?.leave() : ride?.forget()),
    arrive: (pace) => ride?.arrive(pace),
    covers(x, y) {
      const { left, right, top, bottom } = layer?.getBoundingClientRect() ?? new DOMRect()
      return x >= left && x < right && y >= top && y < bottom
    },
  }
}

export function isSameHolder(one: Element, other: Element): boolean {
  return one === other || (one.parentElement?.closest(HOLDER) ?? null) === other.parentElement?.closest(HOLDER)
}

export function readTipTimes(): ReturnType<TipRules['readTimes']> {
  const root = document.documentElement
  return {
    wait: readPillar(root, '--ts-motion-tooltip-wait'),
    warm: readPillar(root, '--ts-motion-tooltip-warm'),
    stay: readPillar(root, '--ts-motion-tooltip-stay'),
    hold: readPillar(root, '--ts-motion-hold-wait'),
    slack: readPillar(root, '--ts-size-slack-touch'),
  }
}

export function readRidePace(anchor: Element): Pace {
  return {
    lead: readPillar(anchor, '--ts-motion-lead'),
    trail: readPillar(anchor, '--ts-motion-trail'),
    move: readPillar(anchor, '--ts-motion-move'),
  }
}

export function readStand(anchor: Element): Stand {
  const read = (axis: string): string | null | undefined => anchor.closest(`[data-${axis}]`)?.getAttribute(`data-${axis}`)
  const place = { mode: CHOICES.mode.find((mode) => mode === read('mode')), size: CHOICES.size.find((size) => size === read('size')) }
  return { near: readPillar(anchor, '--ts-fit-near'), place }
}
