import { useState } from 'react'
import { readPillar } from './pillar'

export const ANCHOR_WAYS = ['below', 'beside'] as const

export type AnchorWay = (typeof ANCHOR_WAYS)[number]

type Room = { readonly near: number; readonly inset: number }

type AnchorPlace = {
  readonly ref: (layer: HTMLElement | null) => void
  readonly side: 'bottom' | 'inline-end'
  readonly align: 'start'
  readonly sideOffset: number
  readonly alignOffset: number
  readonly collisionPadding: number
}

export function useAnchor(way: AnchorWay): AnchorPlace {
  const [{ near, inset }, setRoom] = useState(() => readRoom(document.documentElement))
  const measure = (layer: HTMLElement | null): void => {
    if (!layer) return
    const room = readRoom(layer)
    if (room.near !== near || room.inset !== inset) setRoom(room)
  }
  const shared = { ref: measure, align: 'start', collisionPadding: near } as const
  if (way === 'beside') return { ...shared, side: 'inline-end', sideOffset: 0, alignOffset: -inset }
  return { ...shared, side: 'bottom', sideOffset: near, alignOffset: 0 }
}

function readRoom(element: Element): Room {
  return { near: readPillar(element, '--ts-fit-near'), inset: readPillar(element, '--ts-fit-inset') }
}
