'use client'

import { Field as BaseField } from '@base-ui/react/field'
import { Popover as BasePopover } from '@base-ui/react/popover'
import CalendarDays from 'lucide-react/icons/calendar-days'
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type ComponentProps,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { ScopeContext } from '../../parts/scope'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { readMotion } from '../../sliding/motion'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import { Button } from '../button/button'
import { Calendar, CalendarRange, type CalendarLabels, type CalendarLook, type CalendarSpan } from '../calendar/calendar'
import { todayText } from '../calendar/calendar-dates'
import { Listbox } from '../listbox/listbox'
import { Popover, PopoverTrigger } from '../popover/popover'
import { ScrollArea } from '../scroll-area/scroll-area'
import { SWAP_IN, SWAP_OUT } from '../select/value-swap'
import {
  blankOf,
  draftOf,
  draftTime,
  endsOf,
  fullYear,
  inOrder,
  isBlank,
  isOff,
  latinDigits,
  limitsOf,
  markOf,
  partLabel,
  patternOf,
  periodFrom,
  QUARTER,
  RANGE_MONTHS,
  rangeMark,
  readPasted,
  roomOf,
  sameSpan,
  spanIn,
  spokenPart,
  stepOf,
  stepPart,
  timeFrom,
  timesOf,
  typeDigit,
  valueOf,
  widestSpans,
  widestValues,
  withPart,
  withTime,
  writeDraft,
  writePart,
  writeRange,
  writeTime,
  writeValue,
  type Draft,
  type Ends,
  type PartName,
  type Pattern,
} from './date-field-parts'

// ── Types ─────────────────────────────────────────────────────────────────────

export const DATE_FIELD_VARIANTS = ['field', 'button'] as const

export type DateFieldVariant = (typeof DATE_FIELD_VARIANTS)[number]

export type DateSpan = CalendarSpan

export type DateFieldLabels = CalendarLabels & { readonly open: string }

export type DateRangeFieldLabels = DateFieldLabels & { readonly from: string; readonly to: string }

export type DatePreset = { readonly label: string; readonly value: DateSpan }

type ControlProps = Pick<
  Unstyled<BaseField.Control.Props>,
  'id' | 'name' | 'required' | 'readOnly' | 'disabled' | 'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'
>

type DayRules = Pick<CalendarLook, 'locale' | 'min' | 'max' | 'isDisabled' | 'weekStart' | 'weekLabel' | 'today'>

type FieldLook = { readonly variant?: 'field'; readonly placeholder?: undefined }

type ButtonLook = { readonly variant: 'button'; readonly placeholder: string }

type CommonProps = ControlProps &
  DayRules &
  Pick<CalendarLook, 'size' | 'sliding' | 'ref'> & {
    readonly clearLabel?: string
    readonly onOpenChange?: (open: boolean) => void
  }

type Clock = { readonly timeLabel?: undefined; readonly timeStep?: undefined } | { readonly timeLabel: string; readonly timeStep?: number }

type Shortcuts = { readonly presets?: undefined; readonly presetsLabel?: undefined } | { readonly presets: readonly DatePreset[]; readonly presetsLabel: string }

type Opening =
  | (FieldLook & { readonly calendar: false; readonly labels?: undefined })
  | ((FieldLook | ButtonLook) & { readonly calendar?: true; readonly labels: DateFieldLabels })

export type DateFieldProps = CommonProps &
  Clock &
  Opening & {
    readonly value?: string
    readonly defaultValue?: string
    readonly onValueChange?: (value: string) => void
  }

export type DateRangeFieldProps = CommonProps &
  Shortcuts &
  (FieldLook | ButtonLook) & {
    readonly labels: DateRangeFieldLabels
    readonly value?: DateSpan | null
    readonly defaultValue?: DateSpan | null
    readonly onValueChange?: (value: DateSpan | null) => void
  }

type InputProps = Unstyled<ComponentProps<'input'>>

type FormProps = { readonly type: 'date' | 'datetime-local' | 'text'; readonly min?: string | undefined; readonly max?: string | undefined }

type WiredProps = {
  readonly input: InputProps
  readonly form: FormProps
  readonly disabled: boolean
  readonly off: boolean
}

type PartsProps = {
  readonly label?: string
  readonly pattern: Pattern
  readonly locale: string
  readonly draft: Draft
  readonly today: string | undefined
  readonly id: string | undefined
  readonly required: boolean | undefined
  readonly invalid: InputProps['aria-invalid']
  readonly disabled: boolean
  readonly readOnly: boolean | undefined
  readonly chosen: number
  readonly onDraft: (next: Draft) => void
  readonly onOpen: () => void
}

type PartProps = Omit<InputProps, 'ref' | 'children'> & { readonly name: PartName; readonly text: string; readonly blank: string; readonly room: string; readonly chosen: number }

const PART = "[role='spinbutton']"
const STOP = "[data-slot='day'][tabindex='0']"

// ── Rolls ─────────────────────────────────────────────────────────────────────

function useRoll<E extends HTMLElement>(text: string, chosen: number) {
  const [seen, setSeen] = useState({ text, chosen })
  const [leaving, setLeaving] = useState<string | null>(null)
  const into = useRef<E>(null)
  const out = useRef<HTMLSpanElement>(null)
  if (seen.text !== text || seen.chosen !== chosen) {
    setSeen({ text, chosen })
    setLeaving(seen.chosen !== chosen && seen.text !== text ? seen.text : null)
  }

  useLayoutEffect(() => {
    const entering = into.current
    const old = out.current
    if (leaving === null || !entering || !old) return
    const { follow, ease } = readMotion(entering)
    const timing = { duration: follow, easing: ease }
    entering.animate(SWAP_IN, timing)
    const leave = old.animate(SWAP_OUT, { ...timing, fill: 'forwards' })
    leave.onfinish = () => setLeaving(null)
    return () => leave.cancel()
  }, [leaving])

  return { leaving, into, out }
}

// ── Parts ─────────────────────────────────────────────────────────────────────

function neighbour(part: HTMLElement, by: -1 | 1): HTMLElement | undefined {
  const parts = [...(part.closest("[data-slot='field']")?.querySelectorAll<HTMLElement>(PART) ?? [])]
  return parts[parts.indexOf(part) + by]
}

function Part({ name, text, blank, room, chosen, ...input }: PartProps) {
  const { leaving, into, out } = useRoll<HTMLInputElement>(text, chosen)
  return (
    <span data-slot="part">
      {leaving !== null && (
        <span ref={out} data-slot="swap-out" data-blank={leaving === '' ? '' : undefined} aria-hidden="true">
          {leaving === '' ? blank : leaving}
        </span>
      )}
      <input
        {...input}
        ref={into}
        type="text"
        role="spinbutton"
        inputMode={name === 'dayPeriod' ? 'text' : 'numeric'}
        autoComplete="off"
        spellCheck={false}
        placeholder={blank}
        value={text}
        data-slot="input"
      />
      <span data-slot="room" aria-hidden="true">
        {room}
      </span>
    </span>
  )
}

function Parts({ label, pattern, locale, draft, today, id, required, invalid, disabled, readOnly, chosen, onDraft, onOpen }: PartsProps) {
  const { container, pill } = usePill({ axis: 'x', items: PART, focus: true })
  const [goal, setGoal] = useState<{ readonly part: HTMLElement | undefined } | null>(null)
  const buffer = useRef('')
  const { pieces, periods, direction } = pattern

  useLayoutEffect(() => goal?.part?.focus(), [goal])

  const go = (part: HTMLElement, by: -1 | 1): void => setGoal({ part: neighbour(part, by) })
  const write = (name: PartName, value: number | undefined): void => onDraft(withPart(draft, name, value))
  const startOf = (name: PartName): number => withTime(draftOf(today ?? todayText(new Date()), null), timeFrom(new Date(), 1), periods)[name] ?? 1

  const type = (event: ChangeEvent<HTMLInputElement>, name: PartName): void => {
    const { currentTarget, nativeEvent } = event
    const typed = latinDigits(nativeEvent instanceof InputEvent ? (nativeEvent.data ?? '') : currentTarget.value).trim()
    const [digit] = /\d/.exec(typed) ?? []
    if (name === 'dayPeriod') {
      const period = typed === '' ? undefined : periodFrom(typed, periods)
      if (period !== undefined || typed === '') write(name, period)
    } else if (digit !== undefined) {
      const { text, value, full } = typeDigit(name, buffer.current, digit, limitsOf(name, draft, periods))
      buffer.current = text
      write(name, value)
      if (full) go(currentTarget, 1)
    } else if (nativeEvent instanceof InputEvent && nativeEvent.data === null) write(name, undefined)
    else if (buffer.current !== '' && !/\p{L}/u.test(typed)) go(currentTarget, 1)
  }

  const press = (event: KeyboardEvent<HTMLInputElement>, name: PartName): void => {
    const { key, currentTarget } = event
    if (event.ctrlKey || event.metaKey || (event.altKey && key !== 'ArrowDown')) return
    const limits = limitsOf(name, draft, periods)
    const by = stepOf(name, key)
    if (event.altKey) onOpen()
    else if (key === 'ArrowLeft' || key === 'ArrowRight') go(currentTarget, (key === 'ArrowRight') === (direction === 'ltr') ? 1 : -1)
    else if (readOnly) return
    else if (by !== 0) write(name, stepPart(draft[name], by, limits, startOf(name)))
    else if ((key === 'Home' || key === 'End') && name !== 'year') write(name, key === 'Home' ? limits.min : limits.max)
    else if (key === 'Backspace' && draft[name] === undefined) go(currentTarget, -1)
    else if (key === 'Backspace' || key === 'Delete') write(name, undefined)
    else return
    buffer.current = ''
    event.preventDefault()
  }

  const settle = (name: PartName): void => {
    buffer.current = ''
    const { year } = draft
    if (name === 'year' && year !== undefined && fullYear(year) !== year) write(name, fullYear(year))
  }

  const copy = (event: ClipboardEvent<HTMLElement>): void => {
    const text = writeDraft(draft, pattern)
    if (text === '') return
    event.preventDefault()
    event.clipboardData.setData('text', text)
    if (event.type === 'cut' && !readOnly) onDraft({})
  }

  const paste = (event: ClipboardEvent<HTMLElement>): void => {
    event.preventDefault()
    const read = readPasted(event.clipboardData.getData('text'), pattern)
    if (!readOnly && !isBlank(read)) onDraft({ ...draft, ...read })
  }

  return (
    <span ref={container} role={label === undefined ? undefined : 'group'} aria-label={label} dir={direction} onCopy={copy} onCut={copy} onPaste={paste} data-slot="parts">
      <Pill variant="hover" pill={pill} />
      {pieces.map(({ name, text }, index) => {
        if (name === undefined) {
          return (
            <span key={index} data-slot="between" aria-hidden="true">
              {markOf(text)}
            </span>
          )
        }
        const { min, max } = limitsOf(name, draft, periods)
        return (
          <Part
            key={name}
            id={index === 0 ? id : undefined}
            name={name}
            text={writePart(name, draft[name], periods)}
            blank={blankOf(name, locale)}
            room={roomOf(name, periods)}
            chosen={chosen}
            aria-label={partLabel(name, locale)}
            aria-valuenow={draft[name]}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuetext={spokenPart(name, draft[name], locale, periods)}
            aria-required={required}
            aria-invalid={invalid}
            disabled={disabled}
            readOnly={readOnly}
            onChange={(event) => type(event, name)}
            onKeyDown={(event) => press(event, name)}
            onBlur={() => settle(name)}
          />
        )
      })}
    </span>
  )
}

// ── Fields ────────────────────────────────────────────────────────────────────

function staysInside({ currentTarget, relatedTarget }: FocusEvent<HTMLElement>): boolean {
  return relatedTarget instanceof Node && currentTarget.contains(relatedTarget)
}

function partAt(field: HTMLElement, target: Element): HTMLElement | null {
  const near = target.closest("[data-slot='part']") ?? target.closest("[data-slot='between']")?.previousElementSibling
  const parts = [...field.querySelectorAll<HTMLInputElement>(PART)]
  return near?.querySelector<HTMLElement>(PART) ?? parts.find((part) => part.value === '') ?? parts[0] ?? null
}

type TypedFieldProps = WiredProps & {
  readonly box: RefObject<HTMLDivElement | null>
  readonly popup: RefObject<HTMLDivElement | null>
  readonly open: string | undefined
  readonly onLeave?: () => void
  readonly children: (id: string | undefined, invalid: InputProps['aria-invalid']) => ReactNode
}

function TypedField({ input, form, disabled, off, box, popup, open, onLeave, children }: TypedFieldProps) {
  const { ref, id, onFocus, onBlur, onKeyDown, 'aria-label': label, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy, 'aria-invalid': wrong, ...wired } = input
  const proxy = useRef<HTMLInputElement>(null)
  const invalid = off || wrong

  const enter = (event: FocusEvent<HTMLElement>): void => {
    if (!staysInside(event) && proxy.current) onFocus?.({ ...event, currentTarget: proxy.current, target: proxy.current })
  }
  const leave = (event: FocusEvent<HTMLElement>): void => {
    const next = event.relatedTarget
    if (staysInside(event) || (next instanceof Node && popup.current?.contains(next)) || !proxy.current) return
    onLeave?.()
    onBlur?.({ ...event, currentTarget: proxy.current, target: proxy.current })
  }
  const submit = (event: KeyboardEvent<HTMLElement>): void => {
    if (event.key === 'Enter' && event.target instanceof HTMLInputElement && proxy.current) onKeyDown?.({ ...event, currentTarget: proxy.current })
  }
  const press = (event: MouseEvent<HTMLElement>): void => {
    if (disabled || event.button !== 0 || !(event.target instanceof Element) || event.target.closest('button')) return
    event.preventDefault()
    partAt(event.currentTarget, event.target)?.focus()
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
      onKeyDown={submit}
      onMouseDown={press}
      data-slot="field"
      data-recipe="control"
      data-variant="field"
      data-focus="outer"
    >
      <span data-slot="viewport">{children(id, invalid)}</span>
      <input
        {...wired}
        {...form}
        ref={composeRefs(ref, proxy)}
        tabIndex={-1}
        aria-hidden="true"
        aria-invalid={invalid}
        disabled={disabled}
        onFocus={() => box.current && partAt(box.current, box.current)?.focus()}
        data-slot="input"
      />
      {open !== undefined && (
        <span data-slot="icon">
          <PopoverTrigger data-slot="button" aria-label={open} icon={<CalendarDays />} disabled={disabled || wired.readOnly} />
        </span>
      )}
    </div>
  )
}

type ButtonFieldProps = WiredProps & { readonly text: string; readonly placeholder: string; readonly rooms: readonly string[]; readonly chosen: number }

function ButtonField({ input, form, disabled, off, text, placeholder, rooms, chosen }: ButtonFieldProps) {
  const { ref, onFocus, onBlur, 'aria-label': label, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy, 'aria-invalid': wrong, ...wired } = input
  const value = useId()
  const button = useRef<HTMLButtonElement>(null)
  const proxy = useRef<HTMLInputElement>(null)
  const { leaving, into, out } = useRoll<HTMLSpanElement>(text, chosen)
  const names = [labelledBy, value].filter(Boolean).join(' ')

  return (
    <>
      <PopoverTrigger
        ref={button}
        data-slot="button"
        variant="soft"
        iconEnd={<CalendarDays />}
        aria-label={label === undefined ? undefined : `${label}, ${text === '' ? placeholder : text}`}
        aria-labelledby={label === undefined ? names : undefined}
        aria-describedby={describedBy}
        aria-invalid={off || wrong}
        disabled={disabled || wired.readOnly}
        onFocus={(event) => proxy.current && onFocus?.({ ...event, currentTarget: proxy.current, target: proxy.current })}
        onBlur={(event) => proxy.current && onBlur?.({ ...event, currentTarget: proxy.current, target: proxy.current })}
      >
        <span data-slot="swap">
          {leaving !== null && (
            <span ref={out} data-slot="swap-out" data-blank={leaving === '' ? '' : undefined} aria-hidden="true">
              {leaving === '' ? placeholder : leaving}
            </span>
          )}
          <span ref={into} id={value} data-slot="swap-in" data-blank={text === '' ? '' : undefined}>
            {text === '' ? placeholder : text}
          </span>
          {rooms.map((room) => (
            <span key={room} data-slot="room" aria-hidden="true">
              {room}
            </span>
          ))}
        </span>
      </PopoverTrigger>
      <input
        {...wired}
        {...form}
        ref={composeRefs(ref, proxy)}
        tabIndex={-1}
        aria-hidden="true"
        disabled={disabled}
        onClick={(event) => event.preventDefault()}
        onFocus={() => button.current?.focus()}
        data-slot="proxy"
      />
    </>
  )
}

// ── Popup ─────────────────────────────────────────────────────────────────────

type DatePopupProps = {
  readonly label: string
  readonly popup: RefObject<HTMLDivElement | null>
  readonly anchor: RefObject<Element | null> | undefined
  readonly children: ReactNode
}

function DatePopup({ label, popup, anchor, children }: DatePopupProps) {
  const { copyTo } = useHost(ScopeContext, 'DateField', 'DatePopup')
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner align="start" {...(anchor ? { anchor } : {})}>
        <BasePopover.Popup
          ref={composeRefs(popup, copyTo)}
          initialFocus={() => popup.current?.querySelector<HTMLElement>(STOP) ?? true}
          aria-label={label}
          data-recipe="surface"
          data-level="overlay"
          data-variant="popover"
          data-surface=""
          data-inset="card-small"
        >
          <div data-component="date-field" data-recipe="date-field" data-variant="panel">
            {children}
          </div>
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

type TimesProps = { readonly label: string; readonly step: number; readonly time: string; readonly locale: string; readonly onChoose: (time: string) => void }

function Times({ label, step, time, locale, onChoose }: TimesProps) {
  const options = timesOf(step, time).map((value) => ({ value, label: writeTime(value, locale) }))
  return (
    <div data-slot="times">
      <span data-slot="room" aria-hidden="true">
        {options.map((option) => option.label).join('\n')}
      </span>
      <div data-slot="column">
        <span data-recipe="text" data-variant="label" data-slot="heading" aria-hidden="true">
          {label}
        </span>
        <ScrollArea aria-label={label}>
          <div data-slot="list">
            <Listbox key={time === '' ? 'blank' : 'set'} aria-label={label} options={options} value={time === '' ? null : time} onValueChange={onChoose} />
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}

type PresetsProps = { readonly label: string; readonly presets: readonly DatePreset[]; readonly chosen: DateSpan | null; readonly onChoose: (span: DateSpan) => void }

function Presets({ label, presets, chosen, onChoose }: PresetsProps) {
  const root = useRef<HTMLDivElement>(null)
  const hover = usePill({ axis: 'x', items: 'button', hover: true })
  const active = usePill({ axis: 'x', items: 'button' })

  useLayoutEffect(() => {
    const pressed = root.current?.querySelector<HTMLElement>("[aria-pressed='true']") ?? null
    active.select(pressed, null)
    hover.select(null, pressed)
  })

  return (
    <div ref={composeRefs(root, hover.container, active.container)} role="group" aria-label={label} data-slot="presets">
      <Pill variant="hover" pill={hover.pill} />
      <Pill variant="active" pill={active.pill} />
      {presets.map((preset) => (
        <Button key={preset.label} data-slot="preset" aria-pressed={sameSpan(preset.value, chosen)} onClick={() => onChoose(preset.value)}>
          {preset.label}
        </Button>
      ))}
    </div>
  )
}

type FootProps = { readonly clearLabel: string | undefined; readonly empty: boolean; readonly onClear: () => void }

function Foot({ clearLabel, empty, onClear }: FootProps) {
  if (clearLabel === undefined) return null
  return (
    <div data-slot="foot">
      <Button disabled={empty} onClick={onClear}>
        {clearLabel}
      </Button>
    </div>
  )
}

// ── Date fields ───────────────────────────────────────────────────────────────

export function DateField({
  locale,
  calendar,
  labels,
  value,
  defaultValue,
  onValueChange,
  timeLabel,
  timeStep,
  clearLabel,
  min,
  max,
  isDisabled,
  weekStart,
  weekLabel,
  today,
  size,
  sliding,
  ref,
  variant,
  placeholder,
  onOpenChange,
  ...control
}: DateFieldProps) {
  const timed = timeLabel !== undefined
  const names = calendar === false ? undefined : labels
  const pattern = patternOf(locale, timed)
  const { periods } = pattern
  const [own, setOwn] = useState(defaultValue ?? '')
  const current = value ?? own
  const [draft, setDraft] = useState<Draft>(() => draftOf(current, periods))
  const [chosen, setChosen] = useState(0)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  const shown = valueOf(draft, pattern) === current ? draft : draftOf(current, periods)
  const day = valueOf(shown, patternOf(locale, false))
  const step = timeStep ?? QUARTER
  const off = isOff(current, { min, max }, isDisabled)
  const form: FormProps = timed
    ? { type: 'datetime-local', min: min === undefined ? undefined : `${min}T00:00`, max: max === undefined ? undefined : `${max}T23:59` }
    : { type: 'date', min, max }

  const toggle = (next: boolean): void => {
    setOpen(next)
    onOpenChange?.(next)
  }
  const change = (next: Draft): void => {
    const text = valueOf(next, pattern)
    setDraft(next)
    if (text === current) return
    setOwn(text)
    onValueChange?.(text)
  }
  const choose = (next: Draft, done: boolean): void => {
    setChosen(chosen + 1)
    change(next)
    if (done) toggle(false)
  }
  const chooseDay = (picked: string): void => {
    const next = { ...shown, ...draftOf(picked, null) }
    choose(timed && draftTime(shown, periods) === '' ? withTime(next, timeFrom(new Date(), step), periods) : next, !timed)
  }

  return (
    <div
      ref={ref}
      data-component="date-field"
      data-recipe="date-field"
      data-variant={variant ?? 'field'}
      data-size={size}
      data-sliding={sliding}
    >
      <Popover open={open} onOpenChange={toggle}>
        <BaseField.Control
          {...control}
          value={current}
          render={(input, { disabled }) =>
            variant === 'button' ? (
              <ButtonField
                input={input}
                form={form}
                disabled={disabled}
                off={off}
                text={current === '' ? '' : writeValue(current, locale)}
                placeholder={placeholder}
                rooms={widestValues(locale, timed)}
                chosen={chosen}
              />
            ) : (
              <TypedField input={input} form={form} disabled={disabled} off={off} box={box} popup={popup} open={names?.open}>
                {(id, invalid) => (
                  <Parts
                    pattern={pattern}
                    locale={locale}
                    draft={shown}
                    today={today}
                    id={id}
                    required={control.required}
                    invalid={invalid}
                    disabled={disabled}
                    readOnly={control.readOnly}
                    chosen={chosen}
                    onDraft={change}
                    onOpen={() => names && toggle(true)}
                  />
                )}
              </TypedField>
            )
          }
        />
        {names && (
          <DatePopup label={names.open} popup={popup} anchor={variant === 'button' ? undefined : box}>
            <div data-slot="choices">
              <Calendar
                locale={locale}
                labels={names}
                min={min}
                max={max}
                isDisabled={isDisabled}
                weekStart={weekStart}
                weekLabel={weekLabel}
                today={today}
                value={day}
                onValueChange={chooseDay}
              />
              {timed && (
                <Times
                  label={timeLabel}
                  step={step}
                  time={draftTime(shown, periods)}
                  locale={locale}
                  onChoose={(time) => choose(withTime(shown, time, periods), day !== '')}
                />
              )}
            </div>
            <Foot clearLabel={clearLabel} empty={isBlank(shown)} onClear={() => choose({}, true)} />
          </DatePopup>
        )}
      </Popover>
    </div>
  )
}

export function DateRangeField({
  locale,
  labels,
  value,
  defaultValue,
  onValueChange,
  presets,
  presetsLabel,
  clearLabel,
  min,
  max,
  isDisabled,
  weekStart,
  weekLabel,
  today,
  size,
  sliding,
  ref,
  variant,
  placeholder,
  onOpenChange,
  ...control
}: DateRangeFieldProps) {
  const pattern = patternOf(locale, false)
  const [own, setOwn] = useState(defaultValue ?? null)
  const current = value === undefined ? own : value
  const [ends, setEnds] = useState<Ends>(() => endsOf(current))
  const [start, setStart] = useState<string | null>(null)
  const [chosen, setChosen] = useState(0)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  const kept = sameSpan(spanIn(ends, pattern), current) ? ends : endsOf(current)
  const [from, to]: Ends = start === null ? kept : [draftOf(start, null), {}]
  const bounds = { min, max }
  const reversed = current === null && spanIn(inOrder(kept, pattern), pattern) !== null
  const off = reversed || (current !== null && current.some((day) => isOff(day, bounds, isDisabled)))

  const toggle = (next: boolean): void => {
    setOpen(next)
    setStart(null)
    onOpenChange?.(next)
  }
  const change = (next: Ends): void => {
    const span = spanIn(next, pattern)
    setEnds(next)
    if (sameSpan(span, current)) return
    setOwn(span)
    onValueChange?.(span)
  }
  const choose = (span: DateSpan | null): void => {
    setChosen(chosen + 1)
    change(endsOf(span))
    toggle(false)
  }
  const begin = (day: string | null): void => {
    setChosen(chosen + 1)
    setStart(day)
  }
  const partsOf = (label: string, draft: Draft, id: string | undefined, invalid: InputProps['aria-invalid'], disabled: boolean, onDraft: (next: Draft) => void): ReactNode => (
    <Parts
      label={label}
      pattern={pattern}
      locale={locale}
      draft={draft}
      today={today}
      id={id}
      required={control.required}
      invalid={invalid}
      disabled={disabled}
      readOnly={control.readOnly}
      chosen={chosen}
      onDraft={onDraft}
      onOpen={() => toggle(true)}
    />
  )

  return (
    <div
      ref={ref}
      data-component="date-field"
      data-recipe="date-field"
      data-variant={variant ?? 'field'}
      data-size={size}
      data-sliding={sliding}
    >
      <Popover open={open} onOpenChange={toggle}>
        <BaseField.Control
          {...control}
          value={current?.join('/') ?? ''}
          render={(input, { disabled }) =>
            variant === 'button' ? (
              <ButtonField
                input={input}
                form={{ type: 'text' }}
                disabled={disabled}
                off={off}
                text={current ? writeRange(current, locale) : ''}
                placeholder={placeholder}
                rooms={widestSpans(locale)}
                chosen={chosen}
              />
            ) : (
              <TypedField
                input={input}
                form={{ type: 'text' }}
                disabled={disabled}
                off={off}
                box={box}
                popup={popup}
                open={labels.open}
                onLeave={() => reversed && change(inOrder(kept, pattern))}
              >
                {(id, invalid) => (
                  <>
                    {partsOf(labels.from, from, id, invalid, disabled, (next) => change([next, to]))}
                    <span data-slot="between" aria-hidden="true">
                      {rangeMark(locale)}
                    </span>
                    {partsOf(labels.to, to, undefined, invalid, disabled, (next) => change([from, next]))}
                  </>
                )}
              </TypedField>
            )
          }
        />
        <DatePopup label={labels.open} popup={popup} anchor={variant === 'button' ? undefined : box}>
          <div data-slot="choices">
            {presets && <Presets label={presetsLabel} presets={presets} chosen={current} onChoose={choose} />}
            <CalendarRange
              months={RANGE_MONTHS}
              locale={locale}
              labels={labels}
              min={min}
              max={max}
              isDisabled={isDisabled}
              weekStart={weekStart}
              weekLabel={weekLabel}
              today={today}
              value={current}
              onValueChange={choose}
              onStartChange={begin}
            />
          </div>
          <Foot clearLabel={clearLabel} empty={isBlank(from) && isBlank(to)} onClear={() => choose(null)} />
        </DatePopup>
      </Popover>
    </div>
  )
}
