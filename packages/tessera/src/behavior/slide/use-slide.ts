import { useEffect, useEffectEvent, useRef, useState, type RefObject } from 'react'
import { followDrags } from '../drag'
import { readPillar } from '../pillar'
import { toShare, type Range } from '../range'
import { passFocusToGrip } from './focus-grip'
import { holdGrip, readWay, type Held } from './hold-grip'
import { findGrip } from './way'

export type SlideRules = {
  readonly values: readonly number[]
  readonly range: Range
  readonly disabled: boolean
  readonly onSlide: (values: readonly number[]) => void
  readonly onSettle: (values: readonly number[]) => void
}

const FIELD = "[data-block='field']"
const DRAGGED = '[data-drag]'

export function useSlide(track: RefObject<HTMLElement | null>, { values, range, disabled, onSlide, onSettle }: SlideRules): Held | undefined {
  const [held, setHeld] = useState<Held>()
  const lastPressed = useRef(0)
  const slide = useEffectEvent((next: readonly number[]) => onSlide(next))
  const settle = useEffectEvent((next: readonly number[]) => onSettle(next))

  const start = useEffectEvent((press: PointerEvent, bar: HTMLElement, dragged: number | undefined) => {
    const way = disabled ? undefined : readWay(bar)
    if (!way) return undefined
    const isOnTrack = dragged === undefined
    const shares = values.map((value) => toShare(value, range))
    const grip = dragged ?? findGrip(way, shares, press.clientX)
    lastPressed.current = grip
    const answers = { onHold: setHeld, onSlide: (next: readonly number[]) => slide(next), onSettle: (next: readonly number[]) => settle(next) }
    return holdGrip({ press, bar, way, grip, isOnTrack, values, range, ...answers })
  })

  useEffect(() => {
    const bar = track.current
    const field = bar?.closest<HTMLElement>(FIELD)
    if (!bar || !field) return undefined
    const stopTrack = followDrags(bar, (press) => start(press, bar, undefined))
    const startWords = (press: PointerEvent) => {
      const dragged = findDragged(field, press.target)
      return dragged === undefined ? undefined : start(press, bar, dragged)
    }
    const stopWords = followDrags(field, startWords, { slop: () => readPillar(field, '--ts-size-slack') })
    const stopFocus = passFocusToGrip(bar, () => lastPressed.current)
    return () => {
      stopTrack()
      stopWords()
      stopFocus()
    }
  }, [track])

  return held
}

function findDragged(field: HTMLElement, target: EventTarget | null): number | undefined {
  const words = target instanceof Element ? target.closest(DRAGGED) : null
  const place = words ? [...field.querySelectorAll(DRAGGED)].indexOf(words) : -1
  return place < 0 ? undefined : place
}
