import type { LayoutNode, LeavesAxis, LeavesLayout } from '@mattymroz/tessera/leaves'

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

export const LAYOUTS = {
  design: layout(
    split('window', 'columns', [0.2, 0.56, 0.24], [
      split('left', 'rows', [0.55, 0.45], [leaf('pages', ['pages', 'files']), leaf('layers', ['layers'])]),
      canvas,
      split('right', 'rows', [0.58, 0.42], [leaf('properties', ['properties']), leaf('notes', ['notes', 'history'])]),
    ]),
  ),
  write: layout(split('window', 'columns', [0.18, 0.5, 0.32], [leaf('pages', ['pages']), canvas, leaf('notes', ['notes'])])),
  review: layout(
    split('window', 'rows', [0.72, 0.28], [
      split('top', 'columns', [0.76, 0.24], [canvas, leaf('notes', ['notes', 'properties', 'history'])]),
      leaf('pages', ['pages']),
    ]),
  ),
} as const

export type LayoutName = keyof typeof LAYOUTS

export const LAYOUT_NAMES: readonly { readonly value: LayoutName; readonly label: string }[] = [
  { value: 'design', label: 'Design' },
  { value: 'write', label: 'Write' },
  { value: 'review', label: 'Review' },
]
