import { useState, type KeyboardEvent, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { holdDay, monthOf, type Bounds, type Span } from './calendar-days'
import { focusStop } from './calendar-drive'
import type { Habits } from './calendar-names'
import { canTurn, createSheet, dayIn, findStop, holds, moveByKey, NEXT_VIEW, titleOf, turnSheet, type Sheet, type View } from './calendar-sheet'

export type Turn = { readonly title: string; readonly isOff: boolean; readonly onTurn: () => void }

type Shown = { readonly view: View; readonly at?: string | undefined; readonly focused?: string | undefined }

type TurnsInput = { readonly span: Span | undefined; readonly now: string | undefined; readonly habits: Habits; readonly bounds: Bounds }

type Turns = {
  readonly view: View
  readonly sheet: Sheet
  readonly stop: string | undefined
  readonly back: Turn
  readonly ahead: Turn
  readonly zoom: () => void
  readonly stay: (focused: string) => void
  readonly enter: (id: string) => void
  readonly leave: () => void
  readonly step: (event: KeyboardEvent<HTMLElement>) => void
}

const UNKNOWN_DAY = '2000-01-01'

export function useTurns(root: RefObject<HTMLElement | null>, { span, now, habits, bounds }: TurnsInput): Turns {
  const [{ view, at, focused }, show] = useState<Shown>({ view: 'days' })
  const [seen, see] = useState(span?.join())
  const day = at ?? span?.[0] ?? holdDay(now ?? UNKNOWN_DAY, bounds)
  const sheet = createSheet(view, day, habits)
  if (span?.join() !== seen) {
    see(span?.join())
    if (span && !sheet.rows.flat().some(({ id }) => holds(span, id))) show({ view: 'days' })
  }

  const go = (next: Shown): void => {
    flushSync(() => show(next))
    focusStop(root.current)
  }
  const turn = (count: 1 | -1): Turn => {
    const next = turnSheet(view, day, count)
    return { title: titleOf(view, next, habits.locale), isOff: !canTurn(view, day, count, bounds), onTurn: () => show({ view, at: next }) }
  }

  return {
    view,
    sheet,
    stop: findStop(sheet, focused, [...(span ?? []), now, holdDay(day, bounds), day]),
    back: turn(-1),
    ahead: turn(1),
    zoom: () => show({ view: NEXT_VIEW[view], at: day }),
    stay: (id) => show({ view, at: day, focused: id }),
    enter: (id) => go(view === 'months' ? { view: 'days', at: dayIn(id) } : { view: 'months', at: dayIn(`${id}${monthOf(day).slice(id.length)}`) }),
    leave: () => go({ view: 'days', at: day }),
    step: (event) => {
      if (!(event.target instanceof HTMLButtonElement)) return
      const ahead = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1
      const next = moveByKey(view, dayIn(event.target.value), event, habits.weekStart, ahead)
      if (next === undefined) return
      event.preventDefault()
      const held = holdDay(next, bounds)
      go({ view, at: held, focused: held })
    },
  }
}
