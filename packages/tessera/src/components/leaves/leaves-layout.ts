// ── Constants ─────────────────────────────────────────────────────────────────

const USUAL_SHARE = 1 / 4
const MOST_SHARE = 1 / 3
const HALF = 1 / 2
const SIDES = ['top', 'right', 'bottom', 'left'] as const
const AXES = ['columns', 'rows'] as const
const BARS = ['labels', 'icons', 'hidden'] as const

// ── Types ─────────────────────────────────────────────────────────────────────

export type LeavesSide = (typeof SIDES)[number]

export type LeavesAxis = (typeof AXES)[number]

export type LeafBar = (typeof BARS)[number]

export type LeafNode = {
  readonly type: 'leaf'
  readonly id: string
  readonly panes: readonly string[]
  readonly active: string
  readonly bar: LeafBar
  readonly from?: string
}

export type SplitNode = {
  readonly type: 'split'
  readonly id: string
  readonly axis: LeavesAxis
  readonly children: readonly LayoutNode[]
  readonly sizes: readonly number[]
}

export type LayoutNode = LeafNode | SplitNode

export type DropTarget =
  | { readonly kind: 'into'; readonly leaf: string; readonly index: number }
  | { readonly kind: 'swap'; readonly leaf: string }
  | { readonly kind: 'beside'; readonly leaf: string; readonly side: LeavesSide }
  | { readonly kind: 'edge'; readonly side: LeavesSide }

export type PaneHome = { readonly leaf: string; readonly target: DropTarget; readonly share: number; readonly from?: string }

export type LeavesLayout = {
  readonly version: 1
  readonly main: string
  readonly root: LayoutNode
  readonly closed?: Readonly<Record<string, PaneHome>>
}

type SideTarget = Extract<DropTarget, { readonly side: LeavesSide }>

type Place = { readonly split: SplitNode; readonly at: number }

// ── Nodes ─────────────────────────────────────────────────────────────────────

export function total(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0)
}

export function axisOf(side: LeavesSide): LeavesAxis {
  return side === 'left' || side === 'right' ? 'columns' : 'rows'
}

export function isFirst(side: LeavesSide): boolean {
  return side === 'left' || side === 'top'
}

export function sideOf(axis: LeavesAxis, first: boolean): LeavesSide {
  if (axis === 'columns') return first ? 'left' : 'right'
  return first ? 'top' : 'bottom'
}

export function leavesOf(node: LayoutNode): readonly LeafNode[] {
  return node.type === 'leaf' ? [node] : node.children.flatMap(leavesOf)
}

function nodesOf(node: LayoutNode): readonly LayoutNode[] {
  return node.type === 'leaf' ? [node] : [node, ...node.children.flatMap(nodesOf)]
}

export function holds(node: LayoutNode, id: string | undefined): boolean {
  return nodesOf(node).some((inner) => inner.id === id)
}

export function leafOf({ root }: LeavesLayout, pane: string): LeafNode | undefined {
  return leavesOf(root).find(({ panes }) => panes.includes(pane))
}

export function mainOf(layout: LeavesLayout): LeafNode {
  const main = leafOf(layout, layout.main)
  if (!main) throw new Error(`Tessera: the layout of <Leaves> has no leaf with its main pane "${layout.main}".`)
  return main
}

export function panesOf({ root }: LeavesLayout): readonly string[] {
  return leavesOf(root).flatMap(({ panes }) => panes)
}

export function splitOf({ root }: LeavesLayout, id: string): SplitNode | undefined {
  return nodesOf(root).find((node): node is SplitNode => node.type === 'split' && node.id === id)
}

function placeOf(root: LayoutNode, id: string): Place | undefined {
  for (const split of nodesOf(root)) {
    const at = split.type === 'leaf' ? -1 : split.children.findIndex((child) => child.id === id)
    if (split.type === 'split' && at >= 0) return { split, at }
  }
  return undefined
}

function spanOf(node: LayoutNode, id: string, axis: LeavesAxis): number {
  if (node.id === id) return 1
  if (node.type === 'leaf') return 0
  const at = node.children.findIndex((child) => holds(child, id))
  const child = node.children[at]
  return child ? spanOf(child, id, axis) * (node.axis === axis ? (node.sizes[at] ?? 0) : 1) : 0
}

function freeId(root: LayoutNode, type: LayoutNode['type']): string {
  let number = 1
  while (holds(root, `${type}-${number}`)) number += 1
  return `${type}-${number}`
}

function tidy(split: SplitNode): LayoutNode {
  const parts = split.children.flatMap((node, at) => {
    const size = split.sizes[at] ?? 0
    if (node.type === 'leaf' || node.axis !== split.axis) return [{ node, size }]
    return node.children.map((inner, index) => ({ node: inner, size: size * (node.sizes[index] ?? 0) }))
  })
  const [only] = parts
  if (only && parts.length === 1) return only.node
  const whole = total(parts.map(({ size }) => size))
  return { ...split, children: parts.map(({ node }) => node), sizes: parts.map(({ size }) => size / whole) }
}

function changed(node: LayoutNode, id: string, change: (node: LayoutNode) => LayoutNode): LayoutNode {
  if (node.id === id) return change(node)
  return node.type === 'leaf' ? node : tidy({ ...node, children: node.children.map((child) => changed(child, id, change)) })
}

// ── Room ──────────────────────────────────────────────────────────────────────

function stretched(node: LayoutNode, axis: LeavesAxis, factor: number, taker: string): LayoutNode {
  if (node.type === 'leaf') return node
  const at = node.children.findIndex((child) => holds(child, taker))
  const child = node.children[at]
  const own = node.sizes[at]
  if (!child || own === undefined) return node
  if (node.axis !== axis) return { ...node, children: node.children.with(at, stretched(child, axis, factor, taker)) }
  const rest = 1 - (1 - own) / factor
  if (rest <= 0) return node
  return {
    ...node,
    children: node.children.with(at, stretched(child, axis, (rest * factor) / own, taker)),
    sizes: node.sizes.map((size, index) => (index === at ? rest : size / factor)),
  }
}

function resized(split: SplitNode, freed: number, takers: readonly (string | undefined)[]): SplitNode {
  const taker = takers.find((id) => id !== undefined && split.children.some((child) => holds(child, id)))
  const at = split.children.findIndex((child) => holds(child, taker))
  const child = split.children[at]
  const own = split.sizes[at]
  if (taker === undefined || !child || own === undefined || own + freed <= 0) {
    const whole = total(split.sizes)
    return { ...split, sizes: split.sizes.map((size) => (size * (whole + freed)) / whole) }
  }
  return {
    ...split,
    children: split.children.with(at, stretched(child, split.axis, (own + freed) / own, taker)),
    sizes: split.sizes.with(at, own + freed),
  }
}

function inserted(split: SplitNode, index: number, leaf: LeafNode, share: number, givers: readonly (string | undefined)[]): LayoutNode {
  const { children, sizes } = resized(split, -share, givers)
  return tidy({ ...split, children: children.toSpliced(index, 0, leaf), sizes: sizes.toSpliced(index, 0, share) })
}

function without(node: LayoutNode, gone: string, takers: readonly (string | undefined)[]): LayoutNode | undefined {
  if (node.id === gone) return undefined
  if (node.type === 'leaf') return node
  const at = node.children.findIndex((child) => holds(child, gone))
  const child = node.children[at]
  if (!child) return node
  const next = without(child, gone, takers)
  if (next) return tidy({ ...node, children: node.children.with(at, next) })
  return tidy(resized({ ...node, children: node.children.toSpliced(at, 1), sizes: node.sizes.toSpliced(at, 1) }, node.sizes[at] ?? 0, takers))
}

function lifted(layout: LeavesLayout, source: LeafNode, pane: string): LayoutNode {
  const { root } = layout
  const panes = source.panes.filter((other) => other !== pane)
  const next = panes[Math.min(source.panes.indexOf(pane), panes.length - 1)]
  if (next === undefined) return without(root, source.id, [source.from, mainOf(layout).id]) ?? root
  return changed(root, source.id, () => ({ ...source, panes, active: source.active === pane ? next : source.active }))
}

// ── Drops ─────────────────────────────────────────────────────────────────────

function opened(layout: LeavesLayout, pane: string, root: LayoutNode): LeavesLayout {
  const { closed, ...rest } = layout
  const others = Object.entries(closed ?? {}).filter(([other]) => other !== pane)
  return others.length > 0 ? { ...rest, root, closed: Object.fromEntries(others) } : { ...rest, root }
}

function joined(layout: LeavesLayout, pane: string, source: LeafNode | undefined, goal: LeafNode, index: number): LeavesLayout {
  const panes = goal.panes.filter((other) => other !== pane).toSpliced(index, 0, pane)
  if (source === goal && panes.every((other, at) => other === goal.panes[at])) return layout
  const root = source && source !== goal ? lifted(layout, source, pane) : layout.root
  return opened(layout, pane, changed(root, goal.id, () => ({ ...goal, panes, active: pane })))
}

function swapped(layout: LeavesLayout, pane: string, source: LeafNode, goal: LeafNode): LeavesLayout {
  const { panes, active, bar } = goal
  const whole = source.panes.length === 1
  const left: LeafNode = whole ? { ...source, panes, active, bar } : { ...source, panes: source.panes.map((id) => (id === pane ? active : id)), active }
  const right: LeafNode = whole ? { ...goal, panes: source.panes, active: pane, bar: source.bar } : { ...goal, panes: panes.map((id) => (id === active ? pane : id)), active: pane }
  return { ...layout, root: changed(changed(layout.root, source.id, () => left), goal.id, () => right) }
}

function reordered(layout: LeavesLayout, source: LeafNode, target: SideTarget): LeavesLayout | undefined {
  const place = placeOf(layout.root, source.id)
  if (!place || place.split.axis !== axisOf(target.side) || (target.kind === 'edge' && place.split !== layout.root)) return undefined
  const { split, at } = place
  const first = isFirst(target.side)
  const others = split.children.toSpliced(at, 1)
  const near = target.kind === 'beside' ? others.findIndex(({ id }) => id === target.leaf) : first ? 0 : others.length - 1
  if (near < 0) return undefined
  const to = first ? near : near + 1
  if (to === at) return layout
  const children = others.toSpliced(to, 0, source)
  const sizes = split.sizes.toSpliced(at, 1).toSpliced(to, 0, split.sizes[at] ?? 0)
  return { ...layout, root: changed(layout.root, split.id, () => ({ ...split, children, sizes })) }
}

function placed(layout: LeavesLayout, pane: string, source: LeafNode | undefined, target: SideTarget, home?: PaneHome): LeavesLayout {
  const main = mainOf(layout)
  const root = source ? lifted(layout, source, pane) : layout.root
  const axis = axisOf(target.side)
  const first = isFirst(target.side)
  const mainSpan = spanOf(root, main.id, axis)
  const span = source ? spanOf(layout.root, source.id, axis) : 1
  const usual = Math.min(span < 1 ? Math.min(span, MOST_SHARE) : USUAL_SHARE, mainSpan * HALF)
  const near = target.kind === 'beside' ? target.leaf : root.id
  const from = home ? home.from : target.kind === 'beside' ? near : main.id
  const id = home && !holds(root, home.leaf) ? home.leaf : freeId(root, 'leaf')
  const leaf: LeafNode = { type: 'leaf', id, panes: [pane], active: pane, bar: source?.bar ?? 'labels', ...(from === undefined ? {} : { from }) }
  const givers = [from, main.id]
  const wrapped = (share: number): LayoutNode =>
    changed(root, near, (node) => inserted({ type: 'split', id: freeId(root, 'split'), axis, children: [node], sizes: [1] }, first ? 0 : 1, leaf, share, givers))

  if (target.kind === 'edge') {
    const share = home?.share ?? usual
    const row = root.type === 'split' && root.axis === axis ? root : undefined
    return opened(layout, pane, row ? inserted(row, first ? 0 : row.children.length, leaf, share, givers) : wrapped(share))
  }
  const place = home && placeOf(root, near)
  if (place?.split.axis === axis) {
    const { split, at } = place
    return opened(layout, pane, changed(root, split.id, () => inserted(split, first ? at : at + 1, leaf, home?.share ?? HALF, givers)))
  }
  return opened(layout, pane, wrapped(home?.share ?? (near === main.id ? usual / mainSpan : HALF)))
}

function dropped(layout: LeavesLayout, pane: string, target: DropTarget, home?: PaneHome): LeavesLayout {
  if (pane === layout.main) return layout
  const source = leafOf(layout, pane)
  if (target.kind === 'into' || target.kind === 'swap') {
    const goal = leavesOf(layout.root).find(({ id }) => id === target.leaf)
    if (!goal || goal.panes.includes(layout.main)) return layout
    if (target.kind === 'into') return joined(layout, pane, source, goal, target.index)
    return source && source !== goal ? swapped(layout, pane, source, goal) : layout
  }
  const alone = source?.panes.length === 1
  if (target.kind === 'beside' && (!holds(layout.root, target.leaf) || (alone && source.id === target.leaf))) return layout
  return (alone && reordered(layout, source, target)) || placed(layout, pane, source, target, home)
}

export function dropPane(layout: LeavesLayout, pane: string, target: DropTarget): LeavesLayout {
  return dropped(layout, pane, target)
}

// ── Panes ─────────────────────────────────────────────────────────────────────

function homeOf({ root }: LeavesLayout, { id, panes, from }: LeafNode, pane: string): PaneHome | undefined {
  if (panes.length > 1) return { leaf: id, target: { kind: 'into', leaf: id, index: panes.indexOf(pane) }, share: 1 }
  const place = placeOf(root, id)
  if (!place) return undefined
  const { split, at } = place
  const side = sideOf(split.axis, at === 0)
  const outer = split === root && (at === 0 || at === split.children.length - 1)
  const near = split.children[at === 0 ? 1 : at - 1]?.id ?? root.id
  return { leaf: id, target: outer ? { kind: 'edge', side } : { kind: 'beside', leaf: near, side }, share: split.sizes[at] ?? HALF, ...(from === undefined ? {} : { from }) }
}

export function closePane(layout: LeavesLayout, pane: string): LeavesLayout {
  const leaf = leafOf(layout, pane)
  const home = leaf && pane !== layout.main ? homeOf(layout, leaf, pane) : undefined
  return leaf && home ? { ...layout, root: lifted(layout, leaf, pane), closed: { ...layout.closed, [pane]: home } } : layout
}

export function openPane(layout: LeavesLayout, pane: string): LeavesLayout {
  const leaf = leafOf(layout, pane)
  if (leaf) return leaf.active === pane ? layout : { ...layout, root: changed(layout.root, leaf.id, () => ({ ...leaf, active: pane })) }
  const home = Object.entries(layout.closed ?? {}).find(([closed]) => closed === pane)?.[1]
  const back = home ? dropped(layout, pane, home.target, home) : layout
  return back === layout ? dropped(layout, pane, { kind: 'edge', side: 'right' }) : back
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export function resizeSplit(layout: LeavesLayout, split: string, sizes: readonly number[]): LeavesLayout {
  return { ...layout, root: changed(layout.root, split, (node) => (node.type === 'split' ? tidy({ ...node, sizes }) : node)) }
}

export function evenSplit(layout: LeavesLayout, id: string, index: number): LeavesLayout {
  const split = splitOf(layout, id)
  if (!split) return layout
  const { children, sizes, axis } = split
  const main = mainOf(layout).id
  const pair = (sizes[index] ?? 0) + (sizes[index + 1] ?? 0)
  const side = Math.min(pair * HALF, USUAL_SHARE / spanOf(layout.root, id, axis))
  const kept = children.slice(index, index + 2).findIndex((child) => holds(child, main))
  const before = kept === 0 ? pair - side : kept === 1 ? side : pair * HALF
  return resizeSplit(layout, id, sizes.with(index, before).with(index + 1, pair - before))
}

// ── Saved layouts ─────────────────────────────────────────────────────────────

function field(value: unknown, name: string): unknown {
  return typeof value === 'object' && value !== null && Object.hasOwn(value, name) ? Reflect.get(value, name) : undefined
}

function listOf(value: unknown): readonly unknown[] {
  return Array.isArray(value) ? value : []
}

function isShare(value: unknown): value is number {
  return typeof value === 'number' && value > 0 && value <= 1
}

function isHome(value: unknown): value is PaneHome {
  const target = field(value, 'target')
  const kind = field(target, 'kind')
  const index = field(target, 'index')
  const from = field(value, 'from')
  const sided = SIDES.some((side) => side === field(target, 'side'))
  if (!isShare(field(value, 'share')) || typeof field(value, 'leaf') !== 'string' || (from !== undefined && typeof from !== 'string')) return false
  if (kind === 'edge') return sided
  if (typeof field(target, 'leaf') !== 'string') return false
  return kind === 'into' ? typeof index === 'number' && Number.isInteger(index) && index >= 0 : kind === 'beside' && sided
}

export function repairLayout(saved: unknown, fallback: LeavesLayout, known: readonly string[]): LeavesLayout {
  const { version, main } = fallback
  if (field(saved, 'version') !== version) return fallback
  const free = new Set(known)
  const used = new Set<string>()

  const idOf = (node: unknown, type: LayoutNode['type']): string => {
    const wanted = field(node, 'id')
    let id = typeof wanted === 'string' && wanted !== '' ? wanted : `${type}-1`
    for (let number = 1; used.has(id); number += 1) id = `${type}-${number}`
    used.add(id)
    return id
  }

  const leafFrom = (node: unknown): LeafNode | undefined => {
    const listed = listOf(field(node, 'panes')).filter((pane): pane is string => typeof pane === 'string' && free.delete(pane))
    const panes = listed.includes(main) ? [main] : listed
    const [first] = panes
    if (first === undefined) return undefined
    const from = field(node, 'from')
    return {
      type: 'leaf',
      id: idOf(node, 'leaf'),
      panes,
      active: panes.find((pane) => pane === field(node, 'active')) ?? first,
      bar: BARS.find((bar) => bar === field(node, 'bar')) ?? 'labels',
      ...(typeof from === 'string' ? { from } : {}),
    }
  }

  const nodeFrom = (node: unknown): LayoutNode | undefined => {
    if (field(node, 'type') === 'leaf') return leafFrom(node)
    const axis = AXES.find((name) => name === field(node, 'axis'))
    if (field(node, 'type') !== 'split' || !axis) return undefined
    const sizes = listOf(field(node, 'sizes'))
    const children = listOf(field(node, 'children'))
    const parts = children.flatMap((child, index) => {
      const found = nodeFrom(child)
      const size = sizes[index]
      return found ? [{ node: found, size: isShare(size) ? size : 1 / children.length }] : []
    })
    if (parts.length === 0) return undefined
    return tidy({ type: 'split', id: idOf(node, 'split'), axis, children: parts.map((part) => part.node), sizes: parts.map(({ size }) => size) })
  }

  const root = nodeFrom(field(saved, 'root'))
  if (!root || !leafOf({ version, main, root }, main)) return fallback
  const kept = field(saved, 'closed')
  const homes = Object.entries(typeof kept === 'object' && kept !== null ? kept : {}).filter((entry): entry is [string, PaneHome] => free.has(entry[0]) && isHome(entry[1]))
  return { version, main, root, ...(homes.length > 0 ? { closed: Object.fromEntries(homes) } : {}) }
}
