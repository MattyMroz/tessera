'use client'

import Check from 'lucide-react/icons/check'
import ChevronDown from 'lucide-react/icons/chevron-down'
import Plus from 'lucide-react/icons/plus'
import { useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react'
import { moveInCollection, NO_TYPEAHEAD, type Typeahead } from '../../behavior/collection'
import { watchPresses } from '../../behavior/press'
import { titleWhenCut } from '../../behavior/title-when-cut'
import { composeRefs } from '../../parts/compose-refs'
import type { Choices } from '../../theme/theme'
import type { ButtonVariant } from '../button/button'
import { ScrollArea } from '../scroll-area/scroll-area'
import { shownChips, toggled, withKept } from './chip-group-shown'

// ── Types ─────────────────────────────────────────────────────────────────────

export const CHIP_GROUP_VARIANTS = ['solid', 'check'] as const

export type ChipGroupVariant = (typeof CHIP_GROUP_VARIANTS)[number]

export type ChipOption = {
  readonly value: string
  readonly label: ReactNode
  readonly icon?: ReactNode
  readonly trail?: ReactNode
  readonly disabled?: boolean
}

type Fold =
  | { readonly max?: undefined; readonly moreLabel?: undefined; readonly lessLabel?: undefined; readonly layout?: 'wrap' | 'line' }
  | { readonly max: number; readonly moreLabel: (hidden: number) => string; readonly lessLabel: string; readonly layout?: 'wrap' }

export type ChipGroupProps = Fold & {
  readonly 'aria-label': string
  readonly options: readonly ChipOption[]
  readonly value?: readonly string[]
  readonly defaultValue?: readonly string[]
  readonly onValueChange?: (value: string[]) => void
  readonly variant?: ChipGroupVariant
  readonly size?: Choices['size']
}

type ChipProps = { readonly option: ChipOption; readonly on: boolean; readonly stop: boolean; readonly variant: ChipGroupVariant; readonly onPress: () => void }

const CHIP = "[data-slot='chip'], [data-slot='more']"
const MORE = ''
const NONE: readonly string[] = []

const LOOKS: Readonly<Record<ChipGroupVariant, Readonly<Record<'on' | 'off', ButtonVariant>>>> = {
  solid: { on: 'solid', off: 'soft' },
  check: { on: 'soft', off: 'outline' },
}

// ── Chips ─────────────────────────────────────────────────────────────────────

function titled(node: HTMLElement | null): (() => void) | undefined {
  return node ? titleWhenCut(node) : undefined
}

function Chip({ option: { value, label, icon, trail, disabled }, on, stop, variant, onPress }: ChipProps) {
  return (
    <button
      ref={composeRefs<HTMLButtonElement>(watchPresses, titled)}
      type="button"
      value={value}
      disabled={disabled}
      tabIndex={stop ? 0 : -1}
      aria-pressed={on}
      onClick={onPress}
      data-slot="chip"
      data-recipe="control"
      data-variant={LOOKS[variant][on ? 'on' : 'off']}
      data-hug=""
      data-focus="outer"
    >
      {variant === 'check' ? (
        <span data-slot="sign" aria-hidden="true">
          {icon ?? <Plus />}
          <Check />
        </span>
      ) : (
        icon != null && (
          <span data-slot="icon" aria-hidden="true">
            {icon}
          </span>
        )
      )}
      <span data-slot="label">{label}</span>
      {trail != null && <span data-slot="trail">{trail}</span>}
    </button>
  )
}

// ── Group ─────────────────────────────────────────────────────────────────────

function chipsIn(group: HTMLElement): HTMLButtonElement[] {
  return [...group.querySelectorAll<HTMLButtonElement>(CHIP)]
}

export function ChipGroup({ options, value, defaultValue, onValueChange, variant, size, layout, max, moreLabel, lessLabel, ...props }: ChipGroupProps) {
  const typeahead = useRef<Typeahead>(NO_TYPEAHEAD)
  const [own, setOwn] = useState(defaultValue ?? NONE)
  const [open, setOpen] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)
  const chosen = value ?? own
  const [kept, setKept] = useState(chosen)
  const keep = withKept(kept, chosen)
  if (keep !== kept) setKept(keep)

  const look = variant ?? 'solid'
  const folded = shownChips(options, max, keep)
  const shown = open ? options : folded
  const hidden = options.length - folded.length
  const reachable = [...shown.filter(({ disabled }) => !disabled).map((option) => option.value), ...(hidden > 0 ? [MORE] : [])]
  const stop = focused !== null && reachable.includes(focused) ? focused : reachable[0]

  const press = (next: string): void => {
    const all = toggled(chosen, next)
    setOwn(all)
    onValueChange?.(all)
  }

  const turn = (): void => {
    if (open) setKept(chosen)
    setOpen(!open)
  }

  const focus = ({ target }: FocusEvent): void => {
    if (target instanceof HTMLButtonElement) setFocused(target.value)
  }

  const keys = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const chips = chipsIn(event.currentTarget)
    const move = moveInCollection({
      items: chips.map((chip) => ({ name: chip.textContent, disabled: chip.disabled })),
      current: chips.findIndex((chip) => chip === event.target),
      key: event.key,
      orientation: 'both',
      direction: event.currentTarget.matches(':dir(rtl)') ? 'rtl' : 'ltr',
      typeahead: typeahead.current,
      now: event.timeStamp,
    })
    typeahead.current = move.typeahead
    const next = move.index === undefined ? undefined : chips[move.index]
    if (!next) return
    event.preventDefault()
    next.focus()
  }

  const chips = (
    <div {...props} role="group" onFocus={focus} onKeyDown={keys} data-slot="chips">
      {shown.map((option) => (
        <Chip
          key={option.value}
          option={option}
          on={chosen.includes(option.value)}
          stop={option.value === stop}
          variant={look}
          onPress={() => press(option.value)}
        />
      ))}
      {hidden > 0 && moreLabel !== undefined && (
        <button
          ref={watchPresses}
          type="button"
          value={MORE}
          tabIndex={stop === MORE ? 0 : -1}
          aria-expanded={open}
          onClick={turn}
          data-slot="more"
          data-recipe="control"
          data-variant={LOOKS[look].off}
          data-hug=""
          data-focus="outer"
        >
          <span data-slot="label">{open ? lessLabel : moreLabel(hidden)}</span>
          <span data-slot="icon" aria-hidden="true">
            <ChevronDown />
          </span>
        </button>
      )}
    </div>
  )

  return (
    <div data-component="chip-group" data-recipe="chip-group" data-layout={layout ?? 'wrap'} data-size={size}>
      {layout === 'line' ? (
        <ScrollArea aria-label={props['aria-label']} orientation="horizontal">
          {chips}
        </ScrollArea>
      ) : (
        chips
      )}
    </div>
  )
}
