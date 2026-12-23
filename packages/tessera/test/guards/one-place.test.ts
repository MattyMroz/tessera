import { expect, test } from 'vitest'
import { findCopies, type Fact } from './one-place'
import { findSources } from './sources'

const BESIDE_CODE = /\.(?:test|spec|doc|demo)\.tsx?$/
const CODE = findSources(/\.tsx?$/).filter(({ path }) => !BESIDE_CODE.test(path))

const FACTS: readonly Fact[] = [{ name: 'the direction of a thing', written: /\.direction\b/g, place: 'behavior/direction.ts' }]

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
