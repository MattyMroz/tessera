'use client'

import { Box } from '../../blocks/box/box'
import { flag } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { ring } from '../../blocks/ring/ring'
import { Text } from '../../blocks/text/text'
import type { Span } from './calendar-days'
import { holds, type SheetCell } from './calendar-sheet'

type CalendarCellProps = SheetCell & {
  readonly span: Span | undefined
  readonly today: string | undefined
  readonly isStop: boolean
  readonly isBlocked: boolean
  readonly isOff: boolean
}

export function CalendarCell({ id, text, name, isOutside, span, today, isStop, isBlocked, isOff }: CalendarCellProps) {
  const isChosen = span !== undefined && holds(span, id)
  const isEnd = span?.some((day) => day.startsWith(id)) === true
  const isToday = today?.startsWith(id) === true
  const isQuiet = isOutside && !isChosen && !isBlocked && !isOff
  return (
    <Box
      {...ring(isEnd ? 'around' : 'inside')}
      as="button"
      type="button"
      role="gridcell"
      value={id}
      tabIndex={isStop ? 0 : -1}
      disabled={isOff}
      aria-label={name}
      aria-selected={isChosen}
      aria-current={isToday ? 'date' : undefined}
      aria-disabled={isBlocked ? true : undefined}
      data-chosen={flag(isEnd)}
      data-press=""
      look="ghost"
      corner={isToday && <Mark look="dot" height="dot" />}
    >
      {isQuiet ? <Text quiet>{text}</Text> : text}
    </Box>
  )
}
