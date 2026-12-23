'use client'

import { useRef, type KeyboardEvent } from 'react'
import { useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { useToday } from './calendar-drive'
import { CalendarForm } from './calendar-form'
import { CalendarGrid } from './calendar-grid'
import { CalendarHead } from './calendar-head'
import { readHabits } from './calendar-names'
import { isBeyond } from './calendar-sheet'
import { useTurns } from './calendar-turns'
import { useCalendarValue, type CalendarValues } from './calendar-value'

export type { CalendarSpan } from './calendar-value'

type CalendarOwn = CalendarValues & {
  readonly label: string
  readonly locale: string
  readonly min?: string | undefined
  readonly max?: string | undefined
  readonly isDisabled?: ((day: string) => boolean) | undefined
  readonly today?: string | undefined
  readonly name?: string | undefined
  readonly disabled?: boolean | undefined
  readonly children?: undefined
}

export type CalendarProps = NativeProps<'div', CalendarOwn>

export function Calendar(props: CalendarProps) {
  const { native, isRange, span, started, choose, cancel, reset } = useCalendarValue(props)
  const { label, locale, min, max, isDisabled, today, name, disabled, ...rest } = native
  const root = useRef<HTMLDivElement>(null)
  const isOff = useOff(disabled)
  const now = useToday(today)
  const [habits, bounds] = [readHabits(locale), { min, max }]
  const shown = started === undefined ? span : ([started, started] as const)
  const { view, sheet, stop, back, ahead, zoom, stay, enter, leave, step } = useTurns(root, { span: shown, now, habits, bounds })
  const isFar = view !== 'days'

  const pick = (id: string): void => {
    if (isFar) return enter(id)
    stay(id)
    choose(id)
  }
  const press = (event: KeyboardEvent<HTMLElement>): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key !== 'Escape') return step(event)
    if (!isFar && started === undefined) return
    event.stopPropagation()
    if (isFar) leave()
    else cancel()
  }

  return (
    <Group {...rest} {...BARE} ref={root} role="group" aria-label={label} onKeyDown={press}>
      <Group columns={['fill']} gap="seam">
        <CalendarHead title={sheet.title} isFar={isFar} isOff={isOff} back={back} ahead={ahead} onZoom={zoom} />
        <CalendarGrid
          sheet={sheet}
          habits={habits}
          isRange={isRange}
          isOff={isOff}
          isBlocked={(id) => isBeyond(id, bounds) || (!isFar && isDisabled?.(id) === true)}
          span={shown}
          started={started}
          stop={stop}
          today={now}
          onChoose={pick}
        />
      </Group>
      {name !== undefined && <CalendarForm name={name} span={span} isRange={isRange} isOff={isOff} onReset={reset} />}
    </Group>
  )
}
