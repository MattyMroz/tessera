import { expect, it } from 'vitest'
import type { Box } from '../../sliding/edges'
import { arrange, edgesOf, type Frame, type LeastSize } from './leaves-arrange'
import { previewOf, towards, zoneAt } from './leaves-drop'
import {
  closePane,
  completed,
  dropPane,
  evenSplit,
  leafOf,
  leavesOf,
  openPane,
  panesOf,
  repairLayout,
  type DropTarget,
  type LayoutNode,
  type LeavesLayout,
  type LeavesSide,
} from './leaves-layout'

const PANES = ['canvas', 'layers', 'properties', 'notes', 'pages', 'files', 'history'] as const
const SIDES: readonly LeavesSide[] = ['top', 'right', 'bottom', 'left']
const RUNS = 60
const STEPS = 40

type Random = { readonly unit: () => number; readonly below: (count: number) => number; readonly from: <T>(items: readonly T[]) => T }

function randomFrom(seed: number): Random {
  let state = seed
  const unit = (): number => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
  const below = (count: number): number => Math.floor(unit() * count)
  return {
    unit,
    below,
    from: <T>(items: readonly T[]): T => {
      const item = items[below(items.length)]
      if (item === undefined) throw new Error('nothing to pick from')
      return item
    },
  }
}

function frozen<T>(value: T): T {
  if (typeof value === 'object' && value !== null) {
    Object.values(value).forEach(frozen)
    Object.freeze(value)
  }
  return value
}

function problemsOf(layout: LeavesLayout): string[] {
  const problems: string[] = []
  const ids = new Set<string>()
  const visit = (node: LayoutNode): void => {
    if (ids.has(node.id)) problems.push(`doubled id ${node.id}`)
    ids.add(node.id)
    if (node.type === 'leaf') {
      if (node.panes.length === 0) problems.push(`empty leaf ${node.id}`)
      if (!node.panes.includes(node.active)) problems.push(`${node.id} shows a pane it does not hold`)
      if (node.panes.length > 1 && node.bar === 'hidden') problems.push(`tabs without a bar in ${node.id}`)
      return
    }
    if (node.children.length < 2) problems.push(`split ${node.id} with ${node.children.length} children`)
    if (node.children.length !== node.sizes.length) problems.push(`split ${node.id} with the wrong count of sizes`)
    if (node.sizes.some((size) => !(size > 0))) problems.push(`split ${node.id} with a size of ${node.sizes.join(', ')}`)
    if (Math.abs(node.sizes.reduce((sum, size) => sum + size, 0) - 1) > 1e-9) problems.push(`sizes of ${node.id} do not add up to 1`)
    if (node.children.some((child) => child.type === 'split' && child.axis === node.axis)) problems.push(`split ${node.id} holds a split of its axis`)
    node.children.forEach(visit)
  }
  visit(layout.root)
  const panes = panesOf(layout)
  if (new Set(panes).size !== panes.length) problems.push('a pane in two places')
  if (!panes.includes(layout.main)) problems.push('no main pane')
  if (Object.keys(layout.closed ?? {}).some((pane) => panes.includes(pane))) problems.push('an open pane with a place to come back to')
  return problems
}

const START: LeavesLayout = {
  version: 1,
  main: 'canvas',
  root: {
    type: 'split',
    id: 'row',
    axis: 'columns',
    sizes: [0.2, 0.6, 0.2],
    children: [
      { type: 'leaf', id: 'left', panes: ['layers', 'pages'], active: 'pages', bar: 'labels' },
      { type: 'leaf', id: 'centre', panes: ['canvas'], active: 'canvas', bar: 'hidden' },
      { type: 'leaf', id: 'right', panes: ['properties', 'notes', 'history'], active: 'notes', bar: 'icons' },
    ],
  },
}

const START_WITH_A_BAR: LeavesLayout = {
  ...START,
  root: { ...START.root, children: leavesOf(START.root).map((leaf) => (leaf.id === 'centre' ? { ...leaf, bar: 'labels' } : leaf)) } as LayoutNode,
}

function randomTarget({ from, below }: Random, layout: LeavesLayout): DropTarget {
  const leaf = from(leavesOf(layout.root)).id
  const side = from(SIDES)
  return from<DropTarget>([
    { kind: 'into', leaf, index: below(4) },
    { kind: 'swap', leaf },
    { kind: 'beside', leaf, side },
    { kind: 'edge', side },
  ])
}

function changed(random: Random, layout: LeavesLayout): LeavesLayout {
  const pane = random.from(PANES)
  const steps: readonly (() => LeavesLayout)[] = [
    () => dropPane(layout, pane, randomTarget(random, layout)),
    () => dropPane(layout, pane, randomTarget(random, layout)),
    () => closePane(layout, pane),
    () => openPane(layout, pane),
    () => evenSplit(layout, layout.root.id, 0),
    () => {
      const target = towards(layout, pane, random.from(SIDES))
      return target ? dropPane(layout, pane, target) : layout
    },
  ]
  return random.from(steps)()
}

function walks(check: (layout: LeavesLayout, random: Random) => void): void {
  for (let seed = 1; seed <= RUNS; seed += 1) {
    const random = randomFrom(seed)
    let layout = frozen(seed % 2 === 0 ? START : START_WITH_A_BAR)
    for (let step = 0; step < STEPS; step += 1) {
      layout = frozen(changed(random, layout))
      check(layout, random)
    }
  }
}

const least: LeastSize = (pane) => (pane === 'canvas' ? { width: 320, height: 200 } : { width: 180, height: 90 })

function randomFrame({ below }: Random): Frame {
  return { width: 300 + below(1500), height: 200 + below(900), gap: 6, inset: 6, bar: 36 }
}

it('keeps every rule of a layout through random moves without changing the layout before', () => {
  walks((layout) => expect(problemsOf(layout)).toEqual([]))
})

it('reads every random layout back from its text without a change', () => {
  const rounded = (layout: LeavesLayout): unknown => JSON.parse(JSON.stringify(layout), (_, value: unknown) => (typeof value === 'number' ? Number(value.toFixed(9)) : value))
  walks((layout) => {
    const whole = completed(layout, PANES)
    expect(rounded(repairLayout(JSON.stringify(whole), START, PANES))).toEqual(rounded(whole))
  })
})

it('reads a random layout with a lost pane and shows every pane of the first layout that is not closed', () => {
  walks((layout, random) => {
    const lost = random.from(PANES.filter((pane) => pane !== layout.main))
    const saved = JSON.stringify(completed(layout, PANES)).replaceAll(`"${lost}"`, '"gone"')
    const read = repairLayout(saved, START, PANES)
    expect(problemsOf(read)).toEqual([])
    expect(panesOf(read).includes(lost)).toBe(panesOf(START).includes(lost))
  })
})

it('shows the preview exactly where the pane lands, for random layouts, frames and points', () => {
  let landed = 0
  walks((layout, random) => {
    const frame = randomFrame(random)
    const pane = random.from([...panesOf(layout), 'files'])
    const places = arrange(layout, least, frame)
    const point = { x: random.below(frame.width), y: random.below(frame.height) }
    const target = zoneAt(point, { layout, pane, frame, places, tabs: () => [], mirrored: false })?.target
    if (!target) return
    const next = dropPane(layout, pane, target)
    const leaf = leafOf(next, pane)
    if (!leaf) return
    landed += 1
    expect(previewOf(layout, pane, target, least, frame)).toEqual(arrange(next, least, frame).leaves.get(leaf.id)?.box)
  })
  expect(landed).toBeGreaterThan(RUNS * STEPS * 0.5)
})

it('names the same edges from the layout as from the places, for random folds', () => {
  walks((layout, random) => {
    const { leaves, edges } = arrange(layout, least, randomFrame(random))
    const folded = new Set([...leaves].flatMap(([id, place]) => (place.folded ? [id] : [])))
    const names = (found: readonly { readonly split: string; readonly index: number; readonly axis: string }[]): readonly string[] => found.map(({ split, index, axis }) => `${split} ${index} ${axis}`).sort()
    expect(names(edgesOf(layout.root, folded))).toEqual(names(edges))
  })
})

it('keeps random leaves inside the frame and apart from each other', () => {
  const crosses = (a: Box, b: Box): boolean => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height
  walks((layout, random) => {
    const frame = { ...randomFrame(random), width: 700 + random.below(1300), height: 500 + random.below(700) }
    const boxes = [...arrange(layout, least, frame).leaves.values()].map(({ box }) => box)
    expect(boxes.filter((box) => box.width < 0 || box.height < 0 || box.x < 6 || box.y < 6 || box.x + box.width > frame.width - 6 || box.y + box.height > frame.height - 6)).toEqual([])
    expect(boxes.filter((box, index) => boxes.some((other, at) => at > index && crosses(box, other)))).toEqual([])
  })
})
