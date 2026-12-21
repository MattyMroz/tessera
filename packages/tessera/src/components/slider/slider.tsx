'use client'

import {
  Fragment,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { InstanceValues } from '../../parts/instance'
import { fractionOf, isStepped, nearestValue, numberIn, onlyDigitsChange, splitNumber, stopsOf, widestValues, type Range } from '../../parts/range'
import type { Choices } from '../../theme/theme'
import { driveSlider, scrubValue, swapText, type SliderDrive } from './slider-drive'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SLIDER_LAYOUTS = ['above', 'inside', 'bare'] as const

export type SliderLayout = (typeof SLIDER_LAYOUTS)[number]

export type SliderSpan = readonly [low: number, high: number]

type Naming =
  | { readonly label: ReactNode; readonly 'aria-label'?: undefined; readonly 'aria-labelledby'?: undefined }
  | { readonly label?: undefined; readonly 'aria-label': string; readonly 'aria-labelledby'?: undefined }
  | { readonly label?: undefined; readonly 'aria-label'?: undefined; readonly 'aria-labelledby': string }

type SliderLook = {
  readonly min: number
  readonly max: number
  readonly step?: number
  readonly format?: (value: number) => string
  readonly layout?: SliderLayout
  readonly ends?: readonly [start: ReactNode, end: ReactNode]
  readonly editable?: boolean
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly disabled?: boolean
  readonly ref?: Ref<HTMLDivElement>
}

export type SliderProps = Naming &
  SliderLook & {
    readonly value?: number
    readonly defaultValue?: number
    readonly onValueChange?: (value: number) => void
    readonly onValueCommit?: (value: number) => void
  }

export type SliderRangeProps = Naming &
  Omit<SliderLook, 'layout'> & {
    readonly layout?: Exclude<SliderLayout, 'inside'>
    readonly value?: SliderSpan
    readonly defaultValue?: SliderSpan
    readonly onValueChange?: (value: SliderSpan) => void
    readonly onValueCommit?: (value: SliderSpan) => void
    readonly gripLabels: readonly [low: string, high: string]
  }

type Values = readonly number[]

type ValueStore = {
  readonly get: () => Values
  readonly set: (values: Values) => void
  readonly subscribe: (listener: () => void) => () => void
}

type Latest = {
  readonly range: Range
  readonly format: (value: number) => string
  readonly onChange: ((values: Values) => void) | undefined
  readonly onCommit: ((values: Values) => void) | undefined
}

type BodyProps = Omit<SliderLook, 'format' | 'step'> &
  Naming & {
    readonly step: number
    readonly format: (value: number) => string
    readonly values: Values | undefined
    readonly initial: Values
    readonly onChange: ((values: Values) => void) | undefined
    readonly onCommit: ((values: Values) => void) | undefined
    readonly gripLabels: readonly string[] | undefined
  }

// ── Store ─────────────────────────────────────────────────────────────────────

const DASH = '–'

function same(a: Values, b: Values): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index])
}

function createValueStore(initial: Values): ValueStore {
  let values = initial
  const listeners = new Set<() => void>()
  return {
    get: () => values,
    set: (next) => {
      if (same(next, values)) return
      values = next
      listeners.forEach((listener) => listener())
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

// ── Texts ─────────────────────────────────────────────────────────────────────

function fadeIn(label: HTMLSpanElement | null): void {
  if (label) swapText(label, false)
}

function fadeOut(label: HTMLSpanElement | null): void {
  if (label) swapText(label, true)
}

function ValueText({ text }: { readonly text: string }) {
  const [shown, setShown] = useState<{ readonly text: string; readonly left: string | null }>({ text, left: null })
  if (shown.text !== text) setShown({ text, left: onlyDigitsChange(shown.text, text) ? null : shown.text })
  const swapped = shown.left !== null

  return (
    <span data-slot="swap">
      {shown.left !== null && (
        <span key={`${shown.left}:${text}`} ref={fadeOut} data-slot="swap-out">
          {shown.left}
        </span>
      )}
      <span key={swapped ? text : undefined} ref={swapped ? fadeIn : undefined} data-slot="swap-in">
        {text}
      </span>
    </span>
  )
}

function StoredValue({ store, format }: { readonly store: ValueStore; readonly format: (value: number) => string }) {
  const values = useSyncExternalStore(store.subscribe, store.get, store.get)
  return <ValueText text={values.map(format).join(` ${DASH} `)} />
}

type ValueNaming = { readonly 'aria-label'?: string | undefined; readonly 'aria-labelledby'?: string | undefined }

type ValueFieldProps = {
  readonly store: ValueStore
  readonly index: number
  readonly naming: ValueNaming
  readonly range: Range
  readonly format: (value: number) => string
  readonly disabled: boolean | undefined
  readonly width: () => number
  readonly onEdit: (index: number, value: number) => void
  readonly onScrub: (index: number, fraction: number) => void
  readonly onScrubbed: () => void
}

function ValueField({ store, index, naming, range, format, disabled, width, onEdit, onScrub, onScrubbed }: ValueFieldProps) {
  const values = useSyncExternalStore(store.subscribe, store.get, store.get)
  const [draft, setDraft] = useState<string | null>(null)
  const host = useRef<HTMLSpanElement>(null)
  const scrub = useRef({ width, onScrub, onScrubbed, range })
  const value = values[index] ?? range.min
  const shown = splitNumber(format(value)) ?? { before: '', number: String(value), after: '' }
  const typed = draft === null ? value : numberIn(draft)
  const valid = typed !== null && typed >= range.min && typed <= range.max

  useLayoutEffect(() => {
    scrub.current = { width, onScrub, onScrubbed, range }
  })

  useLayoutEffect(() => {
    if (!host.current) return
    return scrubValue(host.current, {
      width: () => scrub.current.width(),
      fraction: () => fractionOf(store.get()[index] ?? 0, scrub.current.range),
      onScrub: (fraction) => scrub.current.onScrub(index, fraction),
      onCommit: () => scrub.current.onScrubbed(),
    })
  }, [store, index])

  const finish = (): void => {
    if (draft !== null && typed !== null) onEdit(index, nearestValue(typed, range))
    setDraft(null)
  }
  const onFocus = (event: FocusEvent<HTMLInputElement>): void => {
    const field = event.currentTarget
    setDraft(numberIn(shown.number) === value ? shown.number : String(value))
    requestAnimationFrame(() => field.select())
  }
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') event.currentTarget.blur()
    if (event.key !== 'Escape') return
    event.stopPropagation()
    setDraft(null)
    const field = event.currentTarget
    requestAnimationFrame(() => field.blur())
  }

  return (
    <span ref={host} data-recipe="control" data-variant="inline" data-focus="outer">
      {shown.before !== '' && <span data-slot="affix">{shown.before}</span>}
      <input
        {...naming}
        data-slot="input"
        type="text"
        inputMode="decimal"
        aria-invalid={valid ? undefined : true}
        disabled={disabled}
        value={draft ?? shown.number}
        onChange={(event) => setDraft(event.currentTarget.value)}
        onFocus={onFocus}
        onBlur={finish}
        onKeyDown={onKeyDown}
      />
      {shown.after !== '' && <span data-slot="affix">{shown.after}</span>}
    </span>
  )
}

// ── Sliders ───────────────────────────────────────────────────────────────────


function SliderBody({
  min,
  max,
  step,
  values,
  initial,
  onChange,
  onCommit,
  format,
  layout: wantedLayout,
  label,
  ends,
  size,
  sliding,
  disabled,
  editable,
  gripLabels,
  ref,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
}: BodyProps) {
  const single = gripLabels === undefined
  const layout = wantedLayout ?? (label != null ? 'above' : single ? 'inside' : 'bare')
  const id = useId()
  const [store] = useState(() => createValueStore(values ?? initial))
  const [committed, setCommitted] = useState(store.get)
  const root = useRef<HTMLDivElement>(null)
  const drive = useRef<SliderDrive | null>(null)
  const range: Range = { min, max, step }
  const latest = useRef<Latest>({ range, format, onChange, onCommit })
  const current = values ?? committed
  const fractions = current.map((value) => fractionOf(value, range))
  const [low = 0, high] = fractions
  const [start, end] = high === undefined ? [0, low] : [low, high]
  const stops = stopsOf(range)
  const name = label == null ? { 'aria-label': ariaLabel, 'aria-labelledby': labelledBy } : { 'aria-labelledby': id }

  useLayoutEffect(() => {
    latest.current = { range, format, onChange, onCommit }
  })

  useLayoutEffect(() => {
    if (!root.current) return
    const connected = driveSlider(root.current, {
      range: () => latest.current.range,
      values: store.get,
      text: (next) => latest.current.format(next),
      onInput: (next) => {
        store.set(next)
        latest.current.onChange?.(next)
      },
      onCommit: (next) => {
        setCommitted(next)
        latest.current.onCommit?.(next)
      },
    })
    drive.current = connected
    return () => {
      connected.disconnect()
      drive.current = null
    }
  }, [store, layout])

  useLayoutEffect(() => {
    if (values !== undefined) store.set(values)
    drive.current?.show()
  })

  const change = (index: number, value: number): boolean => {
    const next = store.get().map((before, at) => {
      if (at !== index) return before
      const other = store.get()[1 - index]
      if (other === undefined) return value
      return index === 0 ? Math.min(value, other) : Math.max(value, other)
    })
    if (same(next, store.get())) return false
    store.set(next)
    latest.current.onChange?.(next)
    return true
  }
  const commit = (): void => {
    const next = store.get()
    setCommitted(next)
    latest.current.onCommit?.(next)
  }
  const edit = (index: number, value: number): void => {
    if (change(index, value)) commit()
  }
  const scrub = (index: number, fraction: number): void => {
    if (change(index, nearestValue(min + fraction * (max - min), range))) drive.current?.place()
  }
  const typeable = layout === 'above' && editable !== false && current.every((value) => splitNumber(format(value)) !== null)

  const dimmed = disabled ? '' : undefined
  const ranged = single ? undefined : ''
  const shownValue = <StoredValue store={store} format={format} />
  const host = {
    'aria-valuemin': min,
    'aria-valuemax': max,
    'aria-disabled': disabled ? true : undefined,
  }

  return (
    <div data-component="slider" data-layout={layout} data-size={size} data-sliding={sliding}>
      {(label != null || layout === 'above') && (
        <div data-slot="head">
          {label != null && (
            <span id={id} data-slot="label" data-recipe="text" data-variant="label" data-disabled={dimmed}>
              {label}
            </span>
          )}
          {layout === 'above' && (
            <span data-slot="value" data-recipe="text" data-variant="value" data-disabled={dimmed} aria-hidden={typeable ? undefined : true}>
              {typeable
                ? current.map((_, index) => (
                    <Fragment key={index}>
                      {index > 0 && <span aria-hidden="true">{DASH}</span>}
                      <ValueField
                        store={store}
                        index={index}
                        naming={gripLabels === undefined ? name : { 'aria-label': gripLabels[index] }}
                        range={range}
                        format={format}
                        disabled={disabled}
                        width={() => drive.current?.width() ?? 0}
                        onEdit={edit}
                        onScrub={scrub}
                        onScrubbed={commit}
                      />
                    </Fragment>
                  ))
                : shownValue}
            </span>
          )}
        </div>
      )}
      <div
        ref={composeRefs(ref, root)}
        {...(gripLabels === undefined
          ? {
              ...host,
              ...name,
              role: 'slider',
              tabIndex: disabled ? -1 : 0,
              'aria-valuenow': current[0],
              'aria-valuetext': current[0] === undefined ? undefined : format(current[0]),
              'data-focus': 'outer',
            }
          : { ...name, role: 'group', 'aria-disabled': disabled ? true : undefined })}
        data-slot="track"
        data-recipe="surface"
        data-level="sunken"
        data-surface="track"
        data-inset="inset"
        data-variant="slider"
      >
        {single && isStepped(range) && (
          <span data-recipe="indicator" data-variant="marks" aria-hidden="true">
            <span data-slot="lane">
              {Array.from({ length: stops + 1 }, (_, index) => (
                <span key={index} data-slot="mark" style={{ '--ts-i-value': index / stops } satisfies InstanceValues as CSSProperties} />
              ))}
            </span>
          </span>
        )}
        <span data-recipe="indicator" data-variant="fill" data-range={ranged} aria-hidden="true">
          {single && <span data-slot="cap" />}
          <span data-slot="lane">
            {!single && <span data-slot="cap" style={{ '--ts-i-value': start } satisfies InstanceValues as CSSProperties} />}
            <span data-slot="bar" style={{ '--ts-i-start': start, '--ts-i-value': end - start } satisfies InstanceValues as CSSProperties} />
            <span data-slot="cap" style={{ '--ts-i-value': end } satisfies InstanceValues as CSSProperties} />
          </span>
        </span>
        <span data-recipe="indicator" data-variant="grip" data-range={ranged}>
          <span data-slot="lane">
            {fractions.map((fraction, index) => (
              <span
                key={index}
                {...(gripLabels === undefined
                  ? {}
                  : {
                      ...host,
                      role: 'slider',
                      tabIndex: disabled ? -1 : 0,
                      'aria-label': gripLabels[index],
                      'aria-valuenow': current[index],
                      'aria-valuetext': current[index] === undefined ? undefined : format(current[index]),
                      'data-focus': 'inset',
                    })}
                data-slot="grip"
                style={{ '--ts-i-value': fraction } satisfies InstanceValues as CSSProperties}
              >
                <span data-slot="bar" />
              </span>
            ))}
          </span>
        </span>
        {layout === 'inside' && (
          <span data-slot="value" data-recipe="text" data-variant="label" data-numeric="" aria-hidden="true">
            {widestValues(range).map((sample) => (
              <span key={sample} data-slot="sizer">
                {format(sample)}
              </span>
            ))}
            {shownValue}
          </span>
        )}
      </div>
      {ends !== undefined && (
        <div data-slot="ends" data-recipe="text" data-variant="description" aria-hidden="true">
          <span>{ends[0]}</span>
          <span>{ends[1]}</span>
        </div>
      )}
    </div>
  )
}

export function Slider({ value, defaultValue, onValueChange, onValueCommit, step, format, ...look }: SliderProps) {
  return (
    <SliderBody
      {...look}
      step={step ?? 1}
      format={format ?? String}
      values={value === undefined ? undefined : [value]}
      initial={[defaultValue ?? look.min]}
      onChange={onValueChange && (([next]) => next !== undefined && onValueChange(next))}
      onCommit={onValueCommit && (([next]) => next !== undefined && onValueCommit(next))}
      gripLabels={undefined}
    />
  )
}

export function SliderRange({ value, defaultValue, onValueChange, onValueCommit, step, format, gripLabels, ...look }: SliderRangeProps) {
  const span = (report: ((value: SliderSpan) => void) | undefined) =>
    report && (([low, high]: Values): void => {
      if (low !== undefined && high !== undefined) report([low, high])
    })
  return (
    <SliderBody
      {...look}
      step={step ?? 1}
      format={format ?? String}
      values={value}
      initial={defaultValue ?? [look.min, look.max]}
      onChange={span(onValueChange)}
      onCommit={span(onValueCommit)}
      gripLabels={gripLabels}
    />
  )
}
