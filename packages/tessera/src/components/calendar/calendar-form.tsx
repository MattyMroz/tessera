'use client'

import { useRef } from 'react'
import { useFormReset } from '../../behavior/form-reset'
import type { Span } from './calendar-days'

type CalendarFormProps = {
  readonly name: string
  readonly span: Span | undefined
  readonly isRange: boolean
  readonly isOff: boolean
  readonly onReset: () => void
}

export function CalendarForm({ name, span, isRange, isOff, onReset }: CalendarFormProps) {
  const field = useRef<HTMLInputElement>(null)
  useFormReset(field, onReset)
  const [from, to] = span ?? ['', '']
  return (isRange ? [from, to] : [from]).map((day, end) => (
    <input key={end} ref={end === 0 ? field : undefined} type="hidden" name={name} value={day} disabled={isOff} />
  ))
}
