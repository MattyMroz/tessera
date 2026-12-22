'use client'

import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'
import {
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
  type SyntheticEvent,
} from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { InstanceValues } from '../../parts/instance'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { Button } from '../button/button'
import {
  firstDayOf,
  monthOf,
  nearestDay,
  readDay,
  shiftMonth,
  spanOf,
  todayText,
  weekdayNames,
  weekNumber,
  weekStartOf,
  type Bounds,
  type Span,
} from './calendar-dates'
import { createDayInk } from './calendar-ink'
import { bandIn, canTurn, dayIn, idAfter, idIn, inYear, isBlocked, previewOf, sheetOf, stopIn, titleOf, turned, type Band, type Cell, type Place, type View } from './calendar-sheet'

// ── Types ─────────────────────────────────────────────────────────────────────

export type CalendarSpan = Span

export type CalendarLabels = { readonly previous: string; readonly next: string; readonly choose: string }

export type CalendarLook = {
  readonly locale: string
  readonly labels: CalendarLabels
  readonly min?: string | undefined
  readonly max?: string | undefined
  readonly isDisabled?: ((day: string) => boolean) | undefined
  readonly months?: 1 | 2
  readonly weekLabel?: string | undefined
  readonly weekStart?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | undefined
  readonly defaultMonth?: string
  readonly onMonthChange?: (month: string) => void
  readonly today?: string | undefined
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly 'aria-label'?: string
  readonly ref?: Ref<HTMLDivElement>
}

export type CalendarProps = CalendarLook & {
  readonly value?: string | null
  readonly defaultValue?: string | null
  readonly onValueChange?: (value: string) => void
}

export type CalendarRangeProps = CalendarLook & {
  readonly value?: CalendarSpan | null
  readonly defaultValue?: CalendarSpan | null
  readonly onValueChange?: (value: CalendarSpan) => void
  readonly onStartChange?: (start: string | null) => void
}

type SheetsProps = CalendarLook & {
  readonly shown: Span | null
  readonly ends: Span | null
  readonly onChoose: (day: string) => void
  readonly onOver?: ((day: string | null) => void) | undefined
  readonly onCancel?: (() => void) | undefined
}

type Zoom = { readonly view: Exclude<View, 'days'>; readonly day: string }

type PanelProps = {
  readonly month: string
  readonly spare: { readonly previous: boolean; readonly next: boolean }
  readonly solo: boolean
  readonly place: Place
  readonly bounds: Bounds
  readonly labels: CalendarLabels
  readonly isDisabled: ((day: string) => boolean) | undefined
  readonly weekLabel: string | undefined
  readonly today: string | null
  readonly stop: string
  readonly shown: Span | null
  readonly ends: Span | null
  readonly onTurn: (month: string) => void
  readonly onChoose: (day: string) => void
  readonly onMove: (day: string) => void
  readonly onCancel: (() => void) | undefined
  readonly onFocusNext: (selector: string) => void
  readonly onShown: () => void
}

const DAY = "[data-slot='day']"
const TAB_STOP = `${DAY}[tabindex='0']`
const RTL = ':dir(rtl)'
const NOT_YET = '2026-01'

// ── Cells ─────────────────────────────────────────────────────────────────────

function idAt(target: EventTarget | null): string | null {
  const day = target instanceof Element ? target.closest<HTMLButtonElement>(DAY) : null
  return day && day.ariaDisabled !== 'true' ? day.value : null
}

type DayProps = {
  readonly cell: Cell
  readonly stop: boolean
  readonly selected: boolean
  readonly today: boolean
  readonly blocked: boolean
  readonly dimmed: boolean
}

function Day({ cell, stop, selected, today, blocked, dimmed }: DayProps) {
  return (
    <button
      type="button"
      role="gridcell"
      value={cell.id}
      tabIndex={stop ? 0 : -1}
      disabled={blocked}
      aria-label={cell.name}
      aria-selected={selected}
      aria-current={today ? 'date' : undefined}
      aria-disabled={dimmed || undefined}
      data-slot="day"
      data-recipe="control"
      data-variant="ghost"
      data-focus="outer"
    >
      <span data-slot="label">{cell.text}</span>
    </button>
  )
}

function RowBand({ band }: { readonly band: Band }) {
  return (
    <span
      data-slot="band"
      data-opens={band.opens ? '' : undefined}
      data-closes={band.closes ? '' : undefined}
      style={{ '--ts-i-start': band.start, '--ts-i-value': band.length } satisfies InstanceValues as CSSProperties}
      aria-hidden="true"
    />
  )
}

// ── Panels ────────────────────────────────────────────────────────────────────

type StepProps = { readonly name: string; readonly spare: boolean; readonly blocked: boolean; readonly icon: ReactNode; readonly onStep: () => void }

function Step({ name, spare, blocked, icon, onStep }: StepProps) {
  return (
    <span data-slot="turn" data-spare={spare ? '' : undefined}>
      <Button data-slot="step" aria-label={name} aria-disabled={blocked || undefined} icon={icon} onClick={onStep} />
    </span>
  )
}

function Panel({ month, spare, solo, place, bounds, labels, isDisabled, weekLabel, today, stop, shown, ends, onTurn, onChoose, onMove, onCancel, onFocusNext, onShown }: PanelProps) {
  useLayoutEffect(onShown)
  const [zoom, setZoom] = useState<Zoom | null>(null)
  const view = zoom?.view ?? 'days'
  const day = zoom?.day ?? firstDayOf(month)
  const { title, rows } = sheetOf(view, day, place)
  const cursor = zoom ? idIn(nearestDay(day, bounds), view) : stop
  const weekly = view === 'days' ? weekLabel : undefined

  const turn = (by: number): void => {
    const next = turned(view, day, by)
    if (zoom) setZoom({ ...zoom, day: next })
    else onTurn(monthOf(next))
  }
  const leave = (): void => {
    setZoom(null)
    onFocusNext(TAB_STOP)
  }
  const choose = (event: SyntheticEvent): void => {
    const id = idAt(event.target)
    if (id === null) return
    if (!zoom) onChoose(id)
    else if (zoom.view === 'months') {
      onTurn(id)
      leave()
    } else {
      const next = nearestDay(inYear(day, id), bounds)
      setZoom({ view: 'months', day: next })
      onFocusNext(`${DAY}[value='${monthOf(next)}']`)
    }
  }
  const press = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Escape' && (zoom || onCancel)) {
      event.stopPropagation()
      if (zoom) leave()
      else onCancel?.()
      return
    }
    const from = event.target instanceof Element ? event.target.closest<HTMLButtonElement>(DAY) : null
    const next = from && idAfter(view, from.value, event, place.weekStart, event.currentTarget.matches(RTL))
    if (!next) return
    event.preventDefault()
    if (!zoom) onMove(nearestDay(next, bounds))
    else if (!isBlocked(next, view, bounds)) {
      setZoom({ ...zoom, day: dayIn(next) })
      onFocusNext(`${DAY}[value='${next}']`)
    }
  }
  const step = (by: -1 | 1, name: string, icon: ReactNode, hidden: boolean): ReactNode => (
    <Step
      name={`${name}, ${titleOf(view, turned(view, day, by), place.locale)}`}
      spare={hidden && !zoom}
      blocked={!canTurn(view, day, by, bounds)}
      icon={icon}
      onStep={() => turn(by)}
    />
  )

  return (
    <div data-slot="month" data-later={spare.previous ? '' : undefined} onKeyDown={press}>
      <div data-slot="header">
        {step(-1, labels.previous, <ChevronLeft />, spare.previous)}
        <Button
          data-slot="title"
          aria-label={`${title}, ${labels.choose}`}
          onClick={() => setZoom(view === 'years' ? null : { view: view === 'days' ? 'months' : 'years', day })}
        >
          <span aria-live="polite">{title}</span>
        </Button>
        {step(1, labels.next, <ChevronRight />, spare.next)}
      </div>
      <div role="grid" aria-label={title} data-slot="sheet" data-view={view} onClick={choose}>
        {view === 'days' && (
          <div role="row" data-slot="row">
            {weekly !== undefined && (
              <span role="columnheader" data-slot="weekday">
                {weekly}
              </span>
            )}
            {weekdayNames(place.locale, place.weekStart).map(({ short, long }) => (
              <span key={long} role="columnheader" aria-label={long} data-slot="weekday">
                {short}
              </span>
            ))}
          </div>
        )}
        {rows.map((row) => {
          const cells = solo ? row : row.map((cell) => (cell.outside ? null : cell))
          const band = view === 'days' && shown && ends ? bandIn(cells, shown, ends) : null
          return (
            <div key={row[0]?.id} role="row" data-slot="row">
              {weekly !== undefined && (
                <span role="rowheader" data-slot="week">
                  {weekNumber(
                    row.map(({ id }) => id),
                    place.weekStart,
                  )}
                </span>
              )}
              {cells.map((cell, column) => {
                const now = cell !== null && today !== null && cell.id === idIn(today, view)
                return (
                  <div
                    key={row[column]?.id}
                    role={cell ? 'presentation' : 'gridcell'}
                    data-slot="cell"
                    data-today={now ? '' : undefined}
                    data-outside={cell?.outside ? '' : undefined}
                  >
                    {band?.column === column && <RowBand band={band} />}
                    {cell && (
                      <Day
                        cell={cell}
                        stop={cell.id === cursor && !cell.outside}
                        selected={shown !== null && cell.id >= idIn(shown[0], view) && cell.id <= idIn(shown[1], view)}
                        today={now}
                        blocked={isBlocked(cell.id, view, bounds)}
                        dimmed={view === 'days' && isDisabled?.(cell.id) === true}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Sheets ────────────────────────────────────────────────────────────────────

function never(): () => void {
  return () => undefined
}

function todayOnDevice(): string | null {
  return todayText(new Date())
}

function unknownDay(): string | null {
  return null
}

function Sheets({
  locale,
  labels,
  min,
  max,
  isDisabled,
  months,
  weekLabel,
  weekStart,
  defaultMonth,
  onMonthChange,
  today,
  size,
  sliding,
  ref,
  shown,
  ends,
  onChoose,
  onOver,
  onCancel,
  'aria-label': label,
}: SheetsProps) {
  const device = useSyncExternalStore(never, todayOnDevice, unknownDay)
  const marked = today ?? device
  const bounds: Bounds = { min, max }
  const place: Place = { locale, weekStart: weekStart ?? weekStartOf(locale) }
  const count = months ?? 1
  const [open, setOpen] = useState(defaultMonth ?? (ends ? monthOf(ends[0]) : null))
  const [focused, setFocused] = useState<string | null>(null)
  const [seen, setSeen] = useState(ends?.join())
  const first = open ?? (marked === null ? null : monthOf(nearestDay(marked, bounds)))
  const panels = Array.from({ length: count }, (_, offset) => shiftMonth(first ?? NOT_YET, offset))
  const stop = stopIn(panels, [focused, ...(ends ?? []), marked], bounds)

  const root = useRef<HTMLDivElement>(null)
  const wanted = useRef<string | null>(null)
  const hover = usePill({ axis: 'x', items: DAY, hover: true })
  const from = usePill({ axis: 'x', items: DAY })
  const to = usePill({ axis: 'x', items: DAY })
  const [inks] = useState(() => ({ from: createDayInk('data-from'), to: createDayInk('data-to') }))

  if (ends?.join() !== seen) {
    setSeen(ends?.join())
    if (ends && !ends.some((day) => panels.includes(monthOf(day)))) setOpen(monthOf(ends[0]))
  }

  const settle = (): void => {
    const container = root.current
    if (!container) return
    const plate = (day: string | undefined): HTMLElement | null => {
      if (day === undefined) return null
      const ids = [day, idIn(day, 'months'), idIn(day, 'years')]
      return ids.map((id) => container.querySelector<HTMLElement>(`${DAY}[value='${id}']`)).find(Boolean) ?? null
    }
    const [start, end] = [plate(ends?.[0]), plate(ends?.[1])]
    from.select(start, null)
    to.select(end, null)
    hover.select(null, end)
    inks.from.move(start)
    inks.to.move(end)
    if (wanted.current === null) return
    container.querySelector<HTMLElement>(wanted.current)?.focus()
    wanted.current = null
  }

  useLayoutEffect(settle)
  const turn = (month: string): void => {
    if (panels[0] === month) return
    setOpen(month)
    onMonthChange?.(month)
  }
  const focusNext = (selector: string): void => {
    wanted.current = selector
  }
  const move = (day: string): void => {
    setFocused(day)
    onOver?.(day)
    focusNext(`${DAY}[value='${day}']`)
    const month = monthOf(day)
    if (panels.includes(month)) return
    turn(month < (panels[0] ?? month) ? month : shiftMonth(month, 1 - count))
  }
  const choose = (day: string): void => {
    setFocused(day)
    onChoose(day)
  }
  const pass = (event: PointerEvent): void => {
    const day = idAt(event.target)
    if (day !== null && readDay(day)) onOver?.(day)
  }

  return (
    <div
      ref={ref}
      role={label === undefined ? undefined : 'group'}
      aria-label={label}
      data-component="calendar"
      data-recipe="calendar"
      data-weeks={weekLabel === undefined ? undefined : ''}
      data-pending={first === null ? '' : undefined}
      data-size={size}
      data-sliding={sliding}
    >
      <div
        ref={composeRefs(root, hover.container, from.container, to.container)}
        data-slot="viewport"
        onPointerOver={onOver && pass}
        onPointerLeave={onOver && (() => onOver(null))}
      >
        <Pill variant="hover" pill={hover.pill} />
        <Pill variant="solid" pill={from.pill} />
        <Pill variant="solid" pill={to.pill} />
        {panels.map((month, offset) => (
          <Panel
            key={offset}
            month={month}
            spare={{ previous: offset > 0, next: offset < count - 1 }}
            solo={count === 1}
            place={place}
            bounds={bounds}
            labels={labels}
            isDisabled={isDisabled}
            weekLabel={weekLabel}
            today={marked}
            stop={stop}
            shown={shown}
            ends={ends}
            onTurn={(next) => turn(shiftMonth(next, -offset))}
            onChoose={choose}
            onMove={move}
            onCancel={onCancel}
            onFocusNext={focusNext}
            onShown={settle}
          />
        ))}
      </div>
    </div>
  )
}

// ── Calendars ─────────────────────────────────────────────────────────────────

export function Calendar({ value, defaultValue, onValueChange, ...look }: CalendarProps) {
  const [own, setOwn] = useState(defaultValue ?? null)
  const day = value === undefined ? own : value
  const chosen: Span | null = day !== null && readDay(day) ? [day, day] : null
  const choose = (next: string): void => {
    setOwn(next)
    onValueChange?.(next)
  }
  return <Sheets {...look} shown={chosen} ends={chosen} onChoose={choose} />
}

export function CalendarRange({ value, defaultValue, onValueChange, onStartChange, ...look }: CalendarRangeProps) {
  const [own, setOwn] = useState(defaultValue ?? null)
  const [start, setStart] = useState<string | null>(null)
  const [over, setOver] = useState<string | null>(null)
  const span = value === undefined ? own : value
  const begin = (day: string | null): void => {
    setStart(day)
    setOver(day)
    onStartChange?.(day)
  }
  const choose = (day: string): void => {
    if (start === null) {
      begin(day)
      return
    }
    const next = spanOf(start, day)
    begin(null)
    setOwn(next)
    onValueChange?.(next)
  }
  return (
    <Sheets
      {...look}
      shown={previewOf(start, over, span)}
      ends={start === null ? span : [start, start]}
      onChoose={choose}
      onOver={start === null ? undefined : setOver}
      onCancel={start === null ? undefined : () => begin(null)}
    />
  )
}
