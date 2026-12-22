import { repairLayout, type LayoutNode, type LeavesAxis, type LeavesLayout } from '@mattymroz/tessera/leaves'
import { PANES } from './panes'

// ── Nodes ─────────────────────────────────────────────────────────────────────

function leaf(id: string, panes: readonly string[]): LayoutNode {
  return { type: 'leaf', id, panes, active: panes[0] ?? '', bar: 'labels' }
}

function split(id: string, axis: LeavesAxis, sizes: readonly number[], children: readonly LayoutNode[]): LayoutNode {
  return { type: 'split', id, axis, sizes, children }
}

const canvas: LayoutNode = { type: 'leaf', id: 'centre', panes: ['canvas'], active: 'canvas', bar: 'hidden' }

function layout(root: LayoutNode): LeavesLayout {
  return { version: 1, main: 'canvas', root }
}

// ── Layouts ───────────────────────────────────────────────────────────────────

export const START = layout(
  split('window', 'columns', [0.2, 0.56, 0.24], [
    split('left', 'rows', [0.55, 0.45], [leaf('pages', ['pages', 'files']), leaf('layers', ['layers'])]),
    canvas,
    split('right', 'rows', [0.58, 0.42], [leaf('properties', ['properties']), leaf('notes', ['notes', 'history'])]),
  ]),
)

const WRITE = layout(split('window', 'columns', [0.18, 0.5, 0.32], [leaf('pages', ['pages']), canvas, leaf('notes', ['notes'])]))

const REVIEW = layout(
  split('window', 'columns', [0.2, 0.56, 0.24], [
    leaf('pages', ['pages']),
    split('middle', 'rows', [0.7, 0.3], [canvas, leaf('notes', ['notes'])]),
    leaf('history', ['history', 'properties', 'layers']),
  ]),
)

export function repaired(saved: unknown): LeavesLayout {
  return repairLayout(saved, START, Object.keys(PANES))
}

export type ReadyLayout = { readonly name: string; readonly title: string; readonly layout: LeavesLayout }

export const READY: readonly ReadyLayout[] = [
  { name: 'design', title: 'Design', layout: START },
  { name: 'write', title: 'Write', layout: repaired(WRITE) },
  { name: 'review', title: 'Review', layout: repaired(REVIEW) },
]

function shapeOf(node: LayoutNode): unknown {
  return node.type === 'leaf' ? node.panes : [node.axis, node.sizes.map((size) => size.toFixed(3)), node.children.map(shapeOf)]
}

export function isSame(one: LeavesLayout, other: LeavesLayout): boolean {
  return JSON.stringify(shapeOf(one.root)) === JSON.stringify(shapeOf(other.root))
}
