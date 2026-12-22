import { describe, expect, it } from 'vitest'
import { arrange, floatingBox, sharedOut, type Arrangement, type Frame, type LeastSize } from './leaves-arrange'
import type { LayoutNode, LeafNode, LeavesAxis, LeavesLayout, SplitNode } from './leaves-layout'

const BAR = 36

function leaf(id: string, panes: readonly string[] = [id]): LeafNode {
  return { type: 'leaf', id, panes, active: panes[0] ?? '', bar: id === 'canvas' ? 'hidden' : 'labels' }
}

function split(id: string, axis: LeavesAxis, sizes: readonly number[], children: readonly LayoutNode[]): SplitNode {
  return { type: 'split', id, axis, sizes, children }
}

const editor: LeavesLayout = {
  version: 1,
  main: 'canvas',
  root: split('row', 'columns', [0.2, 0.6, 0.2], [leaf('layers'), leaf('canvas'), split('side', 'rows', [0.5, 0.5], [leaf('properties'), leaf('notes')])]),
}

const least: LeastSize = (pane) => (pane === 'canvas' ? { width: 400, height: 240 } : { width: 200, height: 120 })

function frameOf(width: number, height: number): Frame {
  return { width, height, gap: 6, inset: 6, bar: BAR }
}

function boxes({ leaves }: Arrangement): Record<string, readonly number[]> {
  return Object.fromEntries([...leaves].map(([id, { box }]) => [id, [box.x, box.y, box.width, box.height]]))
}

function folded({ leaves }: Arrangement): Record<string, LeavesAxis> {
  return Object.fromEntries([...leaves].flatMap(([id, place]) => (place.folded ? [[id, place.folded] as const] : [])))
}

describe('sharing room', () => {
  it('follows the shares when every least size fits', () => {
    expect(sharedOut(1000, [0.2, 0.6, 0.2], [100, 100, 100])).toEqual([200, 600, 200])
  })

  it('holds a least size and shares the rest', () => {
    expect(sharedOut(1000, [0.1, 0.6, 0.3], [200, 100, 100]).map(Math.round)).toEqual([200, 533, 267])
  })

  it('holds the sizes that get too small after another one is held', () => {
    expect(sharedOut(600, [0.1, 0.4, 0.5], [300, 125, 100]).map(Math.round)).toEqual([300, 133, 167])
    expect(sharedOut(600, [0.1, 0.4, 0.5], [350, 125, 100]).map(Math.round)).toEqual([350, 125, 125])
  })
})

describe('arranging leaves', () => {
  it('fills the frame with whole pixels, one gap between the leaves and one margin around them', () => {
    expect(boxes(arrange(editor, least, frameOf(1424, 812)))).toEqual({
      layers: [6, 6, 280, 800],
      canvas: [292, 6, 840, 800],
      properties: [1138, 6, 280, 397],
      notes: [1138, 409, 280, 397],
    })
  })

  it('puts one edge in every gap between open leaves', () => {
    expect(arrange(editor, least, frameOf(1424, 812)).edges).toEqual([
      { split: 'row', index: 0, axis: 'columns', box: { x: 286, y: 6, width: 6, height: 800 } },
      { split: 'row', index: 1, axis: 'columns', box: { x: 1132, y: 6, width: 6, height: 800 } },
      { split: 'side', index: 0, axis: 'rows', box: { x: 1138, y: 403, width: 280, height: 6 } },
    ])
  })

  it('keeps the least width of a leaf and takes it from the others', () => {
    expect(boxes(arrange(editor, least, frameOf(924, 812)))).toMatchObject({ layers: [6, 6, 200, 800], canvas: [212, 6, 500, 800], properties: [718, 6, 200, 397] })
  })
})

describe('arranging in a small frame', () => {
  it('folds the leaf farthest from the main pane and the last of two equally far', () => {
    const places = arrange(editor, least, frameOf(800, 812))
    expect(folded(places)).toEqual({ properties: 'columns', notes: 'columns' })
    expect(boxes(places)).toMatchObject({ layers: [6, 6, 200, 800], canvas: [212, 6, 540, 800], properties: [758, 6, BAR, 397], notes: [758, 409, BAR, 397] })
  })

  it('folds every leaf around the main pane when there is no room for one', () => {
    const places = arrange(editor, least, frameOf(500, 812))
    expect(folded(places)).toEqual({ layers: 'columns', properties: 'columns', notes: 'columns' })
    expect(boxes(places)).toMatchObject({ layers: [6, 6, BAR, 800], canvas: [48, 6, 404, 800] })
  })

  it('gives the main pane what is left when even that is too small', () => {
    expect(boxes(arrange(editor, least, frameOf(320, 812)))).toMatchObject({ canvas: [48, 6, 224, 800] })
  })

  it('opens the leaves again in a bigger frame without a change of the layout', () => {
    expect(folded(arrange(editor, least, frameOf(823, 812)))).toEqual({ properties: 'columns', notes: 'columns' })
    expect(folded(arrange(editor, least, frameOf(824, 812)))).toEqual({})
  })

  it('keeps the first leaf of a side column open and folds the ones below it', () => {
    const places = arrange(editor, least, frameOf(1424, 300))
    expect(folded(places)).toEqual({ notes: 'rows' })
    expect(boxes(places)).toMatchObject({ properties: [1138, 6, 280, 246], notes: [1138, 258, 280, BAR] })
  })

  it('gives no edge beside a folded leaf', () => {
    expect(arrange(editor, least, frameOf(800, 812)).edges).toEqual([{ split: 'row', index: 0, axis: 'columns', box: { x: 206, y: 6, width: 6, height: 800 } }])
  })

  it('keeps two folded columns beside each other', () => {
    const wide: LeavesLayout = {
      version: 1,
      main: 'canvas',
      root: split('row', 'columns', [0.6, 0.4], [
        leaf('canvas'),
        split('side', 'rows', [0.5, 0.5], [split('pair', 'columns', [0.7, 0.3], [leaf('properties'), leaf('notes')]), leaf('files')]),
      ]),
    }
    expect(boxes(arrange(wide, least, frameOf(600, 812)))).toEqual({
      canvas: [6, 6, 504, 800],
      properties: [516, 6, BAR, 397],
      notes: [558, 6, BAR, 397],
      files: [516, 409, 78, 397],
    })
  })
})

describe('floating a folded leaf', () => {
  const small = frameOf(500, 812)

  it('opens to the side of the main pane with the least size of the leaf', () => {
    const places = arrange(editor, least, small)
    expect(floatingBox(editor, 'layers', places, least, small)).toEqual({ x: 48, y: 6, width: 200, height: 800 })
    expect(floatingBox(editor, 'notes', places, least, small)).toEqual({ x: 252, y: 409, width: 200, height: 397 })
  })

  it('stays inside a frame smaller than the least size', () => {
    const tiny = frameOf(180, 100)
    const box = floatingBox(editor, 'notes', arrange(editor, least, tiny), least, tiny)
    expect(box).toEqual({ x: 6, y: 6, width: 126, height: 88 })
  })

  it('opens above a leaf folded at the bottom', () => {
    const low = frameOf(1424, 300)
    expect(floatingBox(editor, 'notes', arrange(editor, least, low), least, low)).toEqual({ x: 1138, y: 96, width: 280, height: 156 })
  })

  it('has no box for an open leaf', () => {
    const wide = frameOf(1424, 812)
    expect(floatingBox(editor, 'layers', arrange(editor, least, wide), least, wide)).toBeUndefined()
  })
})
