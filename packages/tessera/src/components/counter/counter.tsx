'use client'

import { useLayoutEffect, useRef, useState, type ComponentProps } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import { columnsOf, rollDigits, type Way } from './counter-roll'

// ── Types ─────────────────────────────────────────────────────────────────────

export type CounterProps = Unstyled<ComponentProps<'span'>, 'children'> & {
  readonly value: number
  readonly format?: (value: number) => string
}

type Roll = { readonly value: number; readonly text: string; readonly before: string; readonly way: Way; readonly turn: number }

// ── Counter ───────────────────────────────────────────────────────────────────

export function Counter({ value, format, ref, ...props }: CounterProps) {
  const text = format ? format(value) : String(value)
  const root = useRef<HTMLSpanElement>(null)
  const [roll, setRoll] = useState<Roll>({ value, text, before: text, way: 1, turn: 0 })
  if (roll.text !== text) setRoll({ value, text, before: roll.text, way: value < roll.value ? -1 : 1, turn: roll.turn + 1 })

  useLayoutEffect(() => {
    if (root.current && roll.turn > 0) rollDigits(root.current, roll.way)
  }, [roll])

  return (
    <span {...props} ref={composeRefs(ref, root)} data-component="counter" data-recipe="counter">
      <span data-slot="text">{roll.text}</span>
      <span data-slot="digits" aria-hidden="true">
        {columnsOf(roll.text, roll.before).map(({ place, now, was }) => (
          <span key={place} data-slot="digit">
            {was === undefined ? now : <span key={`${roll.turn} in`} data-slot="coming">{now}</span>}
            {was !== undefined && <span key={`${roll.turn} out`} data-slot="leaving">{was}</span>}
          </span>
        ))}
      </span>
    </span>
  )
}
