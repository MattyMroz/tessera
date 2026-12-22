'use client'

import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import StarIcon from 'lucide-react/icons/star'
import { useId, useRef, useState, type ComponentProps, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { watchPresses } from '../../behavior/press'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { neighbourInRtl, shareOf, STARS, valueOfKey, valuesOf } from './rating-values'

// ── Constants ─────────────────────────────────────────────────────────────────

export const RATING_VARIANTS = ['plain', 'tiles'] as const

const HIT = '[data-value]:not([data-disabled])'
const RTL = ':dir(rtl)'
const CLEARING: readonly string[] = ['Backspace', 'Delete']

// ── Types ─────────────────────────────────────────────────────────────────────

type OwnKeys = 'children' | 'defaultValue' | 'role'

type FormProps = Pick<BaseRadioGroup.Props<number | null>, 'disabled' | 'required' | 'name' | 'form'>

export type RatingVariant = (typeof RATING_VARIANTS)[number]

export type RatingProps = Unstyled<ComponentProps<'div'>, OwnKeys> & FormProps & {
  readonly variant?: RatingVariant
  readonly value?: number | null
  readonly defaultValue?: number | null
  readonly onValueChange?: (value: number | null) => void
  readonly valueLabel: (value: number, count: number) => string
  readonly count?: number
  readonly halves?: boolean
  readonly clearable?: boolean
  readonly readOnly?: boolean
  readonly words?: readonly string[]
  readonly icon?: ReactNode
  readonly size?: Choices['size']
}

type StarProps = { readonly at: number; readonly shown: number; readonly kept?: number; readonly icon: ReactNode; readonly children?: ReactNode }

type GroupKeys = NonNullable<ComponentProps<typeof BaseRadioGroup>['onKeyDown']>

// ── Parts ─────────────────────────────────────────────────────────────────────

function Star({ at, shown, kept, icon, children }: StarProps) {
  const share = shareOf(shown, at)
  return (
    <span data-slot="star" data-on={share > 0 ? '' : undefined}>
      <span data-slot="glyph" style={{ '--ts-i-start': at - 1 } satisfies InstanceValues as CSSProperties} aria-hidden="true">
        <span data-slot="empty">{icon}</span>
        {kept !== undefined && (
          <span data-slot="kept" style={{ '--ts-i-value': shareOf(kept, at) } satisfies InstanceValues as CSSProperties}>
            {icon}
          </span>
        )}
        <span data-slot="full" style={{ '--ts-i-value': share } satisfies InstanceValues as CSSProperties}>
          {icon}
        </span>
      </span>
      {children}
    </span>
  )
}

function Words({ words, shown }: { readonly words: readonly string[]; readonly shown: number }) {
  const at = Math.ceil(shown)
  return (
    <span data-slot="words" aria-hidden="true">
      {words.map((word, index) => (
        <span key={index} data-slot="word" data-shown={index === at ? '' : undefined}>
          {word}
        </span>
      ))}
    </span>
  )
}

function valueAt(hit: Element | null | undefined): number | null {
  return hit ? Number(hit.getAttribute('data-value')) : null
}

function valueUnder({ pointerType, target, clientX, clientY, currentTarget }: PointerEvent<HTMLElement>): number | null {
  const under = pointerType === 'mouse' ? target : currentTarget.ownerDocument.elementFromPoint(clientX, clientY)
  const hit = under instanceof Element ? under.closest(HIT) : null
  return currentTarget.contains(hit) ? valueAt(hit) : null
}

// ── Rating ────────────────────────────────────────────────────────────────────

export function Rating({
  variant: wantedVariant,
  value,
  defaultValue,
  onValueChange,
  valueLabel,
  count: wantedCount,
  halves: wantedHalves,
  clearable,
  readOnly,
  words,
  icon: glyph,
  size,
  id,
  disabled,
  required,
  name,
  form,
  onKeyDown,
  ...props
}: RatingProps) {
  const [own, setOwn] = useState(defaultValue ?? null)
  const [pointed, setPointed] = useState<number | null>(null)
  const before = useRef<number | null>(null)
  const ownId = useId()
  const variant = wantedVariant ?? 'plain'
  const count = wantedCount ?? STARS
  const halves = wantedHalves ?? false
  const chosen = value === undefined ? own : value
  const shown = pointed ?? chosen ?? 0
  const icon = glyph ?? <StarIcon />
  const stars = Array.from({ length: count }, (_, index) => index + 1)
  const look = { 'data-component': 'rating', 'data-recipe': 'rating', 'data-variant': variant, 'data-size': size } as const
  const row = { 'data-slot': 'stars', 'data-join': variant === 'tiles' ? 'x' : undefined } as const

  if (readOnly) {
    const { 'aria-label': label, 'aria-labelledby': labelledBy } = props
    return (
      <div
        {...props}
        id={id ?? ownId}
        role="img"
        aria-label={[label, valueLabel(shown, count)].filter(Boolean).join(', ')}
        aria-labelledby={labelledBy === undefined ? undefined : `${labelledBy} ${id ?? ownId}`}
        {...look}
      >
        <span {...row}>
          {stars.map((at) => (
            <Star key={at} at={at} shown={shown} icon={icon} />
          ))}
        </span>
        {words !== undefined && <Words words={words} shown={shown} />}
      </div>
    )
  }

  const choose = (next: number | null): void => {
    if (next === chosen) return
    setOwn(next)
    onValueChange?.(next)
  }

  const press: GroupKeys = (event) => {
    onKeyDown?.(event)
    const group = event.currentTarget
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || !group.querySelector(HIT)) return
    if (clearable && CLEARING.includes(event.key)) {
      event.preventDefault()
      choose(null)
      return
    }
    const from = valueAt(group.ownerDocument.activeElement?.closest(HIT))
    const beside = from !== null && group.matches(RTL) ? neighbourInRtl(event.key, from, count, halves) : undefined
    const next = beside ?? valueOfKey(event.key, count, halves)
    if (next === undefined) return
    event.preventDefault()
    event.preventBaseUIHandler()
    choose(next)
    group.querySelector<HTMLElement>(`[data-value="${next}"]`)?.focus()
  }

  const point = (event: PointerEvent<HTMLSpanElement>): void => {
    const at = valueUnder(event)
    if (at !== null) setPointed(at)
  }

  const clear = (event: MouseEvent, at: number): void => {
    if (!clearable || event.detail === 0 || before.current !== at) return
    event.preventDefault()
    choose(null)
    setPointed(null)
  }

  return (
    <BaseRadioGroup<number | null>
      {...props}
      id={id}
      disabled={disabled}
      required={required}
      name={name}
      form={form}
      value={chosen}
      onValueChange={choose}
      onKeyDown={press}
      {...look}
    >
      <span
        {...row}
        onPointerDown={(event) => {
          before.current = chosen
          point(event)
        }}
        onPointerMove={point}
        onPointerUp={(event) => {
          const at = valueUnder(event)
          if (event.pointerType !== 'mouse' && at !== null && at !== before.current) choose(at)
        }}
        onPointerLeave={() => setPointed(null)}
        onPointerCancel={() => setPointed(null)}
      >
        {stars.map((star) => (
          <Star key={star} at={star} shown={shown} kept={pointed === null ? 0 : (chosen ?? 0)} icon={icon}>
            {valuesOf(star, halves).map((at) => (
              <BaseRadio.Root
                key={at}
                ref={watchPresses}
                value={at}
                aria-label={valueLabel(at, count)}
                onClick={(event) => clear(event, at)}
                data-slot="hit"
                data-value={at}
                data-focus="inset"
                data-press=""
              />
            ))}
          </Star>
        ))}
      </span>
      {words !== undefined && <Words words={words} shown={shown} />}
    </BaseRadioGroup>
  )
}
