'use client'

import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import { NOTHING_TYPED, type Typed } from '../../behavior/collection'
import { useControlled } from '../../behavior/controlled'
import { isRightToLeft } from '../../behavior/direction'
import { readPillar } from '../../behavior/pillar'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Pill } from '../../blocks/pill/pill'
import { RowEmpty, Rows } from '../../blocks/row/row'
import { moveInTree, type TreeMove } from './tree-keys'
import { TreeLine } from './tree-line'
import { hasSome, isBranch, listRows, toggleItems, type TreeItem, type TreeRow } from './tree-rows'
import { useTreeFocus } from './use-tree-focus'

export type { TreeItem } from './tree-rows'

type TreeOwn = {
  readonly label: string
  readonly items: readonly TreeItem[]
  readonly openItems?: readonly string[] | undefined
  readonly defaultOpenItems?: readonly string[] | undefined
  readonly onOpenItemsChange?: ((items: readonly string[]) => void) | undefined
  readonly value?: string | null | undefined
  readonly defaultValue?: string | null | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly actions?: ((item: TreeItem) => ReactNode) | undefined
  readonly empty?: ReactNode
}

export type TreeProps = NativeProps<'div', TreeOwn>

const NONE: readonly string[] = []

export function Tree(props: TreeProps) {
  const { label, items, openItems, defaultOpenItems, onOpenItemsChange, value, defaultValue, onValueChange, actions, empty, ...rest } = props
  const [open, setOpen] = useControlled(openItems, defaultOpenItems ?? NONE, onOpenItemsChange)
  const [chosen, choose] = useControlled<string | null>(value, defaultValue ?? null, (next) => next !== null && onValueChange?.(next))
  const typed = useRef(NOTHING_TYPED)
  const rows = listRows(items, open)
  const focus = useTreeFocus(rows, chosen)
  const look = { hasToggles: hasSome(items, isBranch), hasIcons: hasSome(items, ({ icon }) => isFilled(icon)) }
  const toggle = (ids: readonly string[]): void => setOpen(toggleItems(open, ids))

  const answer = (event: KeyboardEvent<HTMLElement>, at: number): void => {
    const move = readMove(event, rows, at, typed.current)
    if (!move) return
    event.preventDefault()
    typed.current = move.typed
    if (move.choose !== undefined) choose(move.choose)
    if (move.toggle) toggle(move.toggle)
    if (move.focus !== undefined) focus.focusRow(move.focus)
  }

  if (rows.length === 0) {
    return (
      <Rows {...rest} {...BARE} role="group" aria-label={label}>
        <RowEmpty>{empty}</RowEmpty>
      </Rows>
    )
  }
  return (
    <Rows {...rest} {...BARE} role="tree" aria-label={label}>
      <Pill look="chosen" />
      <Pill look="hover" />
      {rows.map((row, at) => (
        <TreeLine
          key={row.id}
          row={row}
          look={look}
          isChosen={row.id === chosen}
          isStop={row.id === focus.stop}
          actions={actions?.(row.item)}
          focus={focus}
          onStroke={(event) => answer(event, at)}
          onChoose={choose}
          onToggle={toggle}
        />
      ))}
    </Rows>
  )
}

function readMove(event: KeyboardEvent<HTMLElement>, rows: readonly TreeRow[], at: number, typed: Typed): TreeMove | undefined {
  const { target, currentTarget: row, nativeEvent: stroke, timeStamp: now } = event
  if (target !== row) return undefined
  const mirrored = isRightToLeft(row)
  return moveInTree({ rows, at, mirrored, stroke, typed, now, typingPause: readPillar(row, '--ts-motion-typing') })
}
