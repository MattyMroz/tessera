'use client'

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { createContext, useId, useLayoutEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import { watchPresses } from '../../behavior/press'
import { composeRefs } from '../../parts/compose-refs'
import { useHost } from '../../parts/slot'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { Mark } from '../checkbox/checkbox'

// ── Constants ─────────────────────────────────────────────────────────────────

const TARGET = "[data-slot='target']"

// ── Types ─────────────────────────────────────────────────────────────────────

export const CHOICE_CARD_VARIANTS = ['cut', 'row', 'slide'] as const

export type ChoiceCardVariant = (typeof CHOICE_CARD_VARIANTS)[number]

type GroupProps = {
  readonly 'aria-label'?: string
  readonly 'aria-labelledby'?: string
  readonly name?: string
  readonly disabled?: boolean
  readonly columns?: 1 | 2 | 3 | 4
  readonly size?: Choices['size']
  readonly ref?: Ref<HTMLDivElement>
  readonly children: ReactNode
}

type OneProps = GroupProps & {
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (value: string) => void
  readonly required?: boolean
}

type ManyProps = GroupProps & {
  readonly value?: string[]
  readonly defaultValue?: string[]
  readonly onValueChange?: (value: string[]) => void
}

type SlideProps = OneProps & { readonly sliding?: Choices['sliding'] }

export type ChoiceCardGroupProps =
  | (OneProps & { readonly multiple?: false; readonly variant?: 'cut' | 'row'; readonly sliding?: undefined })
  | (ManyProps & { readonly multiple: true; readonly variant?: 'cut' | 'row'; readonly sliding?: undefined })
  | (SlideProps & { readonly multiple?: false; readonly variant: 'slide' })

export type ChoiceCardProps = {
  readonly value: string
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly trail?: ReactNode
  readonly media?: ReactNode
  readonly disabled?: boolean
}

type Group = { readonly multiple: boolean; readonly variant: ChoiceCardVariant; readonly name?: string | undefined }

type MarkProps = Pick<ChoiceCardProps, 'value' | 'disabled'> & { readonly 'aria-labelledby': string; readonly 'aria-describedby': string | undefined }

const GroupContext = createContext<Group | null>(null)

// ── Cards ─────────────────────────────────────────────────────────────────────

function CardMark({ disabled, ...props }: MarkProps) {
  const { multiple, variant, name } = useHost(GroupContext, 'ChoiceCardGroup', 'ChoiceCard')
  const shared = { ...props, disabled: disabled ?? false }
  if (variant === 'slide') return <BaseRadio.Root {...shared} data-slot="target" data-focus="inset" />
  if (multiple) {
    return (
      <BaseCheckbox.Root {...shared} ref={watchPresses} name={name} data-recipe="control" data-slot="box" data-focus="outer">
        <Mark kind="check" />
      </BaseCheckbox.Root>
    )
  }
  return (
    <BaseRadio.Root {...shared} ref={watchPresses} data-recipe="control" data-slot="box" data-focus="outer">
      <Mark kind="dot" />
    </BaseRadio.Root>
  )
}

export function ChoiceCard({ value, title, description, trail, media, disabled }: ChoiceCardProps) {
  const { variant } = useHost(GroupContext, 'ChoiceCardGroup', 'ChoiceCard')
  const id = useId()
  const [titleId, trailId, descriptionId] = [`${id}-title`, `${id}-trail`, `${id}-description`]
  const details = [...(trail == null ? [] : [trailId]), ...(description == null ? [] : [descriptionId])].join(' ')
  const plain = variant === 'slide'
  return (
    <label
      data-slot="choice"
      data-recipe="choice-card"
      data-variant={variant}
      data-cut={variant === 'cut' ? 'start' : undefined}
      data-surface={plain ? undefined : ''}
      data-inset={plain ? undefined : 'card-small'}
    >
      {!plain && (
        <span data-slot="plate" aria-hidden="true">
          <span data-slot="rise" />
        </span>
      )}
      {media != null && (
        <span data-slot="media">
          <span data-slot="picture">{media}</span>
        </span>
      )}
      <CardMark value={value} disabled={disabled} aria-labelledby={titleId} aria-describedby={details === '' ? undefined : details} />
      <span data-slot="head">
        <span id={titleId} data-slot="title" data-recipe="text" data-variant="label">
          {title}
        </span>
        {trail != null && (
          <span id={trailId} data-slot="trail" data-recipe="text" data-variant="label" data-numeric="">
            {trail}
          </span>
        )}
      </span>
      {description != null && (
        <span id={descriptionId} data-slot="description" data-recipe="text" data-variant="description">
          {description}
        </span>
      )}
    </label>
  )
}

// ── Groups ────────────────────────────────────────────────────────────────────

function OneGroup({ variant, columns, size, onValueChange, children, ...props }: OneProps & { readonly variant: ChoiceCardVariant }) {
  return (
    <GroupContext value={{ multiple: false, variant }}>
      <BaseRadioGroup<string> {...props} onValueChange={(next) => onValueChange?.(next)} data-component="choice-card" data-columns={columns} data-size={size}>
        {children}
      </BaseRadioGroup>
    </GroupContext>
  )
}

function ManyGroup({ variant, columns, size, name, onValueChange, children, ...props }: ManyProps & { readonly variant: ChoiceCardVariant }) {
  return (
    <GroupContext value={{ multiple: true, variant, name }}>
      <BaseCheckboxGroup {...props} onValueChange={(next) => onValueChange?.(next)} data-component="choice-card" data-columns={columns} data-size={size}>
        {children}
      </BaseCheckboxGroup>
    </GroupContext>
  )
}

function SlideGroup({ value, defaultValue, onValueChange, columns, size, sliding, ref, children, ...props }: SlideProps) {
  const [own, setOwn] = useState(defaultValue)
  const chosen = value ?? own
  const root = useRef<HTMLDivElement>(null)
  const active = usePill({ axis: 'x', items: TARGET })
  const hover = usePill({ axis: 'x', items: TARGET, hover: true })

  useLayoutEffect(() => {
    const target = root.current?.querySelector<HTMLElement>(`${TARGET}[aria-checked='true']`) ?? null
    active.select(target, null)
    hover.select(null, target)
  }, [active, hover, chosen])

  return (
    <GroupContext value={{ multiple: false, variant: 'slide' }}>
      <BaseRadioGroup<string | undefined>
        {...props}
        ref={composeRefs(ref, root, active.container, hover.container)}
        value={chosen}
        onValueChange={(next) => {
          if (next === undefined) return
          setOwn(next)
          onValueChange?.(next)
        }}
        data-component="choice-card"
        data-columns={columns}
        data-size={size}
        data-sliding={sliding}
        data-recipe="surface"
        data-level="sunken"
        data-surface="track"
        data-inset="inset"
      >
        <Pill variant="hover" pill={hover.pill} />
        <Pill variant="raised" pill={active.pill} />
        {children}
      </BaseRadioGroup>
    </GroupContext>
  )
}

export function ChoiceCardGroup({ multiple, variant, sliding, ...props }: ChoiceCardGroupProps) {
  if (variant === 'slide') return <SlideGroup {...(props as OneProps)} {...(sliding ? { sliding } : {})} />
  if (multiple) return <ManyGroup {...(props as ManyProps)} variant={variant ?? 'cut'} />
  return <OneGroup {...(props as OneProps)} variant={variant ?? 'cut'} />
}
