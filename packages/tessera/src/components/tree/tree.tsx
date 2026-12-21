'use client'

import ChevronRight from 'lucide-react/icons/chevron-right'
import { memo, useLayoutEffect, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { NO_TYPEAHEAD, type Typeahead } from '../../behavior/collection'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { rowsOf, toggled, treeMove, type TreeNode, type TreeRow } from './tree-rows'

// ── Types ─────────────────────────────────────────────────────────────────────

export type { TreeNode } from './tree-rows'

export const TREE_LINES = ['elbow', 'straight', 'none'] as const

export type TreeLines = (typeof TREE_LINES)[number]

export type TreeProps = Unstyled<ComponentProps<'div'>, 'children' | 'role' | 'aria-label'> & {
  readonly 'aria-label': string
  readonly nodes: readonly TreeNode[]
  readonly expanded?: readonly string[]
  readonly defaultExpanded?: readonly string[]
  readonly onExpandedChange?: (expanded: readonly string[]) => void
  readonly selected?: string | null
  readonly defaultSelected?: string | null
  readonly onSelectedChange?: (selected: string) => void
  readonly lines?: TreeLines
  readonly chevron?: boolean
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
}

type ItemProps = { readonly row: TreeRow; readonly selected: boolean; readonly stop: boolean; readonly chevron: boolean }

const ITEM = '[role="treeitem"]'
const LABEL = '[data-slot="label"]'
const CHEVRON = '[data-slot="chevron"]'
const CONTROL = 'button, a[href], input, select, textarea'
const NONE: readonly string[] = []

// ── Elements ──────────────────────────────────────────────────────────────────

function itemAt(target: EventTarget): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>(ITEM) : null
}

function itemsIn(tree: HTMLElement): HTMLElement[] {
  return [...tree.querySelectorAll<HTMLElement>(ITEM)]
}

function focusOn(tree: HTMLElement, id: string): void {
  itemsIn(tree)
    .find((item) => item.dataset.node === id)
    ?.focus()
}

// ── Rows ──────────────────────────────────────────────────────────────────────

function Trail({ children }: { readonly children: ReactNode }) {
  const plain = typeof children === 'string' || typeof children === 'number'
  return <span data-slot="trail">{plain ? <span data-slot="count">{children}</span> : children}</span>
}

const Item = memo(function Item({ row, selected, stop, chevron }: ItemProps) {
  const { node, level, position, siblings, open, guides } = row
  const icon = open && node.openIcon != null ? node.openIcon : node.icon
  return (
    <div
      role="treeitem"
      tabIndex={stop ? 0 : -1}
      aria-level={level}
      aria-posinset={position}
      aria-setsize={siblings}
      aria-expanded={open}
      aria-selected={selected || undefined}
      aria-disabled={node.disabled || undefined}
      data-node={node.id}
      data-recipe="row"
      data-focus="inset"
    >
      {guides.map((guide, index) => (
        <span key={index} data-slot="guide" data-line={guide} aria-hidden="true" />
      ))}
      {chevron && (
        <span data-slot="chevron" aria-hidden="true">
          {open !== undefined && <ChevronRight />}
        </span>
      )}
      {icon != null && (
        <span data-slot="icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span data-slot="label">{node.label}</span>
      {node.trail != null && <Trail>{node.trail}</Trail>}
    </div>
  )
})

// ── Tree ──────────────────────────────────────────────────────────────────────

export function Tree({
  nodes,
  expanded,
  defaultExpanded,
  onExpandedChange,
  selected,
  defaultSelected,
  onSelectedChange,
  lines,
  chevron,
  size,
  sliding,
  ref,
  onClick,
  onFocus,
  onKeyDown,
  ...props
}: TreeProps) {
  const tree = useRef<HTMLDivElement>(null)
  const typeahead = useRef<Typeahead>(NO_TYPEAHEAD)
  const [ownExpanded, setOwnExpanded] = useState(defaultExpanded ?? NONE)
  const [ownSelected, setOwnSelected] = useState(defaultSelected ?? null)
  const [focused, setFocused] = useState<string | null>(null)
  const active = usePill({ axis: 'y', items: ITEM })
  const hover = usePill({ axis: 'y', items: ITEM, hover: true, focus: true })

  const open = new Set(expanded ?? ownExpanded)
  const chosen = selected === undefined ? ownSelected : selected
  const rows = rowsOf(nodes, open)
  const reachable = (id: string | null): boolean => rows.some(({ node }) => node.id === id && !node.disabled)
  const stop = [focused, chosen].find(reachable) ?? rows.find(({ node }) => !node.disabled)?.node.id

  useLayoutEffect(() => {
    const current = tree.current?.querySelector<HTMLElement>(`${ITEM}[aria-selected="true"]`) ?? null
    active.select(current, null)
    hover.select(null, current)
  })

  const toggle = (ids: readonly string[] | undefined): void => {
    if (ids === undefined || ids.length === 0) return
    const next = toggled(open, ids)
    setOwnExpanded(next)
    onExpandedChange?.(next)
  }

  const select = (id: string | undefined): void => {
    if (id === undefined || id === chosen) return
    setOwnSelected(id)
    onSelectedChange?.(id)
  }

  const click = (event: MouseEvent<HTMLDivElement>): void => {
    onClick?.(event)
    const item = itemAt(event.target)
    const row = rows.find(({ node }) => node.id === item?.dataset.node)
    if (event.defaultPrevented || !row || row.node.disabled || !(event.target instanceof Element) || event.target.closest(CONTROL)) return
    if (row.open !== undefined) toggle([row.node.id])
    if (row.open === undefined || !event.target.closest(CHEVRON)) select(row.node.id)
  }

  const focus = (event: FocusEvent<HTMLDivElement>): void => {
    onFocus?.(event)
    setFocused(itemAt(event.target)?.dataset.node ?? null)
  }

  const keys = (event: KeyboardEvent<HTMLDivElement>): void => {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    const items = itemsIn(event.currentTarget)
    const at = items.findIndex((item) => item === event.target)
    if (at < 0) return
    const move = treeMove({
      rows,
      at,
      key: event.key,
      rtl: event.currentTarget.matches(':dir(rtl)'),
      names: items.map((item) => ({ name: item.querySelector(LABEL)?.textContent ?? '', disabled: item.ariaDisabled === 'true' })),
      typeahead: typeahead.current,
      now: event.timeStamp,
    })
    if (move.focus === undefined && move.toggle === undefined && move.select === undefined && move.typeahead === typeahead.current) return
    typeahead.current = move.typeahead
    event.preventDefault()
    select(move.select)
    toggle(move.toggle)
    if (move.focus !== undefined) focusOn(event.currentTarget, move.focus)
  }

  return (
    <div
      {...props}
      ref={composeRefs(ref, tree, active.container, hover.container)}
      role="tree"
      onClick={click}
      onFocus={focus}
      onKeyDown={keys}
      data-component="tree"
      data-recipe="tree"
      data-lines={lines ?? 'elbow'}
      data-size={size}
      data-sliding={sliding}
    >
      <Pill variant="hover" pill={hover.pill} />
      <Pill variant="active" pill={active.pill} />
      {rows.map((row) => (
        <Item key={row.node.id} row={row} selected={row.node.id === chosen} stop={row.node.id === stop} chevron={chevron ?? false} />
      ))}
    </div>
  )
}
