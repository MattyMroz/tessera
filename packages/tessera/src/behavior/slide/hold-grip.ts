import { isRightToLeft } from '../direction'
import { readPillar } from '../pillar'
import { fromShare, toShare, type Range } from '../range'
import { holdShare, moveGrip, placeOfLine, pullBeyond, shareUnder, stepBehind, type Way } from './way'

export type Held = { readonly grip: number; readonly share: number }

export type GripPress = {
  readonly press: PointerEvent
  readonly bar: HTMLElement
  readonly way: Way
  readonly grip: number
  readonly isOnTrack: boolean
  readonly values: readonly number[]
  readonly range: Range
  readonly onHold: (held: Held | undefined) => void
  readonly onSlide: (values: readonly number[]) => void
  readonly onSettle: (values: readonly number[]) => void
}

type GripDrag = { readonly move: (event: PointerEvent) => void; readonly end: (how: 'released' | 'lost') => void }

type Choose = (share: number, last: number) => number

const PACE = '--ts-motion-move'
const LINE = "[data-part='line']"
const WINDOW = "[data-part='window']"

export function readWay(bar: HTMLElement): Way | undefined {
  const room = bar.querySelector(WINDOW)?.getBoundingClientRect()
  if (!room || room.width <= room.height) return undefined
  const isMirrored = isRightToLeft(bar)
  const lines = [...bar.querySelectorAll(LINE)].map((line) => {
    const { left, width } = line.getBoundingClientRect()
    const place = line.parentElement?.getBoundingClientRect() ?? room
    return isMirrored ? place.right - left - width / 2 : left + width / 2 - place.left
  })
  return { start: isMirrored ? room.right : room.left, travel: room.width - room.height, reach: room.height / 2, lines, isMirrored }
}

export function holdGrip({ press, bar, way, grip, isOnTrack, values, range, onHold, onSlide, onSettle }: GripPress): GripDrag {
  const shares = values.map((value) => toShare(value, range))
  const away = press.clientX - placeOfLine(way, grip, shares[grip] ?? 0)
  const isGrabbed = !isOnTrack || Math.abs(away) <= way.reach
  const [near, slack, pace] = [readPillar(bar, '--ts-fit-near'), readPillar(bar, '--ts-size-slack'), readPillar(bar, PACE)]
  const isStepped = toShare(range.min + (range.step ?? 0), range) * way.travel >= near
  const pull = createPull(bar, near)
  const takeNearest: Choose = (share) => fromShare(share, range)
  const takeReached: Choose = (share, last) => stepBehind(share, last, range)
  let last = values
  let landing: number | undefined
  let hasMoved = false

  const follow = ({ clientX, timeStamp }: PointerEvent, offset: number, choose: Choose): void => {
    const x = clientX - offset
    const raw = shareUnder(way, grip, x)
    const share = holdShare(raw, shares, grip)
    const next = moveGrip(last, grip, choose(share, last[grip] ?? 0))
    landing ??= isGrabbed ? timeStamp : timeStamp + pace
    if (!isStepped) bar.style.setProperty(PACE, `${Math.max(0, landing - timeStamp)}ms`)
    pull(x - placeOfLine(way, grip, Math.min(1, Math.max(0, raw))))
    onHold({ grip, share: isStepped ? toShare(next[grip] ?? 0, range) : share })
    if (next[grip] !== last[grip]) onSlide(next)
    last = next
  }

  if (press.pointerType !== 'touch' && !isGrabbed) follow(press, 0, takeNearest)
  return {
    move(event) {
      hasMoved ||= Math.abs(event.clientX - press.clientX) > slack
      if (hasMoved || !isGrabbed) follow(event, isGrabbed ? away : 0, isStepped ? takeReached : takeNearest)
    },
    end(how) {
      if (how === 'released' && !hasMoved && isOnTrack) follow(press, 0, takeNearest)
      bar.style.removeProperty(PACE)
      pull(0)
      onHold(undefined)
      const isChanged = last[grip] !== values[grip]
      if (isChanged && how === 'released') onSettle(last)
      else if (isChanged) onSlide(values)
    },
  }
}

function createPull(bar: HTMLElement, limit: number): (over: number) => void {
  const width = bar.offsetWidth
  return (over) => {
    if (over === 0) {
      bar.style.removeProperty('scale')
      return
    }
    bar.style.transformOrigin = over > 0 ? 'left' : 'right'
    bar.style.scale = `${1 + pullBeyond(Math.abs(over), limit) / width} 1`
  }
}
