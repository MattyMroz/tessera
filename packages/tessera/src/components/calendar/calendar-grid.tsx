'use client'

import { useLayoutEffect, useRef, type SyntheticEvent } from 'react'
import { Pill } from '../../blocks/pill/pill'
import { Text } from '../../blocks/text/text'
import { TILE_GROUP, Track } from '../../blocks/track/track'
import { CalendarCell } from './calendar-cell'
import { toSpan, WEEK, type Span } from './calendar-days'
import { readCell, showPreview } from './calendar-drive'
import { nameWeekdays, type Habits } from './calendar-names'
import type { Sheet } from './calendar-sheet'

type CalendarGridProps = {
  readonly sheet: Sheet
  readonly habits: Habits
  readonly isRange: boolean
  readonly isOff: boolean
  readonly isBlocked: (id: string) => boolean
  readonly span: Span | undefined
  readonly started: string | undefined
  readonly stop: string | undefined
  readonly today: string | undefined
  readonly onChoose: (id: string) => void
}

const BLANK = '\u00a0'

export function CalendarGrid({ sheet, habits, isBlocked, started, stop, onChoose, isRange, ...marks }: CalendarGridProps) {
  const { title, columns, rows } = sheet
  const grid = useRef<HTMLDivElement>(null)
  const pass = ({ target }: SyntheticEvent): void => {
    const id = readCell(target)
    if (started !== undefined && id !== undefined) showPreview(grid.current, toSpan(started, id))
  }
  const choose = ({ target }: SyntheticEvent): void => {
    const id = readCell(target)
    if (id !== undefined) onChoose(id)
  }

  useLayoutEffect(() => {
    if (started === undefined) showPreview(grid.current, undefined)
  }, [started])

  return (
    <Track
      key={title}
      ref={grid}
      look="none"
      columns={columns}
      share={columns === WEEK ? 'content' : 'equal'}
      role="grid"
      aria-label={title}
      aria-multiselectable={isRange ? true : undefined}
      onClick={choose}
      onPointerOver={pass}
      onFocus={pass}
      onPointerLeave={() => showPreview(grid.current, undefined)}
    >
      <Pill look="hover" />
      <Pill look="full" range={isRange} />
      {columns === WEEK ? <Weekdays habits={habits} /> : <BlankRow columns={columns} />}
      {rows.map((row) => (
        <div key={row[0]?.id} {...TILE_GROUP} role="row">
          {row.map((cell) => (
            <CalendarCell key={cell.id} {...cell} {...marks} isStop={cell.id === stop} isBlocked={isBlocked(cell.id)} />
          ))}
        </div>
      ))}
    </Track>
  )
}

function Weekdays({ habits }: { readonly habits: Habits }) {
  return (
    <div {...TILE_GROUP} role="row">
      {nameWeekdays(habits).map(({ text, name }) => (
        <Text key={name} kind="caption" quiet role="columnheader" aria-label={name}>
          {text}
        </Text>
      ))}
    </div>
  )
}

function BlankRow({ columns }: { readonly columns: number }) {
  return (
    <div {...TILE_GROUP} aria-hidden="true">
      {Array.from({ length: columns }, (_, column) => (
        <Text key={column} kind="caption">
          {BLANK}
        </Text>
      ))}
    </div>
  )
}
