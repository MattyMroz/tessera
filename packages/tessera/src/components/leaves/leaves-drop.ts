import type { Box } from '../../sliding/edges'
import type { Point } from '../../sliding/targets'
import { arrange, boxOf, type Arrangement, type Frame, type LeastSize } from './leaves-arrange'
import { axisOf, dropPane, isBare, isFirst, leafOf, leavesOf, neighbourOf, type DropTarget, type LeafNode, type LeavesLayout, type LeavesSide } from './leaves-layout'

// ── Constants ─────────────────────────────────────────────────────────────────

const EDGE_BAND = 24
const SIDE_PART = 1 / 4
const NO_SIZE = { width: 0, height: 0 } as const
const MAP: Frame = { width: 10_000, height: 10_000, gap: 0, inset: 0, bar: 0 }

// ── Types ─────────────────────────────────────────────────────────────────────

export type DropScene = {
  readonly layout: LeavesLayout
  readonly pane: string
  readonly frame: Frame
  readonly places: Arrangement
  readonly tabs: (leaf: string) => readonly Box[]
  readonly mirrored: boolean
}

export type Zone = { readonly target: DropTarget; readonly middle?: Box }

type Near = { readonly side: LeavesSide; readonly away: number }

// ── Zones ─────────────────────────────────────────────────────────────────────

function sidesFrom({ x, y }: Point, box: Box): readonly Near[] {
  return [
    { side: 'left', away: x - box.x },
    { side: 'right', away: box.x + box.width - x },
    { side: 'top', away: y - box.y },
    { side: 'bottom', away: box.y + box.height - y },
  ]
}

function away({ x, y }: Point, box: Box): number {
  return Math.hypot(Math.max(box.x - x, 0, x - box.x - box.width), Math.max(box.y - y, 0, y - box.y - box.height))
}

function sideAt(point: Point, box: Box): LeavesSide | undefined {
  const band = Math.min(box.width, box.height) * SIDE_PART
  const near = sidesFrom(point, box).filter((side) => side.away < band)
  const first = box.width < box.height ? 'rows' : 'columns'
  return (near.find(({ side }) => axisOf(side) === first) ?? near[0])?.side
}

function indexAt({ x, y }: Point, tabs: readonly Box[], stacked: boolean, mirrored: boolean): number {
  const before = (tab: Box): boolean => {
    if (stacked) return tab.y + tab.height / 2 < y
    return mirrored ? tab.x + tab.width / 2 > x : tab.x + tab.width / 2 < x
  }
  return tabs.filter(before).length
}

export function zoneAt(point: Point, { layout, pane, frame, places, tabs, mirrored }: DropScene): Zone | undefined {
  const window = { x: 0, y: 0, width: frame.width, height: frame.height }
  if (away(point, window) > 0) return undefined
  const [found] = leavesOf(layout.root)
    .flatMap((leaf) => {
      const place = places.leaves.get(leaf.id)
      return place ? [{ leaf, ...place, gap: away(point, place.box) }] : []
    })
    .sort((a, b) => a.gap - b.gap)
  if (!found) return undefined
  const { leaf, box, folded, gap } = found
  const own = leafOf(layout, pane)
  const bare = isBare(leaf)
  const joinable = !own || !isBare(own)
  const strip = joinable ? box.height : 0
  const bar = bare ? 0 : folded ? strip : frame.bar
  if (joinable && gap === 0 && point.y < box.y + bar) return { target: { kind: 'into', leaf: leaf.id, index: indexAt(point, tabs(leaf.id), folded === 'columns', mirrored) } }

  const [edge] = [...sidesFrom(point, window)].sort((a, b) => a.away - b.away)
  if (edge && edge.away < EDGE_BAND) return { target: { kind: 'edge', side: edge.side } }

  const middle = { ...box, y: box.y + bar, height: box.height - bar }
  const side = sideAt(point, middle)
  if (side) return { target: { kind: 'beside', leaf: leaf.id, side } }
  if (bare) return undefined
  if (leaf === own) return { target: { kind: 'into', leaf: leaf.id, index: leaf.panes.indexOf(pane) } }
  if (!joinable) return { target: { kind: 'swap', leaf: leaf.id } }
  const joins = point.x < middle.x + middle.width / 2 !== mirrored
  return { target: joins ? { kind: 'into', leaf: leaf.id, index: leaf.panes.length } : { kind: 'swap', leaf: leaf.id }, middle }
}

// ── Results ───────────────────────────────────────────────────────────────────

export function previewOf(layout: LeavesLayout, pane: string, target: DropTarget, least: LeastSize, frame: Frame): Box | undefined {
  return boxOf(dropPane(layout, pane, target), pane, least, frame)
}

// ── Moves ─────────────────────────────────────────────────────────────────────

function overlap(start: number, end: number, otherStart: number, otherEnd: number): number {
  return Math.min(end, otherEnd) - Math.max(start, otherStart)
}

export function towards(layout: LeavesLayout, pane: string, side: LeavesSide): DropTarget | undefined {
  const own = leafOf(layout, pane)
  if (!own) return undefined
  if (own.panes.length > 1) return { kind: 'beside', leaf: own.id, side }
  const passed = pane === layout.main || isBare(own) ? neighbourOf(layout.root, own.id, side) : undefined
  if (passed) return { kind: 'beside', leaf: passed.id, side }
  const { leaves } = arrange(layout, () => NO_SIZE, MAP)
  const box = leaves.get(own.id)?.box
  if (!box) return undefined
  const { x, y, width, height } = box
  const level = axisOf(side) === 'columns'
  const meets = (other: Box): boolean => {
    if (level) return isFirst(side) ? other.x + other.width === x : x + width === other.x
    return isFirst(side) ? other.y + other.height === y : y + height === other.y
  }
  const shares = (other: Box): number => (level ? overlap(y, y + height, other.y, other.y + other.height) : overlap(x, x + width, other.x, other.x + other.width))
  const reach = (leaf: LeafNode): number => {
    const other = leaves.get(leaf.id)?.box
    return other && meets(other) ? shares(other) : 0
  }
  const [near] = leavesOf(layout.root)
    .filter((leaf) => reach(leaf) > 0)
    .sort((a, b) => reach(b) - reach(a))
  if (!near) return (level ? height < MAP.height : width < MAP.width) ? { kind: 'edge', side } : undefined
  return near.panes.includes(layout.main) || isBare(near) ? { kind: 'beside', leaf: near.id, side } : { kind: 'into', leaf: near.id, index: near.panes.length }
}
