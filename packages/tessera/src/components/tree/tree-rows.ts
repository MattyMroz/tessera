import type { ReactNode } from 'react'
import { findHeir } from '../../behavior/focus-after-removal'

export type TreeItem = {
  readonly id: string
  readonly title: string
  readonly icon?: ReactNode
  readonly iconOpen?: ReactNode
  readonly end?: ReactNode
  readonly disabled?: boolean | undefined
  readonly items?: readonly TreeItem[] | undefined
}

export type TreeRow = {
  readonly item: TreeItem
  readonly parent: string | undefined
  readonly level: number
  readonly position: number
  readonly siblings: number
  readonly isOpen: boolean | undefined
}

export function listRows(items: readonly TreeItem[], openItems: readonly string[]): readonly TreeRow[] {
  const open = new Set(openItems)
  const list = (siblings: readonly TreeItem[], parent: string | undefined, level: number): readonly TreeRow[] =>
    siblings.flatMap((item, index) => {
      const isOpen = isBranch(item) ? open.has(item.id) : undefined
      const row = { item, parent, level, position: index + 1, siblings: siblings.length, isOpen }
      return isOpen ? [row, ...list(item.items ?? [], item.id, level + 1)] : [row]
    })
  return list(items, undefined, 0)
}

export function isBranch({ items }: TreeItem): boolean {
  return items !== undefined && items.length > 0
}

export function hasSome(items: readonly TreeItem[], test: (item: TreeItem) => boolean): boolean {
  return items.some((item) => test(item) || hasSome(item.items ?? [], test))
}

export function toggleItems(openItems: readonly string[], ids: readonly string[]): readonly string[] {
  return [...openItems.filter((id) => !ids.includes(id)), ...ids.filter((id) => !openItems.includes(id))]
}

export function findSuccessor(before: readonly TreeRow[], now: readonly TreeRow[], gone: string): string | undefined {
  const parentOf = (id: string): string | undefined => before.find(({ item }) => item.id === id)?.parent
  let ancestor = parentOf(gone)
  while (ancestor !== undefined && !now.some(({ item }) => item.id === ancestor)) ancestor = parentOf(ancestor)
  const isShut = now.some(({ item, isOpen }) => item.id === ancestor && isOpen === false)
  return isShut ? ancestor : findHeir(listIds(before), listIds(now), gone)
}

function listIds(rows: readonly TreeRow[]): readonly string[] {
  return rows.map(({ item }) => item.id)
}
