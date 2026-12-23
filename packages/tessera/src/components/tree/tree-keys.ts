import { moveByKey, type Stroke, type Typed } from '../../behavior/collection'
import type { TreeRow } from './tree-rows'

export type TreeWalk = {
  readonly rows: readonly TreeRow[]
  readonly at: number
  readonly mirrored: boolean
  readonly stroke: Stroke
  readonly typed: Typed
  readonly now: number
  readonly typingPause: number
}

export type TreeMove = {
  readonly focus?: string | undefined
  readonly toggle?: readonly string[] | undefined
  readonly choose?: string | undefined
  readonly typed: Typed
}

type Answer = Omit<TreeMove, 'typed'>

const SPACE = ' '
const EVERY_SIBLING = '*'
const STEPS: ReadonlySet<string> = new Set(['ArrowUp', 'ArrowDown', 'Home', 'End'])

export function moveInTree(walk: TreeWalk): TreeMove | undefined {
  const { rows, at, stroke, typed } = walk
  const row = rows[at]
  if (!row || stroke.ctrlKey || stroke.altKey || stroke.metaKey) return undefined
  const answer = answerBranch(walk, row)
  if (answer) return { ...answer, typed }
  const things = rows.map(({ item }) => ({ name: item.title, disabled: item.disabled === true }))
  const move = moveByKey({ ...walk, things, shape: { axis: 'column' }, wraps: false })
  if (stroke.key === SPACE && move.typed === typed) return { choose: row.item.id, typed }
  if (move.to === undefined && move.typed === typed && !STEPS.has(stroke.key)) return undefined
  return { focus: move.to === undefined ? undefined : rows[move.to]?.item.id, typed: move.typed }
}

function answerBranch({ rows, at, mirrored, stroke }: TreeWalk, { item, parent, isOpen }: TreeRow): Answer | undefined {
  const [inward, outward] = mirrored ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft']
  if (stroke.key === inward) return isOpen === false ? { toggle: [item.id] } : { focus: isOpen ? findChild(rows, item.id) : undefined }
  if (stroke.key === outward) return isOpen ? { toggle: [item.id] } : { focus: findAncestor(rows.slice(0, at), parent) }
  if (stroke.key === 'Enter') return { choose: item.id, toggle: isOpen === undefined ? undefined : [item.id] }
  if (stroke.key !== EVERY_SIBLING) return undefined
  return { toggle: rows.filter((row) => row.parent === parent && row.isOpen === false && !row.item.disabled).map((row) => row.item.id) }
}

function findChild(rows: readonly TreeRow[], id: string): string | undefined {
  return rows.find(({ item, parent }) => parent === id && !item.disabled)?.item.id
}

function findAncestor(above: readonly TreeRow[], id: string | undefined): string | undefined {
  const row = above.find(({ item }) => item.id === id)
  return row?.item.disabled ? findAncestor(above, row.parent) : row?.item.id
}
