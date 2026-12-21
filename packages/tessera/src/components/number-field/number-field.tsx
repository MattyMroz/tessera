'use client'

import { Field as BaseField } from '@base-ui/react/field'
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { connectScrub, keySteps, lettersOf, settle, shareOf, spokenText, textOf, typedValue, type Scale } from './number-field-scrub'

// ── Types ─────────────────────────────────────────────────────────────────────

export const NUMBER_FIELD_VARIANTS = ['field', 'inline'] as const

export type NumberFieldVariant = (typeof NUMBER_FIELD_VARIANTS)[number]

type ControlProps = BaseField.Control.Props

type OwnKeys = 'size' | 'type' | 'role' | 'children' | 'value' | 'defaultValue' | 'onValueChange' | 'onChange' | 'min' | 'max' | 'step' | 'inputMode'

type Bounds =
  | { readonly min?: number; readonly max?: number; readonly fill?: false }
  | { readonly min: number; readonly max: number; readonly fill: true }

type FocusEvent = Parameters<NonNullable<ControlProps['onFocus']>>[0]

type KeyEvent = Parameters<NonNullable<ControlProps['onKeyDown']>>[0]

export type NumberFieldProps = Unstyled<ControlProps, OwnKeys> &
  Bounds & {
    readonly value?: number
    readonly defaultValue?: number
    readonly onValueChange?: (value: number) => void
    readonly onValueCommit?: (value: number) => void
    readonly step?: number
    readonly start?: ReactNode
    readonly unit?: string
    readonly variant?: NumberFieldVariant
    readonly size?: Choices['size']
  }

type Latest = {
  readonly scale: Scale
  readonly value: number
  readonly change: (value: number) => void
  readonly commit: ((value: number) => void) | undefined
}

// ── Field ─────────────────────────────────────────────────────────────────────

function Lead({ children }: { readonly children: ReactNode }) {
  return (
    <span data-slot={typeof children === 'string' ? 'letter' : 'icon'} aria-hidden="true">
      {children}
    </span>
  )
}

export function NumberField({
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min,
  max,
  step,
  start,
  unit,
  fill,
  variant,
  size,
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: NumberFieldProps) {
  const root = useRef<HTMLDivElement>(null)
  const before = useRef(0)
  const reported = useRef(0)
  const cancelled = useRef(false)
  const [own, setOwn] = useState(defaultValue ?? min ?? 0)
  const [draft, setDraft] = useState<string | null>(null)
  const current = value ?? own
  const scale: Scale = { min, max, step: step ?? 1, filled: fill ?? false }
  const shown = textOf(current, scale)

  const change = (next: number): void => {
    if (next === current) return
    setOwn(next)
    onValueChange?.(next)
  }

  const latest = useRef<Latest>({ scale, value: current, change, commit: onValueCommit })

  useLayoutEffect(() => {
    latest.current = { scale, value: current, change, commit: onValueCommit }
  })

  useLayoutEffect(() => {
    if (!root.current) return
    return connectScrub(root.current, {
      scale: () => latest.current.scale,
      value: () => latest.current.value,
      onInput: (next) => latest.current.change(next),
      onCommit: (next) => latest.current.commit?.(next),
    })
  }, [])

  const report = (next: number): void => {
    if (next === reported.current) return
    reported.current = next
    onValueCommit?.(next)
  }

  const begin = (event: FocusEvent): void => {
    onFocus?.(event)
    before.current = current
    reported.current = current
    setDraft(shown)
  }

  const finish = (event: FocusEvent): void => {
    onBlur?.(event)
    const typed = cancelled.current || draft === null || draft === shown ? null : typedValue(draft, scale)
    cancelled.current = false
    setDraft(null)
    if (typed === null) return
    change(typed)
    report(typed)
  }

  const keys = (event: KeyEvent): void => {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Enter') event.currentTarget.blur()
    if (event.key === 'Escape') {
      event.stopPropagation()
      change(before.current)
      report(before.current)
      cancelled.current = true
      event.currentTarget.blur()
    }
    const steps = keySteps(event.key, event.shiftKey)
    if (steps === 0 || event.currentTarget.readOnly) return
    event.preventDefault()
    const from = draft === null || draft === shown ? current : (typedValue(draft, scale) ?? current)
    const next = settle(from + steps * scale.step, scale)
    change(next)
    report(next)
    setDraft(textOf(next, scale))
  }

  return (
    <div ref={root} data-component="number-field" data-recipe="number-field" data-size={size}>
      <div data-recipe="control" data-variant={variant ?? 'field'} data-focus="outer">
        {start != null && <Lead>{start}</Lead>}
        {fill === true && <span data-slot="fill" style={{ '--ts-i-value': shareOf(current, scale) } satisfies InstanceValues as CSSProperties} aria-hidden="true" />}
        <BaseField.Control
          autoComplete="off"
          spellCheck={false}
          {...props}
          type="text"
          inputMode={min !== undefined && min >= 0 ? 'decimal' : 'text'}
          size={lettersOf(shown, scale)}
          role="spinbutton"
          aria-valuenow={current}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuetext={spokenText(shown, unit)}
          value={draft ?? shown}
          onChange={(event) => setDraft(event.currentTarget.value)}
          onFocus={begin}
          onBlur={finish}
          onKeyDown={keys}
          data-slot="input"
        />
        {unit !== undefined && (
          <span data-slot="unit" aria-hidden="true">
            {unit}
          </span>
        )}
      </div>
    </div>
  )
}
