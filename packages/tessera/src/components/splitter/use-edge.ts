import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { useControlled } from '../../behavior/controlled'
import { readPillar } from '../../behavior/pillar'
import { holdInRange } from '../../behavior/range'
import { followEdge, readEdge, readWay, takeFocusFrom } from './splitter-drive'
import { findClosed, findTurn, shareOf, takeTurn, type PaneSide, type Way } from './splitter-share'

export type EdgeRules = {
  readonly axis: Way['axis']
  readonly collapse: PaneSide | undefined
  readonly value: number | undefined
  readonly defaultValue: number | undefined
  readonly onValueChange: ((value: number) => void) | undefined
  readonly onValueCommit: ((value: number) => void) | undefined
}

type EdgeState = {
  readonly edge: RefObject<HTMLDivElement | null>
  readonly now: number
  readonly laid: number
  readonly closed: PaneSide | undefined
  readonly answerKey: (event: KeyboardEvent) => void
}

type Turned = Pick<EdgeRules, 'axis' | 'collapse'> & { readonly split: HTMLElement; readonly lastOpen: number | undefined }

const HALF = 0.5
const WHOLE = { min: 0, max: 1 }
const MANY_STEPS = 10

export function useEdge({ axis, collapse, value, defaultValue, onValueChange, onValueCommit }: EdgeRules): EdgeState {
  const edge = useRef<HTMLDivElement>(null)
  const [first] = useState(defaultValue ?? value ?? HALF)
  const [kept, keep] = useControlled(value, first, undefined)
  const [beforeHand, hold] = useState<number>()
  const lastOpen = useRef<number>(undefined)
  const now = holdInRange(kept, WHOLE)
  const laid = beforeHand ?? now
  const closed = findClosed(laid, collapse)

  const write = (next: number): void => {
    if (next === now) return
    keep(next)
    onValueChange?.(next)
    onValueCommit?.(next)
  }
  const reset = useEffectEvent(() => write(first))
  const slide = useEffectEvent((next: number) => {
    hold(laid)
    onValueChange?.(next)
  })
  const leave = useEffectEvent((next: number | undefined) => {
    flushSync(() => {
      hold(undefined)
      if (next === undefined) return beforeHand !== undefined && onValueChange?.(beforeHand)
      keep(next)
      if (value !== undefined && value !== next) onValueChange?.(next)
      onValueCommit?.(next)
    })
  })

  useEffect(() => {
    if (!edge.current) return undefined
    return followEdge(edge.current, { axis, closes: collapse, onSlide: slide, onLeave: leave, onReset: reset })
  }, [axis, collapse])
  useLayoutEffect(() => {
    if (closed && edge.current) takeFocusFrom(edge.current, closed)
    else lastOpen.current = laid
  }, [laid, closed])

  const answerKey = (event: KeyboardEvent): void => {
    const next = edge.current && shareByKey(event, { split: edge.current, axis, collapse, lastOpen: lastOpen.current })
    if (typeof next !== 'number') return
    event.preventDefault()
    write(next)
  }

  return { edge, now, laid, closed, answerKey }
}

function shareByKey({ key, shiftKey, altKey, ctrlKey, metaKey }: KeyboardEvent, { split, axis, collapse, lastOpen }: Turned): number | undefined {
  const turn = findTurn(key, readWay(split, axis))
  if (!turn || (turn === 'fold' && !collapse) || altKey || ctrlKey || metaKey) return undefined
  const { room, place } = readEdge(split, axis, collapse)
  const step = readPillar(split, '--ts-fit-near') * (shiftKey ? MANY_STEPS : 1)
  return shareOf(takeTurn(turn, place, room, step, lastOpen), room)
}
