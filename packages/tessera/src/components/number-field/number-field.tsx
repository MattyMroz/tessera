'use client'

import { Field as BaseField } from '@base-ui/react/field'
import ChevronDown from 'lucide-react/icons/chevron-down'
import ChevronUp from 'lucide-react/icons/chevron-up'
import Minus from 'lucide-react/icons/minus'
import Plus from 'lucide-react/icons/plus'
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { watchPresses } from '../../behavior/press'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { connectScrub } from './number-field-scrub'
import { isSpaced, keySteps, lettersOf, settle, shareOf, spokenText, textOf, typedValue, type Scale } from './number-field-values'

// ── Types ─────────────────────────────────────────────────────────────────────

export const NUMBER_FIELD_VARIANTS = ['field', 'inline', 'stepper', 'arrows', 'counter'] as const

export type NumberFieldVariant = (typeof NUMBER_FIELD_VARIANTS)[number]

export type StepLabels = readonly [less: string, more: string]

type OwnKeys = 'size' | 'type' | 'role' | 'children' | 'value' | 'defaultValue' | 'onValueChange' | 'onChange' | 'min' | 'max' | 'step' | 'inputMode'

type InputProps = Unstyled<BaseField.Control.Props, OwnKeys>

type Bounds =
  | { readonly min?: number; readonly max?: number; readonly fill?: false }
  | { readonly min: number; readonly max: number; readonly fill: true }

type Look =
  | { readonly variant?: 'field' | 'inline'; readonly stepLabels?: undefined }
  | { readonly variant: 'stepper' | 'arrows' | 'counter'; readonly stepLabels: StepLabels; readonly fill?: false }

type FocusEvent = Parameters<NonNullable<InputProps['onFocus']>>[0]

type KeyEvent = Parameters<NonNullable<InputProps['onKeyDown']>>[0]

export type NumberFieldProps = InputProps &
  Bounds &
  Look & {
    readonly value?: number
    readonly defaultValue?: number
    readonly onValueChange?: (value: number) => void
    readonly onValueCommit?: (value: number) => void
    readonly step?: number
    readonly start?: ReactNode
    readonly unit?: string
    readonly align?: 'start' | 'end'
    readonly size?: Choices['size']
  }

type Latest = {
  readonly scale: Scale
  readonly value: number
  readonly change: (value: number) => void
  readonly stepBy: (steps: number) => number
  readonly report: (value: number) => void
  readonly commit: ((value: number) => void) | undefined
}

type StepProps = {
  readonly way: 1 | -1
  readonly label: string
  readonly spent: boolean
  readonly look: NumberFieldVariant
  readonly onStep: (way: number) => void
  readonly children: ReactNode
}

const STEP_LOOKS = { field: 'ghost', inline: 'ghost', stepper: 'raised', arrows: 'ghost', counter: 'soft' } as const satisfies Record<NumberFieldVariant, string>

// ── Parts ─────────────────────────────────────────────────────────────────────

function slotOf(lead: ReactNode): 'icon' | 'letter' | 'word' {
  if (typeof lead !== 'string') return 'icon'
  return lead.length > 1 ? 'word' : 'letter'
}

function Lead({ children }: { readonly children: ReactNode }) {
  return (
    <span data-slot={slotOf(children)} aria-hidden="true">
      {children}
    </span>
  )
}

function Step({ way, label, spent, look, onStep, children }: StepProps) {
  return (
    <button
      ref={watchPresses}
      type="button"
      tabIndex={-1}
      aria-label={label}
      aria-disabled={spent ? true : undefined}
      onClick={(event) => {
        if (event.detail === 0 && !spent) onStep(way)
      }}
      data-slot="step"
      data-step={way}
      data-recipe="control"
      data-variant={STEP_LOOKS[look]}
    >
      <span data-slot="icon">{children}</span>
    </button>
  )
}

// ── Field ─────────────────────────────────────────────────────────────────────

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
  stepLabels,
  align,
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
  const look = variant ?? 'field'
  const current = value ?? own
  const scale: Scale = { min, max, step: step ?? 1, filled: fill ?? false }
  const shown = textOf(current, scale)

  const change = (next: number): void => {
    if (next === current) return
    setOwn(next)
    onValueChange?.(next)
  }

  const report = (next: number): void => {
    if (next === reported.current) return
    reported.current = next
    onValueCommit?.(next)
  }

  const stepBy = (steps: number): number => {
    const from = draft === null || draft === shown ? current : (typedValue(draft, scale) ?? current)
    const next = settle(from + steps * scale.step, scale)
    change(next)
    if (draft !== null) setDraft(textOf(next, scale))
    return next
  }

  const latest = useRef<Latest>({ scale, value: current, change, stepBy, report, commit: onValueCommit })

  useLayoutEffect(() => {
    latest.current = { scale, value: current, change, stepBy, report, commit: onValueCommit }
  })

  useLayoutEffect(() => {
    if (!root.current) return
    return connectScrub(root.current, {
      scale: () => latest.current.scale,
      value: () => latest.current.value,
      onInput: (next) => latest.current.change(next),
      onCommit: (next) => latest.current.commit?.(next),
      onHold: () => {
        reported.current = latest.current.value
      },
      onStep: (steps) => latest.current.stepBy(steps),
      onStepped: (next) => latest.current.report(next),
    })
  }, [])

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
    report(stepBy(steps))
  }

  const locked = props.disabled === true || props.readOnly === true
  const press = (way: number): void => {
    reported.current = current
    report(stepBy(way))
  }
  const less = stepLabels && (
    <Step way={-1} label={stepLabels[0]} spent={locked || (min !== undefined && current <= min)} look={look} onStep={press}>
      {look === 'arrows' ? <ChevronDown /> : <Minus />}
    </Step>
  )
  const more = stepLabels && (
    <Step way={1} label={stepLabels[1]} spent={locked || (max !== undefined && current >= max)} look={look} onStep={press}>
      {look === 'arrows' ? <ChevronUp /> : <Plus />}
    </Step>
  )

  return (
    <div ref={root} data-component="number-field" data-recipe="number-field" data-variant={look} data-align={align} data-size={size}>
      {look === 'counter' && less}
      <div data-slot="field" data-recipe="control" data-variant={look === 'inline' || look === 'counter' ? 'inline' : 'field'} data-focus="outer">
        {look === 'stepper' && less}
        {start != null && <Lead>{start}</Lead>}
        {fill === true && <span data-slot="fill" style={{ '--ts-i-value': shareOf(current, scale) } satisfies InstanceValues as CSSProperties} aria-hidden="true" />}
        <BaseField.Control
          autoComplete="off"
          spellCheck={false}
          {...props}
          type="text"
          inputMode={min !== undefined && min >= 0 ? 'decimal' : 'text'}
          size={lettersOf(shown, scale, look === 'counter')}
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
          <span data-slot="unit" data-spaced={isSpaced(unit) ? '' : undefined} aria-hidden="true">
            {unit}
          </span>
        )}
        {look === 'stepper' && more}
        {look === 'arrows' && (
          <span data-slot="arrows">
            {more}
            {less}
          </span>
        )}
      </div>
      {look === 'counter' && more}
    </div>
  )
}
