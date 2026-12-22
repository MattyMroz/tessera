import { describe, expect, it } from 'vitest'
import {
  barOf,
  closePane,
  completed,
  dropPane,
  evenSplit,
  leafOf,
  openPane,
  panesOf,
  repairLayout,
  resizeSplit,
  type DropTarget,
  type LayoutNode,
  type LeafNode,
  type LeavesAxis,
  type LeavesLayout,
  type SplitNode,
} from './leaves-layout'

function leaf(id: string, panes: readonly string[], more: Partial<LeafNode> = {}): LeafNode {
  return { type: 'leaf', id, panes, active: panes[0] ?? '', bar: 'labels', ...more }
}

function split(id: string, axis: LeavesAxis, sizes: readonly number[], children: readonly LayoutNode[]): SplitNode {
  return { type: 'split', id, axis, sizes, children }
}

function layoutOf(root: LayoutNode): LeavesLayout {
  return { version: 1, main: 'canvas', root }
}

const canvas = leaf('centre', ['canvas'], { bar: 'hidden' })

const editor = layoutOf(
  split('all', 'rows', [0.75, 0.25], [
    split('top', 'columns', [0.2, 0.6, 0.2], [leaf('left', ['layers']), canvas, leaf('right', ['properties', 'notes'])]),
    leaf('foot', ['pages']),
  ]),
)

const columns = layoutOf(split('row', 'columns', [0.2, 0.5, 0.3], [leaf('left', ['layers']), canvas, leaf('right', ['properties'])]))

const equals = layoutOf(split('row', 'columns', [0.2, 0.5, 0.3], [leaf('left', ['layers']), leaf('centre', ['canvas']), leaf('right', ['properties', 'notes'])]))

function outline(node: LayoutNode): unknown {
  if (node.type === 'leaf') return node.panes.join('+')
  return { [node.axis]: node.children.map(outline) }
}

function measured(node: LayoutNode): unknown {
  if (node.type === 'leaf') return outline(node)
  return { [node.axis]: node.children.map((child, index) => [node.sizes[index]?.toFixed(4), measured(child)]) }
}

function sizesOf(node: LayoutNode, id: string): readonly number[] {
  if (node.type === 'leaf') return []
  if (node.id === id) return node.sizes.map((size) => Number(size.toFixed(4)))
  return node.children.flatMap((child) => sizesOf(child, id))
}

describe('dropping into a leaf', () => {
  it('puts the pane between the tabs, shows it and gives its room to the main pane', () => {
    const next = dropPane(editor, 'layers', { kind: 'into', leaf: 'right', index: 1 })
    expect(outline(next.root)).toEqual({ rows: [{ columns: ['canvas', 'properties+layers+notes'] }, 'pages'] })
    expect(leafOf(next, 'layers')?.active).toBe('layers')
    expect(sizesOf(next.root, 'top')).toEqual([0.8, 0.2])
  })

  it('changes the order of the tabs of its own leaf', () => {
    const next = dropPane(editor, 'notes', { kind: 'into', leaf: 'right', index: 0 })
    expect(leafOf(next, 'notes')).toMatchObject({ panes: ['notes', 'properties'], active: 'notes' })
    expect(sizesOf(next.root, 'top')).toEqual([0.2, 0.6, 0.2])
  })

  it('shows the neighbour of a tab that leaves', () => {
    const next = dropPane(editor, 'properties', { kind: 'into', leaf: 'left', index: 9 })
    expect(leafOf(next, 'notes')?.active).toBe('notes')
    expect(leafOf(next, 'properties')?.panes).toEqual(['layers', 'properties'])
  })

  it.each([
    ['the same place in its own leaf', 'notes', { kind: 'into', leaf: 'right', index: 1 }],
    ['a leaf without a bar', 'layers', { kind: 'into', leaf: 'centre', index: 0 }],
    ['a leaf that is gone', 'layers', { kind: 'into', leaf: 'nowhere', index: 0 }],
    ['the pane of a leaf without a bar', 'canvas', { kind: 'into', leaf: 'left', index: 0 }],
  ] as const)('returns the same layout for %s', (_, pane, target) => {
    expect(dropPane(editor, pane, target)).toBe(editor)
  })

  it('adds tabs to the main pane when its leaf has a bar', () => {
    const next = dropPane(equals, 'layers', { kind: 'into', leaf: 'centre', index: 1 })
    expect(outline(next.root)).toEqual({ columns: ['canvas+layers', 'properties+notes'] })
    expect(sizesOf(next.root, 'row')).toEqual([0.7, 0.3])
  })

  it('makes the main pane a tab and gives its room to the leaf it joins', () => {
    const next = dropPane(equals, 'canvas', { kind: 'into', leaf: 'right', index: 0 })
    expect(outline(next.root)).toEqual({ columns: ['layers', 'canvas+properties+notes'] })
    expect(sizesOf(next.root, 'row')).toEqual([0.2, 0.8])
  })
})

describe('swapping two leaves', () => {
  it('exchanges two whole leaves and keeps every size', () => {
    const next = dropPane(editor, 'layers', { kind: 'swap', leaf: 'foot' })
    expect(outline(next.root)).toEqual({ rows: [{ columns: ['pages', 'canvas', 'properties+notes'] }, 'layers'] })
    expect(sizesOf(next.root, 'top')).toEqual([0.2, 0.6, 0.2])
    expect(sizesOf(next.root, 'all')).toEqual([0.75, 0.25])
  })

  it('moves all the tabs of the other leaf when a leaf with one pane is swapped', () => {
    const next = dropPane(editor, 'pages', { kind: 'swap', leaf: 'right' })
    expect(outline(next.root)).toEqual({ rows: [{ columns: ['layers', 'canvas', 'pages'] }, 'properties+notes'] })
  })

  it('exchanges one tab with the shown pane of the other leaf', () => {
    const next = dropPane(editor, 'notes', { kind: 'swap', leaf: 'left' })
    expect(outline(next.root)).toEqual({ rows: [{ columns: ['notes', 'canvas', 'properties+layers'] }, 'pages'] })
    expect(leafOf(next, 'layers')?.active).toBe('layers')
  })

  it.each([
    ['a pane alone in its leaf', 'layers', { columns: ['canvas', 'layers', 'properties+notes'] }],
    ['a pane with other tabs', 'notes', { columns: ['layers', 'properties+notes', 'canvas'] }],
  ] as const)('exchanges the whole leaf of %s with the main pane, which stays without a bar', (_, pane, top) => {
    const next = dropPane(editor, pane, { kind: 'swap', leaf: 'centre' })
    expect(outline(next.root)).toEqual({ rows: [top, 'pages'] })
    expect(sizesOf(next.root, 'top')).toEqual([0.2, 0.6, 0.2])
    expect([leafOf(next, 'canvas')?.bar, leafOf(next, pane)?.bar, leafOf(next, pane)?.active]).toEqual(['hidden', 'labels', pane])
  })

  it.each([
    ['its own leaf', 'layers', 'left'],
    ['a closed pane', 'files', 'left'],
  ])('returns the same layout for %s', (_, pane, target) => {
    expect(dropPane(editor, pane, { kind: 'swap', leaf: target })).toBe(editor)
  })
})

describe('dropping beside a leaf', () => {
  it.each([
    ['left', { columns: ['layers', 'canvas', 'notes', 'properties'] }, 'top', [0.2, 0.6, 0.1, 0.1]],
    ['right', { columns: ['layers', 'canvas', 'properties', 'notes'] }, 'top', [0.2, 0.6, 0.1, 0.1]],
    ['top', { columns: ['layers', 'canvas', { rows: ['notes', 'properties'] }] }, 'split-1', [0.5, 0.5]],
    ['bottom', { columns: ['layers', 'canvas', { rows: ['properties', 'notes'] }] }, 'split-1', [0.5, 0.5]],
  ] as const)('halves the leaf at its %s side', (side, top, id, sizes) => {
    const next = dropPane(editor, 'notes', { kind: 'beside', leaf: 'right', side })
    expect(outline(next.root)).toEqual({ rows: [top, 'pages'] })
    expect(sizesOf(next.root, id)).toEqual(sizes)
  })

  it('takes the usual width of the pane from the main pane, not half of it', () => {
    const next = dropPane(editor, 'notes', { kind: 'beside', leaf: 'centre', side: 'left' })
    expect(outline(next.root)).toEqual({ rows: [{ columns: ['layers', 'notes', 'canvas', 'properties'] }, 'pages'] })
    expect(sizesOf(next.root, 'top')).toEqual([0.2, 0.2, 0.4, 0.2])
  })

  it('gives a pane that spans the window a quarter of it beside the main pane', () => {
    const next = dropPane(editor, 'pages', { kind: 'beside', leaf: 'centre', side: 'right' })
    expect(outline(next.root)).toEqual({ columns: ['layers', 'canvas', 'pages', 'properties+notes'] })
    expect(sizesOf(next.root, 'top')).toEqual([0.2, 0.35, 0.25, 0.2])
  })

  it('changes only the order of leaves of one row', () => {
    const next = dropPane(columns, 'layers', { kind: 'beside', leaf: 'right', side: 'right' })
    expect(outline(next.root)).toEqual({ columns: ['canvas', 'properties', 'layers'] })
    expect(sizesOf(next.root, 'row')).toEqual([0.5, 0.3, 0.2])
  })

  it.each([
    ['the side of its own leaf', 'layers', 'left', 'right'],
    ['the side where it already is', 'layers', 'centre', 'left'],
    ['a leaf that is gone', 'layers', 'nowhere', 'left'],
  ] as const)('returns the same layout for %s', (_, pane, target, side) => {
    expect(dropPane(columns, pane, { kind: 'beside', leaf: target, side })).toBe(columns)
  })
})

describe('dropping at the edge of the window', () => {
  it('takes the room from the main pane and keeps the size of every other leaf', () => {
    const next = dropPane(editor, 'notes', { kind: 'edge', side: 'left' })
    expect(outline(next.root)).toEqual({ columns: ['notes', { rows: [{ columns: ['layers', 'canvas', 'properties'] }, 'pages'] }] })
    expect(sizesOf(next.root, 'split-1')).toEqual([0.2, 0.8])
    expect(sizesOf(next.root, 'top')).toEqual([0.25, 0.5, 0.25])
  })

  it('makes a row along the whole edge', () => {
    const next = dropPane(columns, 'layers', { kind: 'edge', side: 'bottom' })
    expect(outline(next.root)).toEqual({ rows: [{ columns: ['canvas', 'properties'] }, 'layers'] })
    expect(sizesOf(next.root, 'split-1')).toEqual([0.75, 0.25])
    expect(sizesOf(next.root, 'row')).toEqual([0.7, 0.3])
  })

  it('takes at most half of the main pane', () => {
    const narrow = layoutOf(split('row', 'columns', [0.4, 0.2, 0.4], [leaf('left', ['layers']), canvas, leaf('right', ['properties', 'notes'])]))
    expect(sizesOf(dropPane(narrow, 'notes', { kind: 'edge', side: 'left' }).root, 'row')).toEqual([0.1, 0.4, 0.1, 0.4])
  })

  it('returns the same layout for a leaf that already is at that edge', () => {
    expect(dropPane(editor, 'pages', { kind: 'edge', side: 'bottom' })).toBe(editor)
  })
})

describe('moving the main pane', () => {
  const nested = layoutOf(split('row', 'columns', [0.25, 0.75], [leaf('left', ['layers']), split('column', 'rows', [0.7, 0.3], [canvas, leaf('foot', ['notes'])])]))
  const moved = (layout: LeavesLayout, target: DropTarget): LeavesLayout => dropPane(layout, 'canvas', target)

  it('changes only its place in its own row', () => {
    const next = moved(columns, { kind: 'beside', leaf: 'left', side: 'left' })
    expect(outline(next.root)).toEqual({ columns: ['canvas', 'layers', 'properties'] })
    expect(sizesOf(next.root, 'row')).toEqual([0.5, 0.2, 0.3])
  })

  it('takes its room along to an edge of the window and leaves the others as wide as they were', () => {
    const next = moved(nested, { kind: 'edge', side: 'right' })
    expect(outline(next.root)).toEqual({ columns: ['layers', 'notes', 'canvas'] })
    expect(sizesOf(next.root, 'row')).toEqual([0.25, 0.25, 0.5])
  })

  it('takes its room along beside a leaf of another row', () => {
    const next = moved(nested, { kind: 'beside', leaf: 'left', side: 'right' })
    expect(outline(next.root)).toEqual({ columns: ['layers', 'canvas', 'notes'] })
    expect(sizesOf(next.root, 'row')).toEqual([0.25, 0.5, 0.25])
  })

  it('gets two thirds of the window above all the others', () => {
    const next = moved(columns, { kind: 'edge', side: 'top' })
    expect(outline(next.root)).toEqual({ rows: ['canvas', { columns: ['layers', 'properties'] }] })
    expect(sizesOf(next.root, 'split-1')).toEqual([0.6667, 0.3333])
    expect(sizesOf(next.root, 'row')).toEqual([0.4, 0.6])
  })

  it('widens the leaf it joins from below by the room it leaves', () => {
    const next = moved(columns, { kind: 'beside', leaf: 'left', side: 'bottom' })
    expect(outline(next.root)).toEqual({ columns: [{ rows: ['layers', 'canvas'] }, 'properties'] })
    expect(sizesOf(next.root, 'row')).toEqual([0.7, 0.3])
    expect(sizesOf(next.root, 'split-1')).toEqual([0.3333, 0.6667])
  })

  it('leaves a leaf with tabs and keeps the larger part', () => {
    const tabs = layoutOf(split('row', 'columns', [0.2, 0.8], [leaf('left', ['layers']), leaf('centre', ['canvas', 'notes'])]))
    const next = moved(tabs, { kind: 'beside', leaf: 'centre', side: 'right' })
    expect(outline(next.root)).toEqual({ columns: ['layers', 'notes', 'canvas'] })
    expect(sizesOf(next.root, 'row')).toEqual([0.2, 0.2667, 0.5333])
  })

  it('keeps its leaf, so leaves that took room from it give it back there', () => {
    const next = moved(columns, { kind: 'edge', side: 'top' })
    expect(leafOf(next, 'canvas')).toEqual(canvas)
  })

  it.each([
    ['beside itself', columns, { kind: 'beside', leaf: 'centre', side: 'left' }],
    ['where it already is', columns, { kind: 'beside', leaf: 'left', side: 'right' }],
    ['when it is alone in the window', layoutOf(canvas), { kind: 'edge', side: 'left' }],
  ] as const)('returns the same layout %s', (_, layout, target) => {
    expect(moved(layout, target)).toBe(layout)
  })
})

describe('the bar of a leaf', () => {
  it('shows when a leaf without a bar gets a few tabs', () => {
    expect(barOf(canvas)).toBe('hidden')
    expect(barOf({ ...canvas, panes: ['canvas', 'notes'] })).toBe('labels')
  })

  it('stays with a leaf that is closed and opened again', () => {
    const strip = layoutOf(split('row', 'columns', [0.2, 0.8], [leaf('left', ['layers'], { bar: 'icons' }), canvas]))
    expect(leafOf(openPane(closePane(strip, 'layers'), 'layers'), 'layers')?.bar).toBe('icons')
  })
})

describe('closing and opening a pane', () => {
  it('leaves the whole window to the main pane when every other one is closed', () => {
    const last = panesOf(editor).reduce(closePane, editor)
    expect(last.root).toEqual(canvas)
    expect(panesOf(panesOf(editor).reduce(openPane, last)).toSorted()).toEqual(panesOf(editor).toSorted())
  })

  it('gives the room back to the leaf it was taken from', () => {
    const halved = dropPane(editor, 'notes', { kind: 'beside', leaf: 'left', side: 'right' })
    expect(sizesOf(halved.root, 'top')).toEqual([0.1, 0.1, 0.6, 0.2])
    expect(sizesOf(closePane(halved, 'notes').root, 'top')).toEqual([0.2, 0.6, 0.2])
  })

  it('gives the room to the main pane when no leaf gave it', () => {
    expect(sizesOf(closePane(editor, 'layers').root, 'top')).toEqual([0.8, 0.2])
  })

  it('gives the room to the main pane when the leaf that gave it is gone', () => {
    const halved = dropPane(editor, 'notes', { kind: 'beside', leaf: 'left', side: 'right' })
    const alone = closePane(halved, 'layers')
    expect(sizesOf(alone.root, 'top')).toEqual([0.1, 0.7, 0.2])
    expect(sizesOf(closePane(alone, 'notes').root, 'top')).toEqual([0.8, 0.2])
  })

  it('shows the next tab when the shown one is closed', () => {
    expect(leafOf(closePane(editor, 'properties'), 'notes')).toMatchObject({ panes: ['notes'], active: 'notes' })
  })

  it.each(['layers', 'properties', 'notes', 'pages'])('brings %s back to its place with every size', (pane) => {
    const back = openPane(closePane(editor, pane), pane)
    expect(measured(back.root)).toEqual(measured(editor.root))
    expect(back.closed).toBeUndefined()
  })

  it('brings a middle column back without narrowing its neighbour', () => {
    const four = layoutOf(
      split('row', 'columns', [0.1, 0.2, 0.5, 0.2], [leaf('one', ['files']), leaf('left', ['layers']), canvas, leaf('right', ['properties'])]),
    )
    expect(sizesOf(openPane(closePane(four, 'files'), 'files').root, 'row')).toEqual([0.1, 0.2, 0.5, 0.2])
    expect(sizesOf(openPane(closePane(four, 'layers'), 'layers').root, 'row')).toEqual([0.1, 0.2, 0.5, 0.2])
  })

  it('brings a whole closed column back in the order it was opened again', () => {
    const closed = ['notes', 'properties', 'pages'].reduce(closePane, dropPane(editor, 'pages', { kind: 'beside', leaf: 'right', side: 'bottom' }))
    const back = ['pages', 'properties', 'notes'].reduce(openPane, closed)
    expect(outline(closed.root)).toEqual({ columns: ['layers', 'canvas'] })
    expect(outline(back.root)).toEqual({ columns: ['layers', 'canvas', { rows: ['properties+notes', 'pages'] }] })
    expect(back.closed).toBeUndefined()
  })

  it('opens a pane without a place at the right edge', () => {
    const next = openPane(columns, 'files')
    expect(outline(next.root)).toEqual({ columns: ['layers', 'canvas', 'properties', 'files'] })
    expect(sizesOf(next.root, 'row')).toEqual([0.2, 0.25, 0.3, 0.25])
  })

  it('opens a pane at the right edge when its old place is gone', () => {
    const closed = closePane(closePane(editor, 'notes'), 'properties')
    expect(outline(openPane(closed, 'notes').root)).toEqual({ columns: [{ rows: [{ columns: ['layers', 'canvas'] }, 'pages'] }, 'notes'] })
  })

  it('shows an open pane that is behind another tab', () => {
    expect(leafOf(openPane(editor, 'notes'), 'notes')?.active).toBe('notes')
    expect(openPane(editor, 'properties')).toBe(editor)
  })

  it('never closes the main pane or a pane that is not there', () => {
    expect(closePane(editor, 'canvas')).toBe(editor)
    expect(closePane(editor, 'files')).toBe(editor)
  })
})

describe('sizes', () => {
  it('shares the whole split between the given sizes', () => {
    expect(sizesOf(resizeSplit(editor, 'top', [300, 500, 200]).root, 'top')).toEqual([0.3, 0.5, 0.2])
  })

  it('evens two leaves out', () => {
    const wide = layoutOf(split('row', 'columns', [0.1, 0.3, 0.6], [leaf('one', ['files']), leaf('left', ['layers']), canvas]))
    expect(sizesOf(evenSplit(wide, 'row', 0).root, 'row')).toEqual([0.2, 0.2, 0.6])
  })

  it('gives a leaf beside the main pane its usual quarter', () => {
    expect(sizesOf(evenSplit(columns, 'row', 0).root, 'row')).toEqual([0.25, 0.45, 0.3])
    expect(sizesOf(evenSplit(columns, 'row', 1).root, 'row')).toEqual([0.2, 0.55, 0.25])
  })
})

describe('repairing a saved layout', () => {
  const all = ['canvas', 'layers', 'properties', 'notes', 'pages', 'files']
  const repaired = (saved: unknown, known: readonly string[] = all): LeavesLayout => repairLayout(saved, editor, known)

  it('keeps a good layout with its closed panes as it was', () => {
    const saved = completed(closePane(closePane(editor, 'layers'), 'notes'), all)
    expect(repaired(JSON.parse(JSON.stringify(saved)))).toEqual(saved)
    expect(repaired(JSON.stringify(saved))).toEqual(saved)
  })

  it.each([
    ['nothing', undefined],
    ['null', null],
    ['a text that is not JSON', 'layout'],
    ['a text cut in the middle', JSON.stringify(editor).slice(0, 200)],
    ['a list', []],
    ['another version', { ...editor, version: 2 }],
    ['no root', { version: 1, main: 'canvas' }],
    ['no main pane', { version: 1, main: 'canvas', root: leaf('left', ['layers']) }],
    ['a split without children', { version: 1, main: 'canvas', root: split('row', 'columns', [], []) }],
  ])('returns the fallback for %s', (_, saved) => {
    expect(repaired(saved)).toBe(editor)
  })

  it('drops unknown and doubled panes, empty leaves and splits with one child', () => {
    const saved = layoutOf(
      split('all', 'rows', [0.5, 0.3, 0.2], [
        split('top', 'columns', [0.5, 0.5], [canvas, leaf('old', ['timeline'])]),
        leaf('left', ['layers', 'layers', 'gone', 'pages']),
        leaf('again', ['layers']),
      ]),
    )
    const next = repaired(saved, ['canvas', 'layers', 'pages'])
    expect(outline(next.root)).toEqual({ rows: ['canvas', 'layers+pages'] })
    expect(sizesOf(next.root, 'all')).toEqual([0.625, 0.375])
  })

  it('flattens a split inside a split of the same axis', () => {
    const saved = layoutOf(split('a', 'columns', [0.5, 0.5], [canvas, split('b', 'columns', [0.4, 0.6], [leaf('left', ['layers']), leaf('right', ['notes'])])]))
    const next = repaired(saved, ['canvas', 'layers', 'notes'])
    expect(outline(next.root)).toEqual({ columns: ['canvas', 'layers', 'notes'] })
    expect(sizesOf(next.root, 'a')).toEqual([0.5, 0.2, 0.3])
  })

  it('gives a bar to a leaf with a few tabs', () => {
    const saved = layoutOf(split('a', 'columns', [0.5, 0.5], [leaf('centre', ['layers', 'canvas'], { bar: 'hidden' }), leaf('right', ['notes'])]))
    const next = repaired(saved, ['canvas', 'layers', 'notes'])
    expect(outline(next.root)).toEqual({ columns: ['layers+canvas', 'notes'] })
    expect(leafOf(next, 'canvas')?.bar).toBe('labels')
  })

  it('mends sizes, ids, the shown pane and the bar', () => {
    const saved = {
      version: 1,
      root: {
        type: 'split',
        axis: 'columns',
        sizes: ['wide', -2, Number.NaN],
        children: [
          { type: 'leaf', id: 'x', panes: ['canvas'], active: 'layers', bar: 'hidden' },
          { type: 'leaf', id: 'x', panes: ['layers', 'notes'], active: 'files', bar: 'striped' },
          { type: 'leaf', panes: ['pages', 7] },
        ],
      },
    }
    const next = repaired(saved, ['canvas', 'layers', 'notes', 'pages'])
    expect(next.root).toEqual({
      type: 'split',
      id: 'split-1',
      axis: 'columns',
      sizes: [1 / 3, 1 / 3, 1 / 3],
      children: [
        { type: 'leaf', id: 'x', panes: ['canvas'], active: 'canvas', bar: 'hidden' },
        { type: 'leaf', id: 'leaf-1', panes: ['layers', 'notes'], active: 'layers', bar: 'labels' },
        { type: 'leaf', id: 'leaf-2', panes: ['pages'], active: 'pages', bar: 'labels' },
      ],
    })
  })

  it('keeps only the places of closed panes that make sense and takes the others from the first layout', () => {
    const good = { leaf: 'left', target: { kind: 'edge', side: 'left' }, share: 0.2 }
    const saved = {
      ...columns,
      closed: { files: good, layers: good, gone: good, notes: { ...good, target: { kind: 'edge', side: 'up' } }, pages: { ...good, target: { kind: 'into', leaf: 'left', index: -1 } } },
    }
    expect(repaired(saved).closed).toEqual({
      files: good,
      notes: { leaf: 'right', target: { kind: 'into', leaf: 'right', index: 1 }, share: 1 },
      pages: { leaf: 'foot', target: { kind: 'edge', side: 'bottom' }, share: 0.25 },
    })
  })
})

describe('naming every pane', () => {
  it('lists the panes that are not shown, so nothing is taken for a new one later', () => {
    const next = completed(columns, ['canvas', 'layers', 'properties', 'notes'])
    expect(next.complete).toBe(true)
    expect(Object.keys(next.closed ?? {})).toEqual(['notes'])
    expect(outline(openPane(next, 'notes').root)).toEqual({ columns: ['layers', 'canvas', 'properties', 'notes'] })
  })

  it('returns the same layout when every pane is named', () => {
    const next = completed(columns, ['canvas', 'layers', 'properties', 'notes'])
    expect(completed(next, ['canvas', 'layers', 'properties', 'notes'])).toBe(next)
    expect(completed(openPane(next, 'notes'), ['canvas', 'layers', 'properties', 'notes'])).toMatchObject({ complete: true })
  })
})

describe('panes that a saved layout does not know', () => {
  const all = ['canvas', 'layers', 'properties', 'notes', 'pages']
  const missing = (layout: LeavesLayout, pane: string): LeavesLayout => {
    const { closed, ...rest } = closePane(layout, pane)
    return closed ? { ...rest, complete: true } : layout
  }

  it.each(all.slice(1))('puts %s back where it starts, with every size', (pane) => {
    const next = repairLayout(missing(editor, pane), editor, all)
    expect(measured(next.root)).toEqual(measured(editor.root))
    expect(next.closed).toEqual({})
  })

  it.each(all.slice(1))('leaves %s closed when the layout was written without it, and opens it where it starts', (pane) => {
    const { complete, ...written } = missing(editor, pane)
    const next = repairLayout(written, editor, all)
    expect(complete).toBe(true)
    expect(panesOf(next)).not.toContain(pane)
    expect(measured(openPane(next, pane).root)).toEqual(measured(editor.root))
  })

  it('puts all of them back at once', () => {
    const saved = all.slice(1).reduce(missing, editor)
    expect(outline(saved.root)).toBe('canvas')
    expect(panesOf(repairLayout(saved, editor, all)).toSorted()).toEqual(all.toSorted())
  })

  it('puts a missing tab beside its old neighbour, wherever that one stands now', () => {
    const saved = missing(dropPane(editor, 'properties', { kind: 'into', leaf: 'foot', index: 0 }), 'notes')
    expect(outline(repairLayout(saved, editor, all).root)).toEqual({ rows: [{ columns: ['layers', 'canvas'] }, 'properties+notes+pages'] })
  })

  it('does not change the shown tab of the leaf it comes back to', () => {
    const start = layoutOf(split('row', 'columns', [0.3, 0.7], [leaf('left', ['layers', 'notes', 'pages'], { active: 'pages' }), canvas]))
    const saved = missing({ ...start, root: openPane(start, 'layers').root }, 'notes')
    expect(leafOf(repairLayout(saved, start, all), 'notes')).toMatchObject({ panes: ['layers', 'notes', 'pages'], active: 'layers' })
  })

  it('leaves a pane closed that was closed on purpose', () => {
    const saved = completed(closePane(editor, 'notes'), all)
    expect(repairLayout(saved, editor, all)).toEqual(saved)
  })

  it('leaves a pane closed that starts closed and remembers its place', () => {
    const start = closePane(editor, 'pages')
    const next = repairLayout(missing(editor, 'pages'), start, all)
    expect(panesOf(next)).not.toContain('pages')
    expect(outline(openPane(next, 'pages').root)).toEqual(outline(editor.root))
  })
})

it('lists the open panes in the order of the leaves', () => {
  expect(panesOf(editor)).toEqual(['layers', 'canvas', 'properties', 'notes', 'pages'])
})
