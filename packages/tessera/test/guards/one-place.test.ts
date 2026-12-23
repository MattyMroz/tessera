import { expect, test } from 'vitest'
import { findCopies, type Fact } from './one-place'
import { findSources } from './sources'

const BESIDE_CODE = /\.(?:test|spec|doc|demo)\.tsx?$/
const CODE = findSources(/\.tsx?$/).filter(({ path }) => !BESIDE_CODE.test(path))

const FACTS: readonly Fact[] = [
  { name: 'the direction of a thing', written: /\.direction\b/g, place: 'behavior/direction.ts' },
  { name: 'the list of sizes', written: /'sm', 'md'/g, place: 'theme/choices.ts' },
  { name: 'the list of modes', written: /'light', 'dark'/g, place: 'theme/choices.ts' },
  { name: 'the list of sides', written: /'top', 'right'/g, place: 'behavior/sides.ts' },
  { name: 'the list of axes', written: /\['row', 'column'\]/g, place: 'blocks/cell/axes.ts' },
  { name: 'the pace of a flight', written: /'--ts-motion-lead'/g, place: 'behavior/sliding/read-pace.ts' },
  { name: 'what is off', written: /:disabled, \[/g, place: 'behavior/things.ts' },
  { name: 'the main button of a pointer', written: /PRIMARY_(?:BUTTON|HELD) = /g, place: 'behavior/pointer.ts' },
  { name: 'the filter of one pointer', written: /pointerId === (?:press\.)?pointer/g, place: 'behavior/pointer.ts' },
  { name: 'the mark of a thing that gives way', written: /data-press=|'data-press':/g, place: 'blocks/cell/cell.tsx' },
]

test('what every script needs is written in one place', () => {
  expect(findCopies(CODE, FACTS)).toEqual([])
})

test('a second place and a place that lost its fact are found', () => {
  const sides: Fact = { name: 'the list of sides', written: /'top', 'right'/g, place: 'behavior/sides.ts' }
  const copy = { path: 'blocks/layer/layer.tsx', text: "export const X = 1\nexport const SIDES = ['top', 'right']" }
  expect(findCopies([copy, { path: 'behavior/sides.ts', text: "const SIDES = ['top', 'right']" }], [sides])).toEqual([
    'blocks/layer/layer.tsx:2: the list of sides already stands in behavior/sides.ts, take it from there',
  ])
  expect(findCopies([], [sides])).toEqual(['behavior/sides.ts: the list of sides does not stand here any more'])
})
