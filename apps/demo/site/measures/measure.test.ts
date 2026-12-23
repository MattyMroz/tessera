import { expect, test } from 'vitest'
import { makeThing, roundAll } from './make-thing'
import { measure } from './measure'
import type { Thing } from './thing'

function measureFrame(...inside: readonly Thing[]) {
  return measure(makeThing('frame', [0, 0, 400, 400], { inside }))
}

test('controls of one height in one row are one measure from the first to the last', () => {
  const { heights } = measureFrame(makeThing('box', [0, 0, 80, 32]), makeThing('track', [88, 0, 120, 32]))
  expect(heights).toMatchObject([{ name: 'H', size: 32, area: { left: 0, right: 208 }, isNested: false }])
})

test('a control of another height is measured apart and has no name', () => {
  const { heights } = measureFrame(makeThing('box', [0, 0, 80, 32]), makeThing('box', [88, -2.5, 80, 37]))
  expect(heights.map(({ name, size }) => [name, size])).toEqual([['H', 32], [undefined, 37]])
})

test('a control in a control is measured as nested, around the outer one', () => {
  const tile = makeThing('box', [4, 4, 50, 24])
  const { heights } = measureFrame(makeThing('track', [0, 0, 120, 32], { inside: [tile] }))
  expect(heights.map(({ name, isNested, around }) => [name, isNested, around.right])).toEqual([['H', false, 120], ['inner', true, 120]])
})

test('a gap between neighbours has the name of its size, and none when no name fits', () => {
  const { gaps } = measureFrame(makeThing('box', [0, 0, 80, 32]), makeThing('box', [88.2, 0, 80, 32]), makeThing('box', [179, 0, 80, 32]))
  expect(gaps.map(({ axis, name, size }) => [axis, name, Number(size.toFixed(1))])).toEqual([['x', 'near', 8.2], ['x', undefined, 10.8]])
})

test('neighbours one under the other have gaps between their lines, as wide as the narrower line', () => {
  const lines = [makeThing('text', [0, 0, 200, 20]), makeThing('text', [0, 24, 300, 20]), makeThing('box', [100, 60, 80, 32]), makeThing('box', [188, 60, 80, 32])]
  const { gaps } = measureFrame(...lines)
  expect(gaps.map(({ axis, name, area }) => [axis, name, area.left, area.right])).toEqual([
    ['x', 'near', 180, 188],
    ['y', 'inset', 0, 200],
    ['y', 'stack', 100, 268],
  ])
})

test('a size with two names takes the name its group declares, and pad in a surface', () => {
  const inside = [makeThing('text', [16, 16, 200, 20]), makeThing('text', [16, 52, 200, 20])]
  const nameIn = (container: Thing) => measureFrame(container).gaps.map(({ name }) => name)
  expect(nameIn(makeThing('group', [0, 0, 232, 88], { inside }))).toEqual(['stack'])
  expect(nameIn(makeThing('group', [0, 0, 232, 88], { inside, gap: 'pad' }))).toEqual(['pad'])
  expect(nameIn(makeThing('surface', [0, 0, 232, 88], { inside }))).toEqual(['pad'])
})

test('free space is not a gap: more than the largest name, or before a thing that is pushed away', () => {
  const label = makeThing('label slot', [0, 0, 50, 20])
  expect(measureFrame(label, makeThing('label slot', [91, 0, 50, 20])).gaps).toEqual([])
  expect(measureFrame(label, makeThing('end slot', [77, 0, 50, 20], { isPushed: true })).gaps).toEqual([])
  expect(measureFrame(label, makeThing('label slot', [77, 0, 50, 20])).gaps).toMatchObject([{ name: undefined, size: 27 }])
})

test('a floating thing has a height but no neighbours', () => {
  const { gaps, heights } = measureFrame(makeThing('text', [0, 0, 100, 20]), makeThing('box', [105, 0, 32, 32], { isFloating: true }))
  expect([gaps.length, heights.length]).toEqual([0, 1])
})

test('the content of a surface has a line on both sides, pad from the edges', () => {
  const { lines } = measureFrame(makeThing('surface', [10, 0, 300, 200]))
  expect(lines).toEqual([
    { x: 26, edge: 10, top: 0, bottom: 200 },
    { x: 294, edge: 310, top: 0, bottom: 200 },
  ])
})

test('a rounded thing in the corner of another one gives two circles with one center', () => {
  const tile = makeThing('box', [4, 4, 60, 24], { corners: roundAll(12) })
  const { circles } = measureFrame(makeThing('track', [0, 0, 200, 32], { corners: roundAll(16), inside: [makeThing('tiles slot', [0, 0, 200, 32], { inside: [tile] })] }))
  expect(circles).toEqual([
    { x: 16, y: 16, radius: 16 },
    { x: 16, y: 16, radius: 12 },
  ])
})

test('a wrapper of the same shape is not a thing in another one', () => {
  const corners = roundAll(16)
  const wrapper = makeThing('tiles slot', [0, 0, 200, 32], { corners })
  expect(measureFrame(makeThing('track', [0, 0, 200, 32], { corners, inside: [wrapper] })).circles).toEqual([])
})

test('a rounded thing away from the corners gives no circles', () => {
  const button = makeThing('box', [20, 20, 80, 32], { corners: roundAll(16) })
  expect(measureFrame(makeThing('surface', [0, 0, 200, 100], { corners: roundAll(20), inside: [button] })).circles).toEqual([])
})
