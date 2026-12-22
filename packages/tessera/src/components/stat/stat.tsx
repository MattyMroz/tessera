'use client'

import ArrowDown from 'lucide-react/icons/arrow-down'
import ArrowUp from 'lucide-react/icons/arrow-up'
import Minus from 'lucide-react/icons/minus'
import type { ComponentProps, ReactNode } from 'react'
import type { Tone } from '../../parts/tone'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Counter } from '../counter/counter'

// ── Types ─────────────────────────────────────────────────────────────────────

export const STAT_WAYS = ['up', 'down', 'same'] as const

export type StatWay = (typeof STAT_WAYS)[number]

export type StatChange = { readonly way: StatWay; readonly text: ReactNode; readonly tone?: Tone }

type Amount = { readonly value: number; readonly empty?: undefined } | { readonly value: null; readonly empty: ReactNode }

export type StatProps = Unstyled<ComponentProps<'dl'>, 'children'> &
  Amount & {
    readonly label: ReactNode
    readonly format?: (value: number) => string
    readonly unit?: ReactNode
    readonly change?: StatChange
    readonly note?: ReactNode
    readonly size?: Choices['size']
  }

const SIGNS: Readonly<Record<StatWay, ReactNode>> = { up: <ArrowUp />, down: <ArrowDown />, same: <Minus /> }

// ── Stat ──────────────────────────────────────────────────────────────────────

export function Stat({ label, value, empty, format, unit, change, note, size, ...props }: StatProps) {
  return (
    <dl {...props} data-component="stat" data-recipe="stat" data-size={size}>
      <dt data-slot="label">{label}</dt>
      <dd data-slot="value">
        <span data-slot="amount" data-empty={value === null || undefined}>
          {value === null ? empty : <Counter value={value} {...(format && { format })} />}
        </span>
        {value !== null && unit != null && <span data-slot="unit">{unit}</span>}
        {change && (
          <span data-slot="change" data-tone={change.tone}>
            <span data-slot="icon" aria-hidden="true">
              {SIGNS[change.way]}
            </span>
            {change.text}
          </span>
        )}
      </dd>
      {note != null && <dd data-slot="note">{note}</dd>}
    </dl>
  )
}
