'use client'

import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'
import { Children, useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import { watchPresses } from '../../behavior/press'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { ButtonGroup } from '../button-group/button-group'
import { Button } from '../button/button'
import { driveCarousel, revealThumb, type CarouselDrive } from './carousel-drive'
import { MOST_DOTS } from './carousel-values'

// ── Constants ─────────────────────────────────────────────────────────────────

export const CAROUSEL_VARIANTS = ['row', 'focus', 'single'] as const

export const CAROUSEL_INDICATORS = ['dots', 'count', 'none'] as const

const RTL = ':dir(rtl)'
const SEAT = "[data-slot='seat']"
const THUMB = "[data-slot='thumb']"
const CURRENT = '[data-current]'

// ── Types ─────────────────────────────────────────────────────────────────────

export type CarouselVariant = (typeof CAROUSEL_VARIANTS)[number]

export type CarouselIndicator = (typeof CAROUSEL_INDICATORS)[number]

export type CarouselProps = Unstyled<ComponentProps<'section'>, 'children' | 'aria-label' | 'title' | 'defaultValue'> & {
  readonly 'aria-label': string
  readonly previousLabel: string
  readonly nextLabel: string
  readonly placeLabel: (at: number, count: number) => string
  readonly roleLabels?: { readonly carousel: string; readonly slide: string }
  readonly variant?: CarouselVariant
  readonly indicator?: CarouselIndicator
  readonly title?: ReactNode
  readonly thumbs?: readonly ReactNode[]
  readonly value?: number
  readonly defaultValue?: number
  readonly onValueChange?: (value: number) => void
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

type MarksProps = {
  readonly at: number
  readonly stops: readonly number[]
  readonly placeLabel: CarouselProps['placeLabel']
  readonly onGo: (index: number) => void
}

type ArrowProps = { readonly label: string; readonly blocked: boolean; readonly icon: ReactNode; readonly onClick: () => void }

// ── Marks ─────────────────────────────────────────────────────────────────────

function Dots({ at, stops, placeLabel, onGo }: MarksProps) {
  const row = useRef<HTMLDivElement>(null)
  const { container, pill, select } = usePill({ axis: 'x', items: SEAT })

  useLayoutEffect(() => {
    select(row.current?.querySelector<HTMLElement>(`${SEAT}${CURRENT}`) ?? null, null)
  })

  return (
    <div ref={composeRefs(row, container)} data-slot="dots">
      {stops.map((stop, index) => (
        <button
          key={stop}
          ref={watchPresses}
          type="button"
          tabIndex={-1}
          aria-label={placeLabel(index + 1, stops.length)}
          aria-current={stop === at ? 'true' : undefined}
          onClick={() => onGo(stop)}
          data-slot="dot"
          data-press=""
        >
          <span data-slot="seat" data-current={stop === at ? '' : undefined}>
            <span data-slot="mark" />
          </span>
        </button>
      ))}
      <Pill variant="solid" pill={pill} />
    </div>
  )
}

function Count({ at, stops, placeLabel }: Omit<MarksProps, 'onGo'>) {
  const count = stops.length
  return (
    <span data-slot="count" data-recipe="text" data-variant="description" data-numeric="">
      <span data-slot="widest" aria-hidden="true">
        {placeLabel(count, count)}
      </span>
      <span aria-live="polite" data-slot="place">
        {placeLabel(Math.max(0, stops.indexOf(at)) + 1, count)}
      </span>
    </span>
  )
}

function Thumbs({ at, thumbs, placeLabel, onGo }: Omit<MarksProps, 'stops'> & { readonly thumbs: readonly ReactNode[] }) {
  const strip = useRef<HTMLDivElement>(null)
  const active = usePill({ axis: 'x', items: THUMB })
  const hover = usePill({ axis: 'x', items: THUMB, hover: true })

  useLayoutEffect(() => {
    const thumb = strip.current?.querySelector<HTMLElement>(`${THUMB}${CURRENT}`) ?? null
    active.select(thumb, null)
    hover.select(null, thumb)
  })

  useLayoutEffect(() => {
    const thumb = strip.current?.querySelectorAll<HTMLElement>(THUMB)[at]
    if (strip.current && thumb) revealThumb(strip.current, thumb)
  }, [at])

  return (
    <div data-slot="strip">
      <div ref={composeRefs(strip, active.container, hover.container)} data-slot="viewport">
        <Pill variant="hover" pill={hover.pill} />
        <Pill variant="active" pill={active.pill} />
        {thumbs.map((thumb, index) => (
          <button
            key={index}
            ref={watchPresses}
            type="button"
            tabIndex={-1}
            aria-label={placeLabel(index + 1, thumbs.length)}
            aria-current={index === at ? 'true' : undefined}
            onClick={() => onGo(index)}
            data-slot="thumb"
            data-current={index === at ? '' : undefined}
            data-press=""
          >
            <span data-slot="picture" aria-hidden="true">
              {thumb}
            </span>
            <span data-slot="number" aria-hidden="true">
              {index + 1}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Arrow({ label, blocked, ...props }: ArrowProps) {
  return <Button {...props} variant="soft" aria-label={label} aria-disabled={blocked || undefined} data-slot="arrow" />
}

// ── Carousel ──────────────────────────────────────────────────────────────────

export function Carousel({
  'aria-label': label,
  previousLabel,
  nextLabel,
  placeLabel,
  roleLabels,
  variant: wantedVariant,
  indicator,
  title,
  thumbs,
  value,
  defaultValue,
  onValueChange,
  size,
  sliding,
  children,
  ...props
}: CarouselProps) {
  const variant = wantedVariant ?? 'row'
  const slides = Children.toArray(children)
  const count = slides.length
  const lane = useRef<HTMLDivElement>(null)
  const drive = useRef<CarouselDrive | null>(null)
  const changed = useRef(onValueChange)
  const [first] = useState(value ?? defaultValue ?? 0)
  const [at, setAt] = useState(first)
  const [stops, setStops] = useState<readonly number[]>(() => slides.map((_, index) => index))
  const centered = variant === 'focus'
  const shown = indicator ?? (variant === 'row' ? 'none' : stops.length > MOST_DOTS ? 'count' : 'dots')

  useLayoutEffect(() => {
    changed.current = onValueChange
  })

  useLayoutEffect(() => {
    if (!lane.current) return
    const driven = driveCarousel(lane.current, {
      centered,
      first,
      onStops: setStops,
      onPlace: (index) => {
        setAt(index)
        changed.current?.(index)
      },
    })
    drive.current = driven
    return () => {
      driven.disconnect()
      drive.current = null
    }
  }, [centered, count, first])

  useLayoutEffect(() => {
    if (value !== undefined) drive.current?.go(value)
  }, [value])

  const go = (index: number): void => drive.current?.go(index)
  const step = (way: 1 | -1): void => drive.current?.step(way)

  const press = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return
    const forward = event.currentTarget.matches(RTL) ? 'ArrowLeft' : 'ArrowRight'
    const backward = event.currentTarget.matches(RTL) ? 'ArrowRight' : 'ArrowLeft'
    if (event.key === forward) step(1)
    else if (event.key === backward) step(-1)
    else if (event.key === 'Home') go(0)
    else if (event.key === 'End') go(count - 1)
    else return
    event.preventDefault()
  }


  const marks = { at, stops, placeLabel, onGo: go }
  const previous = <Arrow label={previousLabel} blocked={at === stops[0]} icon={<ChevronLeft />} onClick={() => step(-1)} />
  const next = <Arrow label={nextLabel} blocked={at === stops.at(-1)} icon={<ChevronRight />} onClick={() => step(1)} />
  const mark = thumbs !== undefined ? <Thumbs {...marks} thumbs={thumbs} /> : shown === 'dots' ? <Dots {...marks} /> : shown === 'count' ? <Count {...marks} /> : null
  const alone = stops.length <= 1

  return (
    <section
      {...props}
      aria-label={label}
      aria-roledescription={roleLabels?.carousel}
      data-component="carousel"
      data-recipe="carousel"
      data-variant={variant}
      data-size={size}
      data-sliding={sliding}
    >
      {title != null && (
        <div data-slot="head">
          <div data-slot="title">{title}</div>
          {!alone && (
            <div data-slot="tools">
              {mark}
              <ButtonGroup aria-label={label}>
                {previous}
                {next}
              </ButtonGroup>
            </div>
          )}
        </div>
      )}
      <div ref={lane} role="group" aria-label={label} tabIndex={0} onKeyDown={press} data-slot="viewport" data-focus="outer" data-still={alone ? '' : undefined}>
        {slides.map((slide, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription={roleLabels?.slide}
            aria-label={placeLabel(index + 1, count)}
            inert={centered && index !== at}
            data-slot="slide"
            data-current={index === at ? '' : undefined}
          >
            {slide}
          </div>
        ))}
      </div>
      {title == null && !alone && (
        <div data-slot="foot">
          {previous}
          {mark}
          {next}
        </div>
      )}
    </section>
  )
}
