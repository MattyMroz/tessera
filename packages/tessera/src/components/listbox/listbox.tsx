'use client'

import { ListboxPreview as BaseListbox } from '@base-ui/react/listbox'
import { memo, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { titleWhenCut } from '../../behavior/title-when-cut'
import { composeRefs } from '../../parts/compose-refs'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import type { MarkKind } from '../checkbox/checkbox'
import { ListRow } from '../menu/menu'
import { ScrollArea } from '../scroll-area/scroll-area'
import { revealChosen } from './listbox-reveal'
import { blocksOf, isGroup, type Block, type ListboxEntry, type ListboxOption } from './listbox-rows'

export type { ListboxEntry, ListboxGroup, ListboxOption } from './listbox-rows'

// ── Types ─────────────────────────────────────────────────────────────────────

export const LISTBOX_VARIANTS = ['plain', 'track'] as const

export type ListboxVariant = (typeof LISTBOX_VARIANTS)[number]

type One = {
  readonly multiple?: false
  readonly value?: string | null
  readonly defaultValue?: string | null
  readonly onValueChange?: (value: string) => void
}

type Many = {
  readonly multiple: true | 'toggle'
  readonly value?: readonly string[]
  readonly defaultValue?: readonly string[]
  readonly onValueChange?: (value: string[]) => void
}

type ListProps = Unstyled<BaseListbox.List.Props, 'children' | 'aria-label'> & {
  readonly 'aria-label': string
  readonly options: readonly ListboxEntry[]
  readonly variant?: ListboxVariant
  readonly mark?: MarkKind
  readonly empty?: ReactNode
  readonly maxHeight?: number
  readonly disabled?: boolean
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
}

export type ListboxProps = ListProps & (One | Many)

type BlockProps = Block & { readonly variant: 'active' | 'raised' }

const OPTION = '[role="option"]'

const TRACK = { 'data-recipe': 'surface', 'data-level': 'sunken', 'data-surface': 'track' } as const

// ── Values ────────────────────────────────────────────────────────────────────

function listed(value: string | readonly string[] | null | undefined): readonly string[] {
  if (value === null || value === undefined) return []
  return typeof value === 'string' ? [value] : value
}

function rowOf(list: HTMLElement | null, value: string | undefined): HTMLElement | null {
  if (value === undefined) return null
  return [...(list?.querySelectorAll<HTMLElement>(OPTION) ?? [])].find((row) => row.dataset.option === value) ?? null
}

// ── Rows ──────────────────────────────────────────────────────────────────────

function titled(node: HTMLElement | null): (() => void) | undefined {
  return node ? titleWhenCut(node) : undefined
}

const Row = memo(function Row({ option, mark }: { readonly option: ListboxOption; readonly mark: MarkKind | undefined }) {
  return (
    <BaseListbox.Item ref={titled} value={option.value} disabled={option.disabled ?? false} data-option={option.value} data-slot="option" data-recipe="row" data-focus="inset">
      <ListRow mark={mark} icon={option.icon} trail={option.trail} label={<span data-slot="label">{option.label}</span>} />
    </BaseListbox.Item>
  )
})

function ChosenBlock({ variant, from, to }: BlockProps) {
  return (
    <span
      data-recipe="indicator"
      data-variant={variant}
      data-visible="true"
      data-slot="block"
      style={{ '--ts-i-start': from, '--ts-i-value': to } satisfies InstanceValues as CSSProperties}
      aria-hidden="true"
    >
      <span data-slot="body">
        <span data-slot="frame">
          <span data-slot="fill" />
        </span>
      </span>
    </span>
  )
}

// ── Listbox ───────────────────────────────────────────────────────────────────

export function Listbox({
  options,
  multiple,
  value,
  defaultValue,
  onValueChange,
  variant,
  mark,
  empty,
  maxHeight,
  disabled,
  size,
  sliding,
  ref,
  onPointerDownCapture,
  ...props
}: ListboxProps) {
  const [own, setOwn] = useState(() => listed(defaultValue))
  const [finger, setFinger] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const active = usePill({ axis: 'y', items: OPTION })
  const hover = usePill({ axis: 'y', items: OPTION, hover: true, focus: true })
  const track = variant === 'track'
  const pill = track ? 'raised' : 'active'
  const scrolls = maxHeight !== undefined
  const chosen = value === undefined ? own : listed(value)
  const one = chosen.length === 1 ? chosen[0] : undefined
  const asInFiles = multiple === true && !finger

  useLayoutEffect(() => {
    const row = rowOf(list.current, one)
    active.select(row, null)
    hover.select(null, row)
  }, [active, hover, one, options])

  useLayoutEffect(() => {
    if (list.current) revealChosen(list.current)
  }, [])

  const change = (next: readonly string[]): void => {
    setOwn(next)
    if (multiple) onValueChange?.([...next])
    else if (next[0] !== undefined) onValueChange?.(next[0])
  }

  const press = (event: PointerEvent<HTMLDivElement> & { preventBaseUIHandler: () => void }): void => {
    onPointerDownCapture?.(event)
    setFinger(event.pointerType === 'touch')
  }

  const rows = (
    <BaseListbox.List
      {...props}
      ref={composeRefs(ref, list, active.container, hover.container)}
      onPointerDownCapture={press}
      data-slot="rows"
      data-level={track ? 'sunken' : undefined}
      data-content="controls"
    >
      <Pill variant="hover" pill={hover.pill} />
      {chosen.length > 0 && <Pill variant={pill} pill={active.pill} />}
      {chosen.length > 1 && blocksOf(options, new Set(chosen)).map((block) => <ChosenBlock key={block.from} variant={pill} {...block} />)}
      {options.map((entry) =>
        isGroup(entry) ? (
          <BaseListbox.Group key={entry.label} data-slot="group">
            <BaseListbox.GroupLabel data-recipe="row" data-variant="group-label">
              <span data-slot="label">{entry.label}</span>
            </BaseListbox.GroupLabel>
            {entry.options.map((option) => (
              <Row key={option.value} option={option} mark={mark} />
            ))}
          </BaseListbox.Group>
        ) : (
          <Row key={entry.value} option={entry} mark={mark} />
        ),
      )}
    </BaseListbox.List>
  )

  return (
    <div
      {...(track ? { ...TRACK, 'data-inset': scrolls ? 'group' : 'inset' } : {})}
      data-component="listbox"
      data-listbox={variant ?? 'plain'}
      data-scrolls={scrolls ? '' : undefined}
      data-size={size}
      data-sliding={sliding}
    >
      {options.length === 0 && empty != null ? (
        <div data-recipe="row" data-slot="empty">
          <span data-slot="label">{empty}</span>
        </div>
      ) : (
        <BaseListbox.Root<string, boolean | 'opt-in'>
          multiple={asInFiles ? 'opt-in' : Boolean(multiple)}
          activateOnFocus={asInFiles}
          disabled={disabled ?? false}
          value={multiple ? chosen : (chosen[0] ?? null)}
          onValueChange={(next) => change(listed(next))}
        >
          {scrolls ? (
            <ScrollArea aria-label={props['aria-label']} maxHeight={maxHeight}>
              {rows}
            </ScrollArea>
          ) : (
            rows
          )}
        </BaseListbox.Root>
      )}
    </div>
  )
}
