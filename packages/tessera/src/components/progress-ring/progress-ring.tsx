'use client'

import { Progress as BaseProgress } from '@base-ui/react/progress'
import { useState, type CSSProperties, type ReactNode } from 'react'
import type { InstanceValues } from '../../parts/instance'
import { fractionOf } from '../../parts/range'
import type { Tone } from '../../parts/tone'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const PROGRESS_RING_LAYOUTS = ['bare', 'inside'] as const

export type ProgressRingLayout = (typeof PROGRESS_RING_LAYOUTS)[number]

type Naming =
  | { readonly 'aria-label': string; readonly 'aria-labelledby'?: undefined }
  | { readonly 'aria-label'?: undefined; readonly 'aria-labelledby': string }

type Middle = { readonly layout?: 'bare'; readonly icon?: ReactNode } | { readonly layout: 'inside'; readonly icon?: undefined }

type BaseProps = Unstyled<
  BaseProgress.Root.Props,
  'children' | 'value' | 'min' | 'max' | 'format' | 'locale' | 'getAriaValueText' | 'aria-valuetext' | 'aria-label' | 'aria-labelledby'
>

export type ProgressRingProps = Naming &
  Middle &
  BaseProps & {
    readonly value: number | null
    readonly max: number
    readonly format?: (value: number) => string
    readonly tone?: Tone
    readonly size?: Choices['size']
  }

type Circle = {
  readonly box: string
  readonly center: string
  readonly radius: string
  readonly start: string
  readonly reach: string
  readonly quarter: string
}

type Arcs = { readonly drawn: readonly [even: number, odd: number]; readonly shown: 0 | 1; readonly grows: boolean }

// ── Circles ───────────────────────────────────────────────────────────────────

const ALONE: Circle = {
  box: '0 0 8 8',
  center: '4',
  radius: '3.5',
  start: 'M4 .5a3.5 3.5 0 1 1 -1.4902 .3331',
  reach: '.93',
  quarter: 'M4 .5a3.5 3.5 0 0 1 3.5 3.5',
}

const AROUND: Circle = {
  box: '0 0 16 16',
  center: '8',
  radius: '7.5',
  start: 'M8 .5a7.5 7.5 0 1 1 -1.6361 .1806',
  reach: '.965',
  quarter: 'M8 .5a7.5 7.5 0 0 1 7.5 7.5',
}

function Whole({ circle }: { readonly circle: Circle }) {
  return (
    <svg viewBox={circle.box} fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <circle cx={circle.center} cy={circle.center} r={circle.radius} pathLength={1} />
    </svg>
  )
}

function Arc({ circle, share }: { readonly circle: Circle; readonly share: number }) {
  if (share === 1) return <Whole circle={circle} />
  return (
    <svg viewBox={circle.box} fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path d={circle.start} pathLength={circle.reach} />
    </svg>
  )
}

function Quarter({ circle }: { readonly circle: Circle }) {
  return (
    <svg viewBox={circle.box} fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path d={circle.quarter} />
    </svg>
  )
}

// ── Ring ──────────────────────────────────────────────────────────────────────

function shareOf(value: number, max: number): number {
  return fractionOf(value, { min: 0, max, step: 1 }) || 0
}

function drawn({ drawn: [even, odd], shown }: Arcs, share: number): Arcs {
  if (shown === 0) return { drawn: [even, share], shown: 1, grows: share > even }
  return { drawn: [share, odd], shown: 0, grows: share > odd }
}

export function ProgressRing({ value, max, format, layout, icon, tone, size, ...props }: ProgressRingProps) {
  const share = value === null ? 0 : shareOf(value, max)
  const [arcs, setArcs] = useState<Arcs>({ drawn: [share, share], shown: 0, grows: true })
  if (arcs.drawn[arcs.shown] !== share) setArcs(drawn(arcs, share))
  const circle = layout === 'inside' ? AROUND : ALONE
  const text = value === null ? undefined : (format ?? String)(value)

  return (
    <BaseProgress.Root
      {...props}
      render={<span />}
      value={value}
      max={max}
      aria-valuetext={text}
      data-component="progress-ring"
      data-recipe="progress-ring"
      data-layout={layout ?? 'bare'}
      data-tone={tone}
      data-size={size}
      data-grows={arcs.grows ? '' : undefined}
    >
      <span data-slot="track">
        <Whole circle={circle} />
      </span>
      {value === null ? (
        <span data-slot="turn">
          <span data-slot="mark">
            <Quarter circle={circle} />
          </span>
        </span>
      ) : (
        arcs.drawn.map((arc, index) => (
          <span
            key={index}
            data-slot="arc"
            data-shown={index === arcs.shown && arc > 0 ? '' : undefined}
            style={{ '--ts-i-value': arc } satisfies InstanceValues as CSSProperties}
          >
            <Arc circle={circle} share={arc} />
          </span>
        ))
      )}
      {icon != null && <span data-slot="icon">{icon}</span>}
      {layout === 'inside' && text !== undefined && <span data-slot="label">{text}</span>}
    </BaseProgress.Root>
  )
}
