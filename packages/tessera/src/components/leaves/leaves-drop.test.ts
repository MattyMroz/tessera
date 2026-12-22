import { describe, expect, it } from 'vitest'
import type { Box } from '../../sliding/edges'
import { arrange, type Frame, type LeastSize } from './leaves-arrange'
import { previewOf, towards, zoneAt } from './leaves-drop'
import type { DropTarget, LayoutNode, LeafNode, LeavesAxis, LeavesLayout, LeavesSide, SplitNode } from './leaves-layout'
import { dropPane } from './leaves-layout'

function leaf(id: string, panes: readonly string[] = [id]): LeafNode {
  return { type: 'leaf', id, panes, active: panes[0] ?? '', bar: id === 'canvas' ? 'hidden' : 'labels' }
}

function split(id: string, axis: LeavesAxis, sizes: readonly number[], children: readonly LayoutNode[]): SplitNode {
  return { type: 'split', id, axis, sizes, children }
}

const editor: LeavesLayout = {
  version: 1,
  main: 'canvas',
  root: split('all', 'rows', [0.75, 0.25], [
    split('row', 'columns', [0.2, 0.6, 0.2], [leaf('left', ['layers']), leaf('canvas'), leaf('right', ['properties', 'notes'])]),
    leaf('foot', ['pages']),
  ]),
}

const least: LeastSize = () => ({ width: 160, height: 100 })
const frame: Frame = { width: 1224, height: 818, gap: 6, inset: 6, bar: 36 }

const TABS: Readonly<Record<string, readonly Box[]>> = {
  right: [
    { x: 980, y: 10, width: 90, height: 28 },
    { x: 1072, y: 10, width: 60, height: 28 },
  ],
}

function at(x: number, y: number, pane = 'pages', layout = editor, mirrored = false): DropTarget | undefined {
  const tabs = (id: string): readonly Box[] => TABS[id] ?? []
  return zoneAt({ x, y }, { layout, pane, frame, places: arrange(layout, least, frame), tabs, mirrored })?.target
}

describe('the zone under the pointer', () => {
  it.each([
    ['before the first tab', 990, 20, { kind: 'into', leaf: 'right', index: 0 }],
    ['between two tabs', 1060, 20, { kind: 'into', leaf: 'right', index: 1 }],
    ['after the last tab', 1200, 20, { kind: 'into', leaf: 'right', index: 2 }],
    ['the left edge of the window', 12, 300, { kind: 'edge', side: 'left' }],
    ['the right edge of the window', 1210, 300, { kind: 'edge', side: 'right' }],
    ['the bottom edge of the window', 600, 812, { kind: 'edge', side: 'bottom' }],
    ['the top edge of the window', 600, 10, { kind: 'edge', side: 'top' }],
    ['the left side of a leaf', 40, 300, { kind: 'beside', leaf: 'left', side: 'left' }],
    ['the right side of a leaf', 230, 300, { kind: 'beside', leaf: 'left', side: 'right' }],
    ['the top side of a leaf, under its bar', 120, 60, { kind: 'beside', leaf: 'left', side: 'top' }],
    ['the bottom side of a leaf', 120, 590, { kind: 'beside', leaf: 'left', side: 'bottom' }],
    ['a side of the main leaf', 300, 300, { kind: 'beside', leaf: 'canvas', side: 'left' }],
    ['the left half of the middle', 100, 300, { kind: 'into', leaf: 'left', index: 1 }],
    ['the right half of the middle', 150, 300, { kind: 'swap', leaf: 'left' }],
    ['the middle of its own leaf', 600, 720, { kind: 'into', leaf: 'foot', index: 0 }],
    ['the gap beside a leaf', 248, 300, { kind: 'beside', leaf: 'left', side: 'right' }],
  ] as const)('is %s', (_, x, y, target) => {
    expect(at(x, y)).toEqual(target)
  })

  it.each([
    ['the middle of the main leaf', 600, 300],
    ['a point left of the window', -4, 300],
    ['a point under the window', 600, 900],
  ])('is nothing at %s', (_, x, y) => {
    expect(at(x, y)).toBeUndefined()
  })

  it('gives the corners of a tall leaf to its top and bottom and those of a wide leaf to its sides', () => {
    expect(at(40, 60)).toEqual({ kind: 'beside', leaf: 'left', side: 'top' })
    expect(at(40, 670, 'layers')).toEqual({ kind: 'beside', leaf: 'foot', side: 'left' })
  })

  it('leaves 34 pixels of a narrow leaf at the edge of the window for its own side', () => {
    const own = Array.from({ length: 80 }, (_, x) => at(x, 300)).filter((target) => target?.kind === 'beside')
    expect(own.length).toBeGreaterThanOrEqual(34)
  })

  it('mirrors the tabs and the halves of the middle from right to left', () => {
    expect(at(1060, 20, 'pages', editor, true)).toEqual({ kind: 'into', leaf: 'right', index: 1 })
    expect(at(990, 20, 'pages', editor, true)).toEqual({ kind: 'into', leaf: 'right', index: 2 })
    expect(at(100, 300, 'pages', editor, true)).toEqual({ kind: 'swap', leaf: 'left' })
  })

  it('offers the pane of a leaf without a bar a place beside and instead of another leaf, never a tab', () => {
    expect(at(600, 620, 'canvas')).toEqual({ kind: 'beside', leaf: 'foot', side: 'top' })
    expect(at(100, 300, 'canvas')).toEqual({ kind: 'swap', leaf: 'left' })
    expect(at(150, 300, 'canvas')).toEqual({ kind: 'swap', leaf: 'left' })
    expect(at(12, 300, 'canvas')).toEqual({ kind: 'edge', side: 'left' })
    expect(at(600, 300, 'canvas')).toBeUndefined()
  })

  it('takes tabs into the main leaf when it has a bar', () => {
    const { root } = editor
    const shown = { ...editor, root: { ...root, children: [split('row', 'columns', [0.2, 0.6, 0.2], [leaf('left', ['layers']), { ...leaf('canvas'), bar: 'labels' }, leaf('right', ['notes'])]), leaf('foot', ['pages'])] } } as const
    expect(at(600, 20, 'pages', shown)).toEqual({ kind: 'into', leaf: 'canvas', index: 0 })
    expect(at(500, 300, 'pages', shown)).toEqual({ kind: 'into', leaf: 'canvas', index: 1 })
    expect(at(700, 300, 'pages', shown)).toEqual({ kind: 'swap', leaf: 'canvas' })
    expect(at(100, 300, 'canvas', shown)).toEqual({ kind: 'into', leaf: 'left', index: 1 })
  })

  it('takes a pane into a folded leaf anywhere on its strip', () => {
    const small: Frame = { ...frame, width: 480 }
    const places = arrange(editor, () => ({ width: 200, height: 100 }), small)
    const strip = places.leaves.get('right')?.box
    expect(strip).toMatchObject({ x: 438, width: 36 })
    const scene = { layout: editor, pane: 'layers', frame: small, places, mirrored: false }
    const tabs = [
      { x: 442, y: 10, width: 28, height: 28 },
      { x: 442, y: 40, width: 28, height: 28 },
    ]
    expect(zoneAt({ x: 456, y: 300 }, { ...scene, tabs: () => tabs })).toEqual({ target: { kind: 'into', leaf: 'right', index: 2 } })
    expect(zoneAt({ x: 456, y: 34 }, { ...scene, tabs: () => tabs })).toEqual({ target: { kind: 'into', leaf: 'right', index: 1 } })
  })
})

describe('the preview', () => {
  it.each([
    ['the whole leaf the pane joins', 'layers', { kind: 'into', leaf: 'right', index: 0 }],
    ['the place of the leaf it is swapped with', 'layers', { kind: 'swap', leaf: 'foot' }],
    ['half of a leaf', 'pages', { kind: 'beside', leaf: 'left', side: 'bottom' }],
    ['a column along the window', 'pages', { kind: 'edge', side: 'right' }],
    ['its own place when nothing changes', 'pages', { kind: 'edge', side: 'bottom' }],
  ] as const)('is %s', (_, pane, target) => {
    const next = dropPane(editor, pane, target)
    const { leaves } = arrange(next, least, frame)
    const boxes = [...leaves].filter(([id]) => leavesWith(next.root, pane).includes(id)).map(([, { box }]) => box)
    expect(boxes).toEqual([previewOf(editor, pane, target, least, frame)])
  })
})

function leavesWith(node: LayoutNode, pane: string): readonly string[] {
  if (node.type === 'leaf') return node.panes.includes(pane) ? [node.id] : []
  return node.children.flatMap((child) => leavesWith(child, pane))
}

describe('moving with the menu', () => {
  const walk = (pane: string, sides: readonly LeavesSide[]): LeavesLayout =>
    sides.reduce((layout, side) => {
      const target = towards(layout, pane, side)
      return target ? dropPane(layout, pane, target) : layout
    }, editor)

  it('jumps over the main leaf, joins the next one and leaves it on the other side', () => {
    expect(towards(editor, 'layers', 'right')).toEqual({ kind: 'beside', leaf: 'canvas', side: 'right' })
    const once = walk('layers', ['right'])
    expect(towards(once, 'layers', 'right')).toEqual({ kind: 'into', leaf: 'right', index: 2 })
    const twice = walk('layers', ['right', 'right'])
    expect(towards(twice, 'layers', 'right')).toEqual({ kind: 'beside', leaf: 'right', side: 'right' })
  })

  it('takes a tab out of its leaf to the chosen side', () => {
    expect(towards(editor, 'notes', 'top')).toEqual({ kind: 'beside', leaf: 'right', side: 'top' })
  })

  it('spreads a leaf along the edge of the window and stops there', () => {
    expect(towards(editor, 'layers', 'left')).toEqual({ kind: 'edge', side: 'left' })
    expect(towards(walk('layers', ['left']), 'layers', 'left')).toBeUndefined()
    expect(towards(editor, 'pages', 'bottom')).toBeUndefined()
  })

  it('moves the main pane over its neighbours, then along the edge of the window', () => {
    expect(towards(editor, 'canvas', 'left')).toEqual({ kind: 'beside', leaf: 'left', side: 'left' })
    expect(towards(editor, 'canvas', 'bottom')).toEqual({ kind: 'beside', leaf: 'foot', side: 'bottom' })
    expect(towards(walk('canvas', ['left']), 'canvas', 'left')).toEqual({ kind: 'edge', side: 'left' })
    expect(towards(walk('canvas', ['left', 'left']), 'canvas', 'left')).toBeUndefined()
  })

  it('moves the main pane over a whole column, not into it', () => {
    const column = split('side', 'rows', [0.5, 0.5], [leaf('layers'), leaf('files')])
    const middle = split('middle', 'rows', [0.7, 0.3], [leaf('canvas'), leaf('notes')])
    const layout = { ...editor, root: split('all', 'columns', [0.3, 0.7], [column, middle]) }
    expect(towards(layout, 'canvas', 'left')).toEqual({ kind: 'beside', leaf: 'side', side: 'left' })
    const next = dropPane(layout, 'canvas', { kind: 'beside', leaf: 'side', side: 'left' })
    expect(next.root).toMatchObject({ axis: 'columns', children: [{ id: 'canvas' }, { id: 'side' }, { id: 'notes' }] })
    expect(towards(layout, 'canvas', 'bottom')).toEqual({ kind: 'beside', leaf: 'notes', side: 'bottom' })
  })

  it('has nowhere to move a closed pane or the only one', () => {
    expect(towards(editor, 'files', 'left')).toBeUndefined()
    expect(towards({ ...editor, root: leaf('canvas') }, 'canvas', 'left')).toBeUndefined()
  })
})
