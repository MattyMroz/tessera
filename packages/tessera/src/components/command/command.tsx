'use client'

import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'
import Search from 'lucide-react/icons/search'
import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { InstanceValues } from '../../parts/instance'
import type { Choices } from '../../theme/theme'
import { Button } from '../button/button'
import { useHighlight } from '../combobox/combobox-highlight'
import { Kbd } from '../kbd/kbd'
import { ListRow, useListPill } from '../menu/menu'
import { Spinner } from '../spinner/spinner'
import { driveRows } from './command-drive'
import { optionsIn, pagesAt, recentFirst, rowsShown, searchGroups, type CommandGroup, type CommandOption, type CommandRecent } from './command-match'

export { useCommandHotkey } from './command-hotkey'
export type { CommandGroup, CommandOption, CommandPage, CommandRecent } from './command-match'

// ── Types ─────────────────────────────────────────────────────────────────────

export const COMMAND_VARIANTS = ['tiles', 'plain'] as const

export type CommandVariant = (typeof COMMAND_VARIANTS)[number]

export type CommandProps = {
  readonly 'aria-label': string
  readonly groups: readonly CommandGroup[]
  readonly placeholder: string
  readonly empty: ReactNode
  readonly loading?: string | undefined
  readonly recent?: CommandRecent
  readonly hints?: ReactNode
  readonly status?: (found: number) => string
  readonly rows?: number
  readonly variant?: CommandVariant
  readonly size?: Choices['size']
  readonly search?: (groups: readonly CommandGroup[], query: string) => readonly CommandGroup[]
  readonly onQueryChange?: (query: string) => void
  readonly onSelect?: (option: CommandOption) => void
}

export type CommandDialogProps = CommandProps & { readonly open: boolean; readonly onOpenChange: (open: boolean) => void }

export type CommandHintProps = { readonly keys: readonly string[]; readonly children: ReactNode }

type PaletteProps = CommandProps & { readonly level: 'raised' | 'modal' }

type Shown = CommandGroup & { readonly items: readonly CommandOption[] }

type InputKey = KeyboardEvent<HTMLInputElement> & { preventBaseUIHandler: () => void }

const OPTION = '[role="option"]'

// ── Rows ──────────────────────────────────────────────────────────────────────

function trailOf({ hint, keys, page }: CommandOption): ReactNode {
  if (!keys && !page) return hint
  return (
    <>
      {hint != null && <span data-slot="hint">{hint}</span>}
      {keys && <Kbd size="sm" keys={keys} />}
      {page && (
        <span data-slot="icon">
          <ChevronRight />
        </span>
      )}
    </>
  )
}

function Group({ label, items, onPick }: Shown & { readonly onPick: (option: CommandOption) => void }) {
  return (
    <BaseAutocomplete.Group items={items} data-slot="group">
      {label !== undefined && (
        <BaseAutocomplete.GroupLabel data-recipe="row" data-variant="group-label" data-slot="name">
          <span data-slot="label">{label}</span>
        </BaseAutocomplete.GroupLabel>
      )}
      <BaseAutocomplete.Collection>
        {(option: CommandOption) => (
          <BaseAutocomplete.Item key={option.id} value={option} disabled={option.disabled ?? false} onClick={() => onPick(option)} data-recipe="row" data-slot="option">
            <ListRow icon={option.icon} trail={trailOf(option)} label={<span data-slot="label">{option.label}</span>} />
          </BaseAutocomplete.Item>
        )}
      </BaseAutocomplete.Collection>
    </BaseAutocomplete.Group>
  )
}

// ── Palette ───────────────────────────────────────────────────────────────────

function Palette({
  'aria-label': name,
  groups,
  placeholder,
  empty,
  loading,
  recent,
  hints,
  status,
  rows,
  variant,
  size,
  search,
  onQueryChange,
  onSelect,
  level,
}: PaletteProps) {
  const [query, setQuery] = useState('')
  const [path, setPath] = useState<readonly string[]>([])
  const input = useRef<HTMLInputElement>(null)
  const turned = useRef(false)
  const { container, select, pill } = useListPill(OPTION, null, false)
  const highlight = useHighlight(select)
  const pages = pagesAt(groups, path)
  const page = pages.at(-1)
  const home = page ? page.groups : recentFirst(groups, recent)
  const found = query === '' ? home : (search ?? searchGroups)(page?.groups ?? groups, query)
  const shown = found.map((group): Shown => ({ ...group, items: group.options }))

  const ask = (next: string): void => {
    setQuery(next)
    onQueryChange?.(next)
  }
  const go = (next: readonly string[]): void => {
    turned.current = true
    setPath(next)
    ask('')
  }
  const back = (): void => go(path.slice(0, pages.length - 1))
  const pick = (option: CommandOption): void => {
    if (option.page) {
      go([...path.slice(0, pages.length), option.id])
      return
    }
    option.onSelect?.()
    onSelect?.(option)
  }
  const step = (event: InputKey): void => {
    if (event.key === 'Backspace' && query === '' && page && !event.repeat) back()
    if (event.key !== 'Escape' || event.nativeEvent.isComposing) return
    event.preventBaseUIHandler()
    if (query === '' && !page) return
    event.stopPropagation()
    event.nativeEvent.stopImmediatePropagation()
    if (query === '') back()
    else ask('')
  }

  useLayoutEffect(() => {
    if (turned.current) input.current?.focus()
    turned.current = false
  }, [path])

  return (
    <BaseAutocomplete.Root
      key={path.join()}
      inline
      open
      items={shown}
      filter={null}
      autoHighlight="always"
      keepHighlight
      itemToStringValue={({ label }: CommandOption) => label}
      value={query}
      onValueChange={(next, { reason }) => {
        if (reason !== 'item-press') ask(next)
      }}
    >
      <div ref={driveRows} data-component="command" data-recipe="command" data-variant={variant ?? 'tiles'} data-level={level} data-size={size} data-surface="" data-content="controls">
        <div data-slot="search">
          {page ? (
            <Button variant="soft" size={size === 'xl' ? 'md' : 'sm'} icon={<ChevronLeft />} aria-label={`${page.back}: ${page.title}`} onClick={back} data-slot="back">
              {page.title}
            </Button>
          ) : (
            <span data-slot="icon">{loading === undefined ? <Search /> : <Spinner aria-label={loading} />}</span>
          )}
          <BaseAutocomplete.Input ref={input} aria-label={name} placeholder={page?.placeholder ?? placeholder} spellCheck={false} onKeyDown={step} data-slot="input" />
        </div>
        <div data-slot="tile" data-surface="" data-content="controls">
          <BaseAutocomplete.List
            aria-label={page?.title ?? name}
            data-slot="view"
            style={{ '--ts-i-value': rowsShown(recentFirst(groups, recent), rows) } satisfies InstanceValues as CSSProperties}
          >
            <div ref={composeRefs(container, highlight)} role="presentation" data-slot="rows">
              {pill}
              <BaseAutocomplete.Collection>{(group: Shown, index: number) => <Group key={group.label ?? index} {...group} onPick={pick} />}</BaseAutocomplete.Collection>
            </div>
          </BaseAutocomplete.List>
          <BaseAutocomplete.Empty data-slot="empty">{loading ?? empty}</BaseAutocomplete.Empty>
        </div>
        {(hints != null || status) && (
          <div data-slot="foot">
            {hints != null && <span data-slot="hints">{hints}</span>}
            {status && <BaseAutocomplete.Status data-slot="status">{status(optionsIn(found))}</BaseAutocomplete.Status>}
          </div>
        )}
      </div>
    </BaseAutocomplete.Root>
  )
}

export function Command(props: CommandProps) {
  return <Palette {...props} level="raised" />
}

export function CommandDialog({ open, onOpenChange, size, onSelect, ...props }: CommandDialogProps) {
  const run = (option: CommandOption): void => {
    onOpenChange(false)
    onSelect?.(option)
  }
  return (
    <BaseDialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop data-recipe="surface" data-variant="backdrop" data-command="scrim" />
        <BaseDialog.Viewport data-command="stage">
          <BaseDialog.Popup aria-label={props['aria-label']} data-command="window">
            <Palette {...props} size={size ?? 'xl'} onSelect={run} level="modal" />
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}

export function CommandHint({ keys, children }: CommandHintProps) {
  return (
    <span data-slot="hint">
      <Kbd size="xs" variant="apart" keys={keys} />
      {children}
    </span>
  )
}
