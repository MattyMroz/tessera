import { useState } from 'react'
import { useControlled } from '../../behavior/controlled'
import { isDay, toSpan, type Span } from './calendar-days'

export type CalendarSpan = Span

type OneDay = {
  readonly range?: false | undefined
  readonly value?: string | null | undefined
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
}

type ManyDays = {
  readonly range: true
  readonly value?: CalendarSpan | null | undefined
  readonly defaultValue?: CalendarSpan | undefined
  readonly onValueChange?: ((value: CalendarSpan) => void) | undefined
}

export type CalendarValues = OneDay | ManyDays

type CalendarState<Props> = {
  readonly native: Omit<Props, keyof OneDay>
  readonly isRange: boolean
  readonly span: Span | undefined
  readonly started: string | undefined
  readonly choose: (day: string) => void
  readonly cancel: () => void
  readonly reset: () => void
}

const BETWEEN = '/'

export function useCalendarValue<Props extends CalendarValues>(props: Props): CalendarState<Props> {
  const { range, value, defaultValue, onValueChange, ...native } = props
  const [started, start] = useState<string>()
  const say = (text: string | null): void => {
    const span = readSpan(text)
    if (!span) return
    if (range) onValueChange?.(span)
    else onValueChange?.(span[0])
  }
  const [kept, keep] = useControlled(value === undefined ? undefined : writeSpan(value), writeSpan(defaultValue), say)
  const choose = (day: string): void => {
    start(range && started === undefined ? day : undefined)
    if (!range) keep(writeSpan(day))
    else if (started !== undefined) keep(writeSpan([started, day]))
  }
  return { native, isRange: range === true, span: readSpan(kept), started, choose, cancel: () => start(undefined), reset: () => keep(writeSpan(defaultValue)) }
}

function writeSpan(value: string | Span | null | undefined): string | null {
  const [from, to] = typeof value === 'string' ? [value, value] : (value ?? [])
  return isDay(from) && isDay(to) ? toSpan(from, to).join(BETWEEN) : null
}

function readSpan(text: string | null): Span | undefined {
  const [from, to] = text?.split(BETWEEN) ?? []
  return from !== undefined && to !== undefined ? [from, to] : undefined
}
