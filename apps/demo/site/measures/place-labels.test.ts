import { expect, test } from 'vitest'
import { placeLabels, type LabelRequest } from './place-labels'
import type { Area } from './thing'

function ask(text: string, need: LabelRequest['need'], ...points: readonly (readonly [number, number])[]): LabelRequest {
  return { text, need, tone: need === 'always' ? 'wrong' : 'gap', centers: points.map(([x, y]) => () => ({ x, y })) }
}

function listPlaced(requests: readonly LabelRequest[], obstacles: readonly Area[] = []): readonly (readonly [string, number, number])[] {
  return [...placeLabels(requests, obstacles).values()].map(({ text, area }) => [text, (area.left + area.right) / 2, (area.top + area.bottom) / 2] as const)
}

const BUTTON: Area = { left: 0, top: 0, right: 100, bottom: 32 }

test('a label takes its first place that covers neither a label nor a control', () => {
  const requests = [ask('near 8', 'first', [50, 16], [50, 50]), ask('gap 6', 'first', [50, 50], [50, 70])]
  expect(listPlaced(requests, [BUTTON])).toEqual([['near 8', 50, 50], ['gap 6', 50, 70]])
})

test('the first label with a text is shown even over a control, a repeated one only where there is room', () => {
  const requests = [ask('H 32', 'first', [50, 16]), ask('H 32', 'first', [50, 20]), ask('H 32', 'first', [300, 16])]
  expect(listPlaced(requests, [BUTTON])).toEqual([['H 32', 50, 16], ['H 32', 300, 16]])
})

test('a size without a name goes before every other label and is never left out', () => {
  const requests = [ask('near 8', 'first', [50, 50]), ask('no name 11', 'always', [50, 50]), ask('no name 11', 'always', [50, 16])]
  expect(listPlaced(requests, [BUTTON]).map(([text]) => text)).toEqual(['no name 11', 'no name 11', 'near 8'])
})

test('a gap inside a control is named once, and a spare label waits for room', () => {
  const requests = [ask('gap 6', 'once', [200, 50]), ask('gap 6', 'once', [300, 50]), ask('inner 24', 'spare', [50, 16])]
  expect(listPlaced(requests, [BUTTON])).toEqual([['gap 6', 200, 50]])
})
