'use client'

import { Meter as BaseMeter } from '@base-ui/react/meter'
import { useId, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import type { InstanceValues } from '../../parts/instance'
import type { Tone } from '../../parts/tone'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { levelAt, shadeOf, shareOf, sharesOf, type MeterLevel } from './meter-values'

export { LevelField, type LevelFieldProps } from './level-field'
export type { MeterLevel } from './meter-values'

// ── Types ─────────────────────────────────────────────────────────────────────

export const METER_LAYOUTS = ['above', 'inside'] as const

export type MeterLayout = (typeof METER_LAYOUTS)[number]

export type MeterPart = { readonly label: string; readonly value: number; readonly tone?: Tone }

type Naming =
  | {
      readonly label: ReactNode
      readonly layout?: MeterLayout
      readonly levels?: readonly MeterLevel[]
      readonly 'aria-label'?: undefined
      readonly 'aria-labelledby'?: undefined
    }
  | { readonly label?: undefined; readonly layout?: undefined; readonly levels?: undefined; readonly 'aria-label': string; readonly 'aria-labelledby'?: undefined }
  | { readonly label?: undefined; readonly layout?: undefined; readonly levels?: undefined; readonly 'aria-label'?: undefined; readonly 'aria-labelledby': string }

type Amount =
  | { readonly value: number; readonly min?: number; readonly parts?: undefined }
  | { readonly parts: readonly MeterPart[]; readonly min?: undefined; readonly value?: undefined }

export type MeterProps = Unstyled<ComponentProps<'div'>, 'children' | 'aria-label' | 'aria-labelledby' | 'role'> &
  Naming &
  Amount & {
    readonly max: number
    readonly format?: (value: number) => string
    readonly summary?: (value: string, max: string) => string
    readonly tone?: Tone
    readonly size?: Choices['size']
  }

type PartsProps = { readonly parts: readonly MeterPart[]; readonly pointed: number | null; readonly onPoint: (index: number | null) => void }

const ENTRY = "[data-slot='entry']"
const NOTHING: readonly MeterPart[] = []

function sumOf(parts: readonly MeterPart[]): number {
  return parts.reduce((sum, { value }) => sum + value, 0)
}

// ── Tracks ────────────────────────────────────────────────────────────────────

function Bar({ share }: { readonly share: number }) {
  return (
    <span role="presentation" data-slot="track">
      <span data-slot="used" style={{ '--ts-i-value': share } satisfies InstanceValues as CSSProperties} />
      <span data-slot="free" data-started={share > 0 ? '' : undefined} style={{ '--ts-i-value': share } satisfies InstanceValues as CSSProperties} />
    </span>
  )
}

function Bars({ parts, max, pointed, onPoint }: PartsProps & { readonly max: number }) {
  const shares = sharesOf(
    parts.map(({ value }) => value),
    max,
  )
  const used = sumOf(parts)
  return (
    <span data-slot="track" data-parts="" onPointerLeave={() => onPoint(null)}>
      {parts.map(({ label, tone }, index) => {
        const share = shares[index] ?? 0
        if (share === 0) return null
        return (
          <span
            key={label}
            data-slot="part"
            data-meter={tone ?? shadeOf(index)}
            data-faded={pointed === null || pointed === index ? undefined : ''}
            onPointerEnter={() => onPoint(index)}
            style={{ '--ts-i-value': share } satisfies InstanceValues as CSSProperties}
          />
        )
      })}
      {used < max && <span data-slot="rest" onPointerEnter={() => onPoint(null)} style={{ '--ts-i-value': 1 - used / max } satisfies InstanceValues as CSSProperties} />}
    </span>
  )
}

function Legend({ parts, format, pointed, onPoint }: PartsProps & { readonly format: (value: number) => string }) {
  const entries = useRef<HTMLUListElement>(null)
  const { container, pill, select } = usePill({ axis: 'x', items: ENTRY, hover: true })

  useLayoutEffect(() => {
    const entry = pointed === null ? null : entries.current?.children.item(pointed)
    select(entry instanceof HTMLElement ? entry : null, null)
  }, [select, pointed])

  return (
    <div ref={container} data-slot="legend" onPointerLeave={() => onPoint(null)}>
      <Pill variant="hover" pill={pill} />
      <ul ref={entries} data-slot="entries">
        {parts.map(({ label, value, tone }, index) => (
          <li key={label} data-recipe="row" data-slot="entry" onPointerEnter={() => onPoint(index)}>
            <span data-slot="icon">
              <span data-slot="dot" data-meter={tone ?? shadeOf(index)} />
            </span>
            <span data-slot="label">{label}</span>
            <span data-slot="trail">{format(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ── Meter ─────────────────────────────────────────────────────────────────────

export function Meter({
  label,
  layout,
  levels,
  value,
  min,
  max,
  parts,
  format: wanted,
  summary,
  tone,
  size,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  ...props
}: MeterProps) {
  const id = useId()
  const [pointed, setPointed] = useState<number | null>(null)
  const least = min ?? 0
  const total = value ?? sumOf(parts ?? NOTHING)
  const level = levels === undefined ? undefined : levelAt(total, levels)
  const format = wanted ?? String
  const text = summary === undefined ? `${format(total)} / ${format(max)}` : summary(format(total), format(max))

  return (
    <div
      {...props}
      data-component="meter"
      data-recipe="meter"
      data-variant={label == null ? 'bare' : (layout ?? 'above')}
      data-meter={level?.tone ?? tone}
      data-size={size}
    >
      <BaseMeter.Root
        value={total}
        min={least}
        max={max}
        getAriaValueText={() => (level === undefined ? text : `${text}, ${level.label}`)}
        aria-label={ariaLabel}
        aria-labelledby={label == null ? labelledBy : id}
        data-slot="gauge"
      >
        {label != null && (
          <span data-slot="head">
            <span data-slot="title">
              <span id={id} data-slot="label" data-recipe="text" data-variant="label">
                {label}
              </span>
              {level !== undefined && (
                <span data-slot="level" data-recipe="text" data-variant="label">
                  <span data-slot="icon">
                    <span data-slot="dot" />
                  </span>
                  <span data-slot="word">{level.label}</span>
                </span>
              )}
            </span>
            <span data-slot="value" data-recipe="text" data-variant="value">
              {text}
            </span>
          </span>
        )}
        {parts === undefined ? <Bar share={shareOf(total, least, max)} /> : <Bars parts={parts} max={max} pointed={pointed} onPoint={setPointed} />}
      </BaseMeter.Root>
      {parts !== undefined && <Legend parts={parts} format={format} pointed={pointed} onPoint={setPointed} />}
    </div>
  )
}
