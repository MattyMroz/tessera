import { describe, expect, it } from 'vitest'
import {
  closePane,
  dropPane,
  evenSplit,
  leafOf,
  openPane,
  panesOf,
  repairLayout,
  resizeSplit,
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
    ['the leaf of the main pane', 'layers', { kind: 'into', leaf: 'centre', index: 0 }],
    ['a leaf that is gone', 'layers', { kind: 'into', leaf: 'nowhere', index: 0 }],
    ['a place for the main pane', 'canvas', { kind: 'into', leaf: 'left', index: 0 }],
  ] as const)('returns the same layout for %s', (_, pane, target) => {
    expect(dropPane(editor, pane, target)).toBe(editor)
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
    ['its own leaf', 'layers', 'left'],
    ['the main pane', 'layers', 'centre'],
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

describe('closing and opening a pane', () => {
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
  const known = ['canvas', 'layers', 'properties', 'notes', 'pages', 'files']
  const repaired = (saved: unknown): LeavesLayout => repairLayout(saved, editor, known)

  it('keeps a good layout with its closed panes as it was', () => {
    const saved = closePane(closePane(editor, 'layers'), 'notes')
    expect(repaired(JSON.parse(JSON.stringify(saved)))).toEqual(saved)
  })

  it.each([
    ['nothing', undefined],
    ['null', null],
    ['a text', 'layout'],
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
    const next = repaired(saved)
    expect(outline(next.root)).toEqual({ rows: ['canvas', 'layers+pages'] })
    expect(sizesOf(next.root, 'all')).toEqual([0.625, 0.375])
  })

  it('flattens a split inside a split of the same axis', () => {
    const saved = layoutOf(split('a', 'columns', [0.5, 0.5], [canvas, split('b', 'columns', [0.4, 0.6], [leaf('left', ['layers']), leaf('right', ['notes'])])]))
    expect(outline(repaired(saved).root)).toEqual({ columns: ['canvas', 'layers', 'notes'] })
    expect(sizesOf(repaired(saved).root, 'a')).toEqual([0.5, 0.2, 0.3])
  })

  it('leaves the main pane alone in its leaf', () => {
    const saved = layoutOf(split('a', 'columns', [0.5, 0.5], [leaf('centre', ['layers', 'canvas']), leaf('right', ['notes'])]))
    expect(outline(repaired(saved).root)).toEqual({ columns: ['canvas', 'notes'] })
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
    const next = repaired(saved)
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

  it('keeps only the places of closed panes that make sense', () => {
    const good = { leaf: 'left', target: { kind: 'edge', side: 'left' }, share: 0.2 }
    const saved = {
      ...columns,
      closed: { files: good, layers: good, gone: good, notes: { ...good, target: { kind: 'edge', side: 'up' } }, pages: { ...good, target: { kind: 'into', leaf: 'left', index: -1 } } },
    }
    expect(repaired(saved).closed).toEqual({ files: good })
  })
})

it('lists the open panes in the order of the leaves', () => {
  expect(panesOf(editor)).toEqual(['layers', 'canvas', 'properties', 'notes', 'pages'])
})
