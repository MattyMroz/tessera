'use client'

import { Progress as BaseProgress } from '@base-ui/react/progress'
import { useId, type CSSProperties, type ReactNode } from 'react'
import type { InstanceValues } from '../../parts/instance'
import { fractionOf } from '../../parts/range'
import type { Tone } from '../../parts/tone'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const PROGRESS_LAYOUTS = ['above', 'beside'] as const

export type ProgressLayout = (typeof PROGRESS_LAYOUTS)[number]

type Naming =
  | { readonly label: ReactNode; readonly layout?: ProgressLayout; readonly 'aria-label'?: undefined; readonly 'aria-labelledby'?: undefined }
  | { readonly label?: undefined; readonly layout?: undefined; readonly 'aria-label': string; readonly 'aria-labelledby'?: undefined }
  | { readonly label?: undefined; readonly layout?: undefined; readonly 'aria-label'?: undefined; readonly 'aria-labelledby': string }

type BaseProps = Unstyled<
  BaseProgress.Root.Props,
  'children' | 'value' | 'min' | 'max' | 'format' | 'locale' | 'getAriaValueText' | 'aria-valuetext' | 'aria-label' | 'aria-labelledby'
>

export type ProgressProps = Naming &
  BaseProps & {
    readonly value: number | null
    readonly max: number
    readonly segments?: number
    readonly format?: (value: number) => string
    readonly tone?: Tone
    readonly size?: Choices['size']
  }

// ── Tracks ────────────────────────────────────────────────────────────────────

function shareOf(value: number, max: number): number {
  return fractionOf(value, { min: 0, max, step: 1 }) || 0
}

function Track({ share }: { readonly share: number | null }) {
  return (
    <span data-slot="track">
      {share === null ? (
        <span data-slot="light">
          <span data-slot="beam">
            <span data-slot="bar" />
          </span>
        </span>
      ) : (
        <span data-slot="lane" style={{ '--ts-i-value': share } satisfies InstanceValues as CSSProperties}>
          <span data-slot="bar" />
          <span data-slot="cap" />
        </span>
      )}
    </span>
  )
}

// ── Progress ──────────────────────────────────────────────────────────────────

export function Progress({ value, max, segments, format, label, layout, tone, size, 'aria-labelledby': labelledBy, ...props }: ProgressProps) {
  const id = useId()
  const text = value === null ? undefined : (format ?? String)(value)
  const count = value === null ? 1 : (segments ?? 1)
  return (
    <BaseProgress.Root
      {...props}
      value={value}
      max={max}
      aria-labelledby={label == null ? labelledBy : id}
      aria-valuetext={text}
      data-component="progress"
      data-recipe="progress"
      data-layout={label == null ? undefined : (layout ?? 'above')}
      data-tone={tone}
      data-size={size}
    >
      {label != null && (
        <span id={id} data-slot="label" data-recipe="text" data-variant="label">
          {label}
        </span>
      )}
      <span data-slot="tracks">
        {Array.from({ length: count }, (_, index) => (
          <Track key={index} share={value === null ? null : Math.min(1, Math.max(0, shareOf(value, max) * count - index))} />
        ))}
      </span>
      {label != null && text !== undefined && (
        <span data-slot="value" data-recipe="text" data-variant="value">
          {text}
        </span>
      )}
    </BaseProgress.Root>
  )
}
