import { holdInRange } from '../../behavior/range'
import type { PanesProps } from '../../blocks/split/split'

export type PaneSide = NonNullable<PanesProps['closed']>

export type Room = { readonly whole: number; readonly least: number; readonly most: number; readonly closes: PaneSide | undefined }

export type Place = { readonly at: number; readonly closed: PaneSide | undefined }

export type Magnet = { readonly hold: number; readonly reach: number }

export type Way = { readonly axis: NonNullable<PanesProps['axis']>; readonly isMirrored: boolean }

export type Turn = 'back' | 'forward' | 'least' | 'most' | 'fold'

const STOPS = [0.25, 0.5, 0.75]
const HALF_WAY_TO_THE_NEXT = 0.125
const DIGITS = 4
const PERCENT = 100

export function dragTo(at: number, last: Place, room: Room, magnet: Magnet | undefined, slack: number): Place {
  const { whole, least, most, closes } = room
  const [size, smallest] = closes === 'end' ? [whole - at, whole - most] : [at, least]
  if (closes && size < smallest / 2 + (last.closed ? slack : 0)) return close(closes, room)
  return open(magnet ? pullToStop(at, room, magnet) : at, room)
}

export function findTurn(key: string, { axis, isMirrored }: Way): Turn | undefined {
  const [back, forward] = axis === 'column' ? ['ArrowUp', 'ArrowDown'] : isMirrored ? ['ArrowRight', 'ArrowLeft'] : ['ArrowLeft', 'ArrowRight']
  if (key === back) return 'back'
  if (key === forward) return 'forward'
  if (key === 'Home') return 'least'
  if (key === 'End') return 'most'
  return key === 'Enter' ? 'fold' : undefined
}

export function takeTurn(turn: Turn, { at, closed }: Place, room: Room, step: number, lastOpen: number | undefined): Place {
  const { whole, least, most, closes } = room
  if (turn === 'least') return open(least, room)
  if (turn === 'most') return open(most, room)
  if (turn === 'fold') return closed ? open((lastOpen ?? shareOfClosed(closed)) * whole, room) : closes ? close(closes, room) : { at, closed }
  if (turn === (closed === 'start' ? 'back' : closed && 'forward')) return { at, closed }
  return open(turn === 'forward' ? at + step : at - step, room)
}

export function shareOf({ at, closed }: Place, { whole }: Room): number {
  if (closed) return shareOfClosed(closed)
  return whole > 0 ? Number((at / whole).toFixed(DIGITS)) : 0
}

export function close(closed: PaneSide, { whole }: Room): Place {
  return { at: shareOfClosed(closed) * whole, closed }
}

export function findClosed(share: number, closes: PaneSide | undefined): PaneSide | undefined {
  return closes && share === shareOfClosed(closes) ? closes : undefined
}

export function toPercent(share: number): number {
  return Math.round(share * PERCENT)
}

function shareOfClosed(closed: PaneSide): number {
  return closed === 'start' ? 0 : 1
}

function open(at: number, { least, most }: Room): Place {
  return { at: holdInRange(at, { min: least, max: most }), closed: undefined }
}

function pullToStop(at: number, { whole, least, most }: Room, magnet: Magnet): number {
  const reach = Math.min(magnet.reach, HALF_WAY_TO_THE_NEXT * whole)
  const hold = (magnet.hold * reach) / magnet.reach
  const stop = STOPS.map((share) => share * whole).find((place) => Math.abs(at - place) < reach && place >= least && place <= most)
  if (stop === undefined) return at
  const away = Math.abs(at - stop)
  if (away <= hold) return stop
  const pulled = reach * ((away - hold) / (reach - hold)) ** (1 - hold / reach)
  return stop + Math.sign(at - stop) * pulled
}
