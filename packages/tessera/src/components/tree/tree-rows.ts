import type { ReactNode } from 'react'
import { moveInCollection, type CollectionItem, type Typeahead } from '../../behavior/collection'

// ── Types ─────────────────────────────────────────────────────────────────────

export type TreeNode = {
  readonly id: string
  readonly label: ReactNode
  readonly icon?: ReactNode
  readonly openIcon?: ReactNode
  readonly trail?: ReactNode
  readonly disabled?: boolean
  readonly children?: readonly TreeNode[]
}

export type TreeGuide = 'rail' | 'gap' | 'tee' | 'end'

export type TreeRow = {
  readonly node: TreeNode
  readonly parent: string | null
  readonly level: number
  readonly position: number
  readonly siblings: number
  readonly open: boolean | undefined
  readonly guides: readonly TreeGuide[]
}

export type TreeKey = {
  readonly rows: readonly TreeRow[]
  readonly at: number
  readonly key: string
  readonly rtl: boolean
  readonly names: readonly CollectionItem[]
  readonly typeahead: Typeahead
  readonly now: number
}

export type TreeMove = {
  readonly focus?: string | undefined
  readonly toggle?: readonly string[] | undefined
  readonly select?: string | undefined
  readonly typeahead: Typeahead
}

// ── Rows ──────────────────────────────────────────────────────────────────────

export function rowsOf(nodes: readonly TreeNode[], open: ReadonlySet<string>): TreeRow[] {
  const rows: TreeRow[] = []
  const walk = (siblings: readonly TreeNode[], parent: string | null, level: number, trunk: readonly TreeGuide[]): void => {
    siblings.forEach((node, index) => {
      const last = index === siblings.length - 1
      const root = level === 1
      const children = node.children ?? []
      const branch = children.length > 0
      const opened = branch && open.has(node.id)
      rows.push({
        node,
        parent,
        level,
        position: index + 1,
        siblings: siblings.length,
        open: branch ? opened : undefined,
        guides: root ? [] : [...trunk, last ? 'end' : 'tee'],
      })
      if (opened) walk(children, node.id, level + 1, root ? [] : [...trunk, last ? 'gap' : 'rail'])
    })
  }
  walk(nodes, null, 1, [])
  return rows
}

export function toggled(open: ReadonlySet<string>, ids: readonly string[]): string[] {
  const next = new Set(open)
  for (const id of ids) if (!next.delete(id)) next.add(id)
  return [...next]
}

// ── Keys ──────────────────────────────────────────────────────────────────────

function enabledId(row: TreeRow | undefined): string | undefined {
  return row && !row.node.disabled ? row.node.id : undefined
}

function branchMove({ rows, at, key, rtl }: TreeKey, row: TreeRow): Omit<TreeMove, 'typeahead'> | undefined {
  const [inward, outward] = rtl ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft']
  if (key === inward) return row.open === false ? { toggle: [row.node.id] } : { focus: row.open ? enabledId(rows[at + 1]) : undefined }
  if (key === outward) return row.open ? { toggle: [row.node.id] } : { focus: enabledId(rows.find(({ node }) => node.id === row.parent)) }
  if (key === '*') return { toggle: rows.filter(({ parent, open }) => parent === row.parent && open === false).map(({ node }) => node.id) }
  if (key === 'Enter') return { select: row.node.id, toggle: row.open === undefined ? undefined : [row.node.id] }
  return undefined
}

export function treeMove(input: TreeKey): TreeMove {
  const { rows, at, key, names, typeahead, now } = input
  const row = rows[at]
  if (!row) return { typeahead }
  const branch = branchMove(input, row)
  if (branch) return { ...branch, typeahead }
  const move = moveInCollection({ items: names, current: at, key, orientation: 'vertical', direction: 'ltr', typeahead, now })
  if (key === ' ' && move.typeahead === typeahead) return { select: row.node.id, typeahead }
  const wrapped = move.index !== undefined && ((key === 'ArrowDown' && move.index < at) || (key === 'ArrowUp' && move.index > at))
  return { focus: move.index === undefined || wrapped ? undefined : rows[move.index]?.node.id, typeahead: move.typeahead }
}
