import type { Box } from '../../sliding/edges'
import type { Size } from '../../sliding/targets'
import { holds, leafOf, leavesOf, mainOf, total, type LayoutNode, type LeavesAxis, type LeavesLayout, type SplitNode } from './leaves-layout'

// ── Constants ─────────────────────────────────────────────────────────────────

export const LEAST_PANE: Size = { width: 160, height: 96 }

const ALONG = { columns: { at: 'x', length: 'width' }, rows: { at: 'y', length: 'height' } } as const

// ── Types ─────────────────────────────────────────────────────────────────────

export type Frame = Size & { readonly gap: number; readonly inset: number; readonly bar: number }

export type LeastSize = (pane: string) => Size

export type LeafPlace = { readonly box: Box; readonly folded: LeavesAxis | null }

export type SplitPlace = { readonly sizes: readonly number[]; readonly least: readonly number[]; readonly folded: ReadonlySet<number> }

export type Edge = { readonly split: string; readonly index: number; readonly axis: LeavesAxis }

export type NamedEdge = Edge & { readonly before: string }

export type EdgePlace = Edge & { readonly box: Box }

export type Arrangement = {
  readonly leaves: ReadonlyMap<string, LeafPlace>
  readonly splits: ReadonlyMap<string, SplitPlace>
  readonly edges: readonly EdgePlace[]
}

type Room = { readonly main: string; readonly least: LeastSize; readonly frame: Frame }

// ── Least sizes ───────────────────────────────────────────────────────────────

function gapsOf(count: number, { gap }: Frame): number {
  return Math.max(0, count - 1) * gap
}

function leastOf(node: LayoutNode, axis: LeavesAxis, room: Room): number {
  if (node.type === 'leaf') {
    const bar = axis === 'rows' && node.bar !== 'hidden' ? room.frame.bar : 0
    return bar + Math.max(...node.panes.map((pane) => room.least(pane)[ALONG[axis].length]))
  }
  const sizes = node.children.map((child) => leastOf(child, axis, room))
  return node.axis === axis ? total(sizes) + gapsOf(sizes.length, room.frame) : Math.max(...sizes)
}

function stripOf(node: LayoutNode, axis: LeavesAxis, frame: Frame): number {
  if (node.type === 'leaf') return frame.bar
  const strips = node.children.map((child) => stripOf(child, axis, frame))
  return node.axis === axis ? total(strips) + gapsOf(strips.length, frame) : Math.max(...strips)
}

// ── Sizes ─────────────────────────────────────────────────────────────────────

export function sharedOut(room: number, shares: readonly number[], least: readonly number[]): readonly number[] {
  const held = new Set<number>()
  const leastAt = (index: number): number => least[index] ?? 0
  for (;;) {
    const free = room - total([...held].map(leastAt))
    const weight = total(shares.filter((_, index) => !held.has(index)))
    const sizeAt = (share: number, index: number): number => (held.has(index) ? leastAt(index) : (free * share) / weight)
    const short = shares.findIndex((share, index) => !held.has(index) && sizeAt(share, index) < leastAt(index))
    if (short < 0) return shares.map(sizeAt)
    held.add(short)
  }
}

function foldedIn({ children }: SplitNode, length: number, least: readonly number[], strips: readonly number[], main: string): ReadonlySet<number> {
  const kept = Math.max(0, children.findIndex((child) => holds(child, main)))
  const away = (index: number): number => Math.abs(index - kept)
  const order = children.map((_, index) => index).filter((index) => index !== kept).sort((a, b) => away(b) - away(a) || b - a)
  const folded = new Set<number>()
  let need = total(least)
  for (const index of order) {
    if (need <= length) break
    need += (strips[index] ?? 0) - (least[index] ?? 0)
    folded.add(index)
  }
  return folded
}

function sizesIn({ sizes }: SplitNode, length: number, folded: ReadonlySet<number>, least: readonly number[], strips: readonly number[]): readonly number[] {
  const open = sizes.flatMap((_, index) => (folded.has(index) ? [] : [index]))
  const free = Math.max(0, length - total([...folded].map((index) => strips[index] ?? 0)))
  const wanted = open.map((index) => least[index] ?? 0)
  const fits = total(wanted) <= free
  const shared = sharedOut(free, open.map((index) => sizes[index] ?? 0), fits ? wanted : wanted.map(() => 0))
  return sizes.map((_, index) => (folded.has(index) ? (strips[index] ?? 0) : (shared[open.indexOf(index)] ?? 0)))
}

export function sharesOf({ sizes }: SplitNode, { folded }: SplitPlace, pixels: readonly number[]): readonly number[] {
  const open = (values: readonly number[]): number => total(values.filter((_, index) => !folded.has(index)))
  const perPixel = open(sizes) / open(pixels)
  return sizes.map((size, index) => (folded.has(index) ? size : (pixels[index] ?? 0) * perPixel))
}

// ── Places ────────────────────────────────────────────────────────────────────

export function arrange(layout: LeavesLayout, least: LeastSize, frame: Frame): Arrangement {
  const room: Room = { main: mainOf(layout).id, least, frame }
  const leaves = new Map<string, LeafPlace>()
  const splits = new Map<string, SplitPlace>()
  const edges: EdgePlace[] = []

  const put = (node: LayoutNode, box: Box, shut: LeavesAxis | null): void => {
    if (node.type === 'leaf') {
      leaves.set(node.id, { box, folded: shut })
      return
    }
    const { axis, children, id } = node
    const { at, length } = ALONG[axis]
    const strips = children.map((child) => stripOf(child, axis, frame))
    const wanted = shut ? strips.map(() => 0) : children.map((child) => leastOf(child, axis, room))
    const inner = Math.max(0, box[length] - gapsOf(children.length, frame))
    const folded = shut ? new Set<number>() : foldedIn(node, inner, wanted, strips, room.main)
    const sizes = shut === axis ? strips : sizesIn(node, inner, folded, wanted, strips)
    splits.set(id, { sizes, least: wanted, folded })
    let from = box[at]
    children.forEach((child, index) => {
      const start = Math.round(from)
      const end = Math.round(from + (sizes[index] ?? 0))
      from += (sizes[index] ?? 0) + frame.gap
      put(child, { ...box, [at]: start, [length]: end - start }, folded.has(index) ? axis : shut)
      if (shut || index === children.length - 1 || folded.has(index) || folded.has(index + 1)) return
      edges.push({ split: id, index, axis, box: { ...box, [at]: end, [length]: frame.gap } })
    })
  }

  const { width, height, inset } = frame
  put(layout.root, { x: inset, y: inset, width: Math.max(0, width - inset - inset), height: Math.max(0, height - inset - inset) }, null)
  return { leaves, splits, edges }
}

export function edgesOf(node: LayoutNode, folded: ReadonlySet<string>): readonly NamedEdge[] {
  if (node.type === 'leaf') return []
  const open = node.children.map((child) => leavesOf(child).find(({ id }) => !folded.has(id)))
  const own = open.flatMap((leaf, index) => (leaf && open[index + 1] ? [{ split: node.id, index, axis: node.axis, before: leaf.active }] : []))
  return [...own, ...node.children.flatMap((child) => edgesOf(child, folded))]
}

export function boxOf(layout: LeavesLayout, pane: string, least: LeastSize, frame: Frame): Box | undefined {
  const leaf = leafOf(layout, pane)
  return leaf && arrange(layout, least, frame).leaves.get(leaf.id)?.box
}

export function floatingBox(layout: LeavesLayout, leaf: string, { leaves }: Arrangement, least: LeastSize, frame: Frame): Box | undefined {
  const node = leavesOf(layout.root).find(({ id }) => id === leaf)
  const place = leaves.get(leaf)
  const main = leaves.get(mainOf(layout).id)?.box
  if (!node || !place?.folded || !main) return undefined
  const { box, folded } = place
  const { at, length } = ALONG[folded]
  const level = folded === 'columns' ? 'rows' : 'columns'
  const across = ALONG[level]
  const room: Room = { main: leaf, least, frame }
  const wide = Math.max(0, Math.min(leastOf(node, folded, room), frame[length] - box[length] - frame.gap - frame.inset - frame.inset))
  const tall = Math.min(Math.max(leastOf(node, level, room), box[across.length]), frame[across.length] - frame.inset - frame.inset)
  const after = box[at] + box[length] / 2 < main[at] + main[length] / 2
  const start = after ? box[at] + box[length] + frame.gap : box[at] - frame.gap - wide
  const top = Math.max(frame.inset, Math.min(box[across.at], frame[across.length] - frame.inset - tall))
  return { ...box, [at]: start, [length]: wide, [across.at]: top, [across.length]: tall }
}
