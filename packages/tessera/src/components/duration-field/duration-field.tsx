'use client'

import { Field as BaseField } from '@base-ui/react/field'
import Minus from 'lucide-react/icons/minus'
import Plus from 'lucide-react/icons/plus'
import { useLayoutEffect, useRef, useState, type ChangeEvent, type ClipboardEvent, type ComponentProps, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { watchPresses } from '../../behavior/press'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { latinDigits, stepOf, typeDigit, type Limits } from '../date-field/date-field-parts'
import type { StepLabels } from '../number-field/number-field'
import { connectScrub } from '../number-field/number-field-scrub'
import { ToggleGroup, ToggleGroupItem } from '../toggle-group/toggle-group'
import {
  inUnitOrder,
  keysLike,
  longestOf,
  readDuration,
  roomFor,
  splitDuration,
  spokenPart,
  stepSize,
  unitLabel,
  unitSign,
  USUAL_STEP,
  withPart,
  within,
  writeDuration,
  writePart,
  type DurationPart,
  type DurationUnit,
} from './duration-field-parts'

export type { DurationUnit } from './duration-field-parts'

// ── Types ─────────────────────────────────────────────────────────────────────

export const DURATION_FIELD_VARIANTS = ['field', 'stepper'] as const

export type DurationFieldVariant = (typeof DURATION_FIELD_VARIANTS)[number]

type ControlProps = Pick<Unstyled<BaseField.Control.Props>, 'id' | 'name' | 'required' | 'readOnly' | 'disabled' | 'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'>

type Look = { readonly variant?: 'field'; readonly stepLabels?: undefined; readonly step?: undefined } | { readonly variant: 'stepper'; readonly stepLabels: StepLabels; readonly step?: number }

type Shortcuts = { readonly presets?: undefined; readonly presetsLabel?: undefined } | { readonly presets: readonly number[]; readonly presetsLabel: string }

export type DurationFieldProps = ControlProps &
  Look &
  Shortcuts & {
    readonly value?: number
    readonly defaultValue?: number
    readonly onValueChange?: (seconds: number) => void
    readonly locale: string
    readonly units?: readonly DurationUnit[]
    readonly min?: number
    readonly max?: number
    readonly size?: Choices['size']
  }

type InputProps = Unstyled<ComponentProps<'input'>>

type BoxProps = {
  readonly input: InputProps
  readonly disabled: boolean
  readonly total: number
  readonly units: readonly DurationUnit[]
  readonly limits: Limits
  readonly locale: string
  readonly step: number
  readonly stepLabels: StepLabels | undefined
  readonly onTotal: (total: number) => void
}

type StepProps = { readonly way: 1 | -1; readonly label: string; readonly spent: boolean; readonly onStep: (steps: number) => void; readonly children: ReactNode }

const CLOCK: readonly DurationUnit[] = ['hour', 'minute']
const SMALLER = { xs: 'xs', sm: 'xs', md: 'sm', lg: 'sm', xl: 'md' } as const satisfies Record<Choices['size'], Choices['size']>
const PART = "[role='spinbutton']"
const WHOLE = { min: undefined, max: undefined, step: 1, filled: false } as const

// ── Steps ─────────────────────────────────────────────────────────────────────

function nothing(): void {
  return undefined
}

function Step({ way, label, spent, onStep, children }: StepProps) {
  const place = useRef<HTMLSpanElement>(null)
  const latest = useRef(onStep)

  useLayoutEffect(() => {
    latest.current = onStep
  })

  useLayoutEffect(() => {
    if (!place.current) return
    const step = (steps: number): number => {
      latest.current(steps)
      return steps
    }
    return connectScrub(place.current, { scale: () => WHOLE, value: () => 0, onInput: nothing, onCommit: nothing, onHold: nothing, onStepped: nothing, onStep: step })
  }, [])

  return (
    <span ref={place} data-slot="end">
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
        data-variant="raised"
      >
        <span data-slot="icon">{children}</span>
      </button>
    </span>
  )
}

// ── Box ───────────────────────────────────────────────────────────────────────

function neighbour(part: HTMLElement, by: -1 | 1): HTMLElement | undefined {
  const parts = [...(part.closest("[data-slot='field']")?.querySelectorAll<HTMLElement>(PART) ?? [])]
  return parts[parts.indexOf(part) + by]
}

function staysInside({ currentTarget, relatedTarget }: FocusEvent<HTMLElement>): boolean {
  return relatedTarget instanceof Node && currentTarget.contains(relatedTarget)
}

function Box({ input, disabled, total, units, limits, locale, step, stepLabels, onTotal }: BoxProps) {
  const { ref, id, onFocus, onBlur, required, readOnly, 'aria-label': label, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...wired } = input
  const { container, pill } = usePill({ axis: 'x', items: PART, focus: true })
  const box = useRef<HTMLDivElement>(null)
  const proxy = useRef<HTMLInputElement>(null)
  const buffer = useRef('')
  const parts = splitDuration(total, units, limits.max)
  const [first] = parts
  const locked = disabled || readOnly === true
  const longest = { min: 0, max: limits.max }

  const stepBy = (steps: number): void => onTotal(within(total + steps * step, limits))

  const type = (event: ChangeEvent<HTMLInputElement>, part: DurationPart): void => {
    const { currentTarget, nativeEvent } = event
    const written = nativeEvent instanceof InputEvent ? nativeEvent.data : currentTarget.value
    const [digit] = /\d/.exec(latinDigits(written ?? '')) ?? []
    if (written === null) {
      buffer.current = ''
      onTotal(within(withPart(total, part, 0), longest))
    } else if (digit !== undefined) {
      const { text, value, full } = typeDigit(keysLike(part).digits, buffer.current, digit, { min: 0, max: part.max })
      buffer.current = text
      onTotal(within(withPart(total, part, value ?? 0), longest))
      if (full) neighbour(currentTarget, 1)?.focus()
    } else if (buffer.current !== '') neighbour(currentTarget, 1)?.focus()
  }

  const press = (event: KeyboardEvent<HTMLInputElement>, part: DurationPart): void => {
    const { key, currentTarget } = event
    if (event.ctrlKey || event.metaKey || event.altKey) return
    const by = stepOf(keysLike(part).step, key)
    if (key === 'ArrowLeft' || key === 'ArrowRight') neighbour(currentTarget, (key === 'ArrowRight') === currentTarget.matches(':dir(ltr)') ? 1 : -1)?.focus()
    else if (readOnly) return
    else if (by !== 0) onTotal(within(withPart(total, part, part.value + by), limits))
    else if (key === 'Home' || key === 'End') onTotal(key === 'Home' ? limits.min : limits.max)
    else if (key === 'Backspace' && part.value === 0) neighbour(currentTarget, -1)?.focus()
    else return
    buffer.current = ''
    event.preventDefault()
  }

  const copy = (event: ClipboardEvent<HTMLElement>): void => {
    event.preventDefault()
    event.clipboardData.setData('text', writeDuration(total, units, locale))
  }
  const paste = (event: ClipboardEvent<HTMLElement>): void => {
    event.preventDefault()
    const read = readDuration(event.clipboardData.getData('text'), units)
    if (!readOnly && read !== null) onTotal(within(read, limits))
  }

  const enter = (event: FocusEvent<HTMLElement>): void => {
    if (!staysInside(event) && proxy.current) onFocus?.({ ...event, currentTarget: proxy.current, target: proxy.current })
  }
  const leave = (event: FocusEvent<HTMLElement>): void => {
    buffer.current = ''
    if (staysInside(event) || !proxy.current) return
    onTotal(within(total, limits))
    onBlur?.({ ...event, currentTarget: proxy.current, target: proxy.current })
  }
  const point = (event: MouseEvent<HTMLElement>): void => {
    if (disabled || event.button !== 0 || !(event.target instanceof Element) || event.target.closest('button')) return
    event.preventDefault()
    const near = event.target.closest("[data-slot='part']") ?? event.target.closest("[data-slot='unit']")?.previousElementSibling
    const part = near?.querySelector<HTMLElement>(PART) ?? event.currentTarget.querySelector<HTMLElement>(PART)
    part?.focus()
  }

  return (
    <div
      ref={box}
      role="group"
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onFocus={enter}
      onBlur={leave}
      onMouseDown={point}
      data-slot="field"
      data-recipe="control"
      data-variant="field"
      data-focus="outer"
    >
      {stepLabels && (
        <Step way={-1} label={stepLabels[0]} spent={locked || total <= limits.min} onStep={stepBy}>
          <Minus />
        </Step>
      )}
      <span data-slot="viewport" data-recipe="date-field">
        <span ref={container} onCopy={copy} onPaste={paste} data-slot="parts">
          <Pill variant="hover" pill={pill} />
          {parts.map((part, index) => (
            <span key={part.unit} data-slot="pair">
              <span data-slot="part">
                <input
                  id={index === 0 ? id : undefined}
                  type="text"
                  role="spinbutton"
                  inputMode="numeric"
                  autoComplete="off"
                  spellCheck={false}
                  aria-label={unitLabel(part.unit, locale)}
                  aria-valuenow={part.value}
                  aria-valuemin={0}
                  aria-valuemax={part.max}
                  aria-valuetext={spokenPart(part, locale)}
                  aria-required={required}
                  aria-invalid={invalid}
                  disabled={disabled}
                  readOnly={readOnly}
                  value={writePart(part, index > 0)}
                  onChange={(event) => type(event, part)}
                  onKeyDown={(event) => press(event, part)}
                  data-slot="input"
                />
                <span data-slot="room" aria-hidden="true">
                  {roomFor(writePart(part, index > 0))}
                </span>
              </span>
              <span data-slot="unit" aria-hidden="true">
                {unitSign(part, locale)}
              </span>
            </span>
          ))}
          {first && !stepLabels && (
            <span data-slot="room" aria-hidden="true">
              {roomFor(String(first.max)).slice(writePart(first, false).length)}
            </span>
          )}
        </span>
      </span>
      <input
        {...wired}
        ref={composeRefs(ref, proxy)}
        type="text"
        readOnly
        tabIndex={-1}
        aria-hidden="true"
        aria-invalid={invalid}
        disabled={disabled}
        onFocus={() => box.current?.querySelector<HTMLElement>(PART)?.focus()}
        data-slot="input"
        data-duration-field="value"
      />
      {stepLabels && (
        <Step way={1} label={stepLabels[1]} spent={locked || total >= limits.max} onStep={stepBy}>
          <Plus />
        </Step>
      )}
    </div>
  )
}

// ── Field ─────────────────────────────────────────────────────────────────────

export function DurationField({ value, defaultValue, onValueChange, locale, units, min, max, step, variant, stepLabels, presets, presetsLabel, size, ...control }: DurationFieldProps) {
  const [own, setOwn] = useState(defaultValue ?? min ?? 0)
  const shown = inUnitOrder(units ?? CLOCK)
  const limits = { min: min ?? 0, max: max ?? longestOf(shown) }
  const total = value ?? own

  const change = (next: number): void => {
    if (next === total) return
    setOwn(next)
    onValueChange?.(next)
  }

  return (
    <div data-component="duration-field" data-recipe="duration-field" data-variant={variant ?? 'field'} data-size={size}>
      <BaseField.Control
        {...control}
        value={String(total)}
        render={(input, { disabled }) => (
          <Box input={input} disabled={disabled} total={total} units={shown} limits={limits} locale={locale} step={stepSize(step ?? USUAL_STEP, shown)} stepLabels={stepLabels} onTotal={change} />
        )}
      />
      {presets && (
        <ToggleGroup aria-label={presetsLabel} size={SMALLER[size ?? 'lg']} value={String(total)} onValueChange={(next) => change(Number(next))}>
          {presets.map((preset) => (
            <ToggleGroupItem key={preset} value={String(preset)} disabled={control.disabled === true || control.readOnly === true}>
              {writeDuration(preset, shown, locale)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
    </div>
  )
}
