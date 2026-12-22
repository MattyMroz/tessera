// ── Constants ─────────────────────────────────────────────────────────────────

const USUAL_SHARE = 1 / 4
const MOST_SHARE = 1 / 3
const MAIN_SHARE = 2 / 3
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

export type PaneHome = { readonly leaf: string; readonly target: DropTarget; readonly share: number; readonly from?: string; readonly bar?: LeafBar }

export type LeavesLayout = {
  readonly version: 1
  readonly main: string
  readonly root: LayoutNode
  readonly closed?: Readonly<Record<string, PaneHome>>
  readonly complete?: boolean
}

type SideTarget = Extract<DropTarget, { readonly side: LeavesSide }>

type Place = { readonly split: SplitNode; readonly at: number }

type Takers = readonly (string | undefined)[]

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

export function barOf({ bar, panes }: LeafNode): LeafBar {
  return bar === 'hidden' && panes.length > 1 ? 'labels' : bar
}

export function isBare(leaf: LeafNode): boolean {
  return barOf(leaf) === 'hidden'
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

export function neighbourOf(node: LayoutNode, id: string, side: LeavesSide): LayoutNode | undefined {
  if (node.type === 'leaf') return undefined
  const at = node.children.findIndex((child) => holds(child, id))
  const child = node.children[at]
  const inner = child && neighbourOf(child, id, side)
  return inner ?? (node.axis === axisOf(side) ? node.children[isFirst(side) ? at - 1 : at + 1] : undefined)
}

export function firstLeafOf({ root }: LeavesLayout, id: string): LeafNode | undefined {
  return nodesOf(root).filter((node) => node.id === id).flatMap(leavesOf)[0]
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

function resized(split: SplitNode, freed: number, takers: Takers): SplitNode {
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

function inserted(split: SplitNode, index: number, leaf: LeafNode, share: number, givers: Takers): LayoutNode {
  const { children, sizes } = resized(split, -share, givers)
  return tidy({ ...split, children: children.toSpliced(index, 0, leaf), sizes: sizes.toSpliced(index, 0, share) })
}

function wrapped(root: LayoutNode, near: string, side: LeavesSide, leaf: LeafNode, share: number, givers: Takers): LayoutNode {
  const row = (node: LayoutNode): SplitNode => ({ type: 'split', id: freeId(root, 'split'), axis: axisOf(side), children: [node], sizes: [1] })
  return changed(root, near, (node) => inserted(row(node), isFirst(side) ? 0 : 1, leaf, share, givers))
}

function without(node: LayoutNode, gone: string, takers: Takers): LayoutNode | undefined {
  if (node.id === gone) return undefined
  if (node.type === 'leaf') return node
  const at = node.children.findIndex((child) => holds(child, gone))
  const child = node.children[at]
  if (!child) return node
  const next = without(child, gone, takers)
  if (next) return tidy({ ...node, children: node.children.with(at, next) })
  return tidy(resized({ ...node, children: node.children.toSpliced(at, 1), sizes: node.sizes.toSpliced(at, 1) }, node.sizes[at] ?? 0, takers))
}

function lifted({ root }: LeavesLayout, source: LeafNode, pane: string, takers: Takers): LayoutNode {
  const panes = source.panes.filter((other) => other !== pane)
  const next = panes[Math.min(source.panes.indexOf(pane), panes.length - 1)]
  if (next === undefined) return without(root, source.id, takers) ?? root
  return changed(root, source.id, () => ({ ...source, panes, active: source.active === pane ? next : source.active, bar: barOf(source) }))
}

function heirsOf(layout: LeavesLayout, source: LeafNode): Takers {
  return [source.from, mainOf(layout).id]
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
  const root = source && source !== goal ? lifted(layout, source, pane, pane === layout.main ? [goal.id] : heirsOf(layout, source)) : layout.root
  return opened(layout, pane, changed(root, goal.id, () => ({ ...goal, panes, active: pane })))
}

function swapped(layout: LeavesLayout, pane: string, source: LeafNode, goal: LeafNode): LeavesLayout {
  const { panes, active } = goal
  const whole = source.panes.length === 1 || isBare(goal)
  const left: LeafNode = whole ? { ...source, panes, active, bar: barOf(goal) } : { ...source, panes: source.panes.map((id) => (id === pane ? active : id)), active }
  const right: LeafNode = whole ? { ...goal, panes: source.panes, active: pane, bar: barOf(source) } : { ...goal, panes: panes.map((id) => (id === active ? pane : id)), active: pane }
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
  const root = source ? lifted(layout, source, pane, heirsOf(layout, source)) : layout.root
  const { side } = target
  const axis = axisOf(side)
  const first = isFirst(side)
  const mainSpan = spanOf(root, main.id, axis)
  const span = source && source !== main ? spanOf(layout.root, source.id, axis) : 1
  const usual = Math.min(span < 1 ? Math.min(span, MOST_SHARE) : USUAL_SHARE, mainSpan * HALF)
  const near = target.kind === 'beside' ? target.leaf : root.id
  const from = home ? home.from : target.kind === 'beside' ? near : main.id
  const id = [home?.leaf, source?.id].find((wanted) => wanted !== undefined && !holds(root, wanted)) ?? freeId(root, 'leaf')
  const bar = source ? barOf(source) : (home?.bar ?? 'labels')
  const leaf: LeafNode = { type: 'leaf', id, panes: [pane], active: pane, bar, ...(from === undefined ? {} : { from }) }
  const givers = [from, main.id]

  if (target.kind === 'edge') {
    const share = home?.share ?? usual
    const row = root.type === 'split' && root.axis === axis ? root : undefined
    return opened(layout, pane, row ? inserted(row, first ? 0 : row.children.length, leaf, share, givers) : wrapped(root, near, side, leaf, share, givers))
  }
  const place = home && placeOf(root, near)
  if (place?.split.axis === axis) {
    const { split, at } = place
    return opened(layout, pane, changed(root, split.id, () => inserted(split, first ? at : at + 1, leaf, home?.share ?? HALF, givers)))
  }
  return opened(layout, pane, wrapped(root, near, side, leaf, home?.share ?? (near === main.id ? usual / mainSpan : HALF), givers))
}

function mainMoved(layout: LeavesLayout, source: LeafNode, target: SideTarget): LeavesLayout {
  const { main } = layout
  const { side } = target
  const axis = axisOf(side)
  const near = target.kind === 'beside' ? target.leaf : undefined
  const around = placeOf(layout.root, source.id)?.split
  const root = lifted(layout, source, main, [near])
  const leaf: LeafNode = { type: 'leaf', id: holds(root, source.id) ? freeId(root, 'leaf') : source.id, panes: [main], active: main, bar: barOf(source) }
  const givers = [source.id, around?.id, ...(around?.children ?? []).map(({ id }) => id)]
  const giver = givers.find((id) => holds(root, id))
  const most = giver === undefined ? 1 : spanOf(root, giver, axis)
  const share = Math.min(spanOf(layout.root, source.id, axis), MAIN_SHARE, most * MAIN_SHARE)
  const row = root.type === 'split' && root.axis === axis ? root : undefined
  const edge = row && { split: row, at: isFirst(side) ? 0 : row.children.length - 1 }
  const place = near === undefined ? edge : placeOf(root, near)
  if (place?.split.axis !== axis) return { ...layout, root: wrapped(root, near ?? root.id, side, leaf, near === undefined ? share : MAIN_SHARE, givers) }
  const { split, at } = place
  const part = Math.min(share / spanOf(root, split.id, axis), MAIN_SHARE)
  return { ...layout, root: changed(root, split.id, () => inserted(split, isFirst(side) ? at : at + 1, leaf, part, givers)) }
}

function dropped(layout: LeavesLayout, pane: string, target: DropTarget, home?: PaneHome): LeavesLayout {
  const source = leafOf(layout, pane)
  if (target.kind === 'into' || target.kind === 'swap') {
    const goal = leavesOf(layout.root).find(({ id }) => id === target.leaf)
    if (!goal) return layout
    if (target.kind === 'swap') return source && source !== goal ? swapped(layout, pane, source, goal) : layout
    return isBare(goal) || (source && isBare(source)) ? layout : joined(layout, pane, source, goal, target.index)
  }
  const alone = source?.panes.length === 1
  if (target.kind === 'beside' && !holds(layout.root, target.leaf)) return layout
  if (alone && (source === layout.root || (target.kind === 'beside' && source.id === target.leaf))) return layout
  return (alone && reordered(layout, source, target)) || (source && pane === layout.main ? mainMoved(layout, source, target) : placed(layout, pane, source, target, home))
}

export function dropPane(layout: LeavesLayout, pane: string, target: DropTarget): LeavesLayout {
  return dropped(layout, pane, target)
}

// ── Panes ─────────────────────────────────────────────────────────────────────

const RIGHT_EDGE: PaneHome = { leaf: 'leaf-1', target: { kind: 'edge', side: 'right' }, share: USUAL_SHARE }

function homeOf({ root }: LeavesLayout, { id, panes, from, bar }: LeafNode, pane: string): PaneHome | undefined {
  if (panes.length > 1) return { leaf: id, target: { kind: 'into', leaf: id, index: panes.indexOf(pane) }, share: 1 }
  const place = placeOf(root, id)
  if (!place) return undefined
  const { split, at } = place
  const side = sideOf(split.axis, at === 0)
  const outer = split === root && (at === 0 || at === split.children.length - 1)
  const near = split.children[at === 0 ? 1 : at - 1]?.id ?? root.id
  return {
    leaf: id,
    target: outer ? { kind: 'edge', side } : { kind: 'beside', leaf: near, side },
    share: split.sizes[at] ?? HALF,
    ...(from === undefined ? {} : { from }),
    ...(bar === 'labels' ? {} : { bar }),
  }
}

export function closePane(layout: LeavesLayout, pane: string): LeavesLayout {
  const leaf = leafOf(layout, pane)
  const home = leaf && pane !== layout.main ? homeOf(layout, leaf, pane) : undefined
  return leaf && home ? { ...layout, root: lifted(layout, leaf, pane, heirsOf(layout, leaf)), closed: { ...layout.closed, [pane]: home } } : layout
}

export function openPane(layout: LeavesLayout, pane: string): LeavesLayout {
  const leaf = leafOf(layout, pane)
  if (leaf) return leaf.active === pane ? layout : { ...layout, root: changed(layout.root, leaf.id, () => ({ ...leaf, active: pane })) }
  const home = Object.entries(layout.closed ?? {}).find(([closed]) => closed === pane)?.[1]
  const back = home ? dropped(layout, pane, home.target, home) : layout
  return back === layout ? dropped(layout, pane, RIGHT_EDGE.target) : back
}

export function completed(layout: LeavesLayout, known: readonly string[]): LeavesLayout {
  const named = new Set([...panesOf(layout), ...Object.keys(layout.closed ?? {})])
  const rest = known.filter((pane) => !named.has(pane))
  if (layout.complete && rest.length === 0) return layout
  return { ...layout, complete: true, closed: { ...layout.closed, ...Object.fromEntries(rest.map((pane) => [pane, RIGHT_EDGE])) } }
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

function parsed(saved: unknown): unknown {
  if (typeof saved !== 'string') return saved
  try {
    return JSON.parse(saved)
  } catch {
    return undefined
  }
}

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
  const bar = field(value, 'bar')
  const sided = SIDES.some((side) => side === field(target, 'side'))
  if (!isShare(field(value, 'share')) || typeof field(value, 'leaf') !== 'string') return false
  if ((from !== undefined && typeof from !== 'string') || (bar !== undefined && !BARS.some((name) => name === bar))) return false
  if (kind === 'edge') return sided
  if (typeof field(target, 'leaf') !== 'string') return false
  return kind === 'into' ? typeof index === 'number' && Number.isInteger(index) && index >= 0 : kind === 'beside' && sided
}

function firstHome(start: LeavesLayout, layout: LeavesLayout, pane: string): PaneHome | undefined {
  const own = leafOf(start, pane)
  if (!own) return undefined
  const mate = own.panes.flatMap((other) => leafOf(layout, other) ?? []).find((leaf) => !isBare(leaf))
  if (mate) return { leaf: own.id, target: { kind: 'into', leaf: mate.id, index: own.panes.indexOf(pane) }, share: 1 }
  const home = homeOf(start, { ...own, panes: [pane], bar: barOf(own) }, pane)
  if (home?.target.kind !== 'beside' || holds(layout.root, home.target.leaf)) return home
  const { leaf, side } = home.target
  const beside = nodesOf(start.root).filter(({ id }) => id === leaf).flatMap(leavesOf).flatMap(({ panes }) => panes)
  const [near] = beside.flatMap((other) => leafOf(layout, other) ?? [])
  return { ...home, target: near ? { kind: 'beside', leaf: near.id, side } : { kind: 'edge', side } }
}

function returned(start: LeavesLayout, layout: LeavesLayout, pane: string): LeavesLayout {
  const home = firstHome(start, layout, pane)
  if (!home) return layout
  const { target } = home
  const shown = target.kind === 'into' ? leavesOf(layout.root).find(({ id }) => id === target.leaf)?.active : undefined
  const back = dropped(layout, pane, target, home)
  return shown === undefined ? back : openPane(back, shown)
}

export function repairLayout(text: unknown, fallback: LeavesLayout, known: readonly string[]): LeavesLayout {
  const saved = parsed(text)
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
    const panes = listOf(field(node, 'panes')).filter((pane): pane is string => typeof pane === 'string' && free.delete(pane))
    const [first] = panes
    if (first === undefined) return undefined
    const from = field(node, 'from')
    const leaf: LeafNode = {
      type: 'leaf',
      id: idOf(node, 'leaf'),
      panes,
      active: panes.find((pane) => pane === field(node, 'active')) ?? first,
      bar: BARS.find((bar) => bar === field(node, 'bar')) ?? 'labels',
      ...(typeof from === 'string' ? { from } : {}),
    }
    return { ...leaf, bar: barOf(leaf) }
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
  for (const [pane] of homes) free.delete(pane)
  const layout: LeavesLayout = { version, main, root, closed: Object.fromEntries(homes) }
  const starting = panesOf(fallback).filter((pane) => free.has(pane))
  const back = field(saved, 'complete') === true ? starting.reduce((found, pane) => returned(fallback, found, pane), layout) : layout
  const shut = [...free].flatMap((pane): [string, PaneHome][] => {
    const home = leafOf(back, pane) ? undefined : (firstHome(fallback, back, pane) ?? fallback.closed?.[pane])
    return home ? [[pane, home]] : []
  })
  return completed({ ...back, closed: { ...back.closed, ...Object.fromEntries(shut) } }, known)
}
