import { expect, test } from 'vitest'
import { findStrayStyles, findWrongLayers, findWrongOrder } from './layers'
import { findSources, SOURCES } from './sources'

test('stylesheets stand only in pillars and blocks', () => {
  expect(findStrayStyles(SOURCES)).toEqual([])
})

test('a stylesheet of an element, a second one of a block and a loose one are found', () => {
  const paths = ['components/button/button.css', 'blocks/box/look.css', 'theme/theme.css', 'blocks/box/box.css', 'tessera.css']
  expect(findStrayStyles(paths.map((path) => ({ path, text: '' }))).map((problem) => problem.split(':')[0])).toEqual(paths.slice(0, 3))
})

test('every pillar and block keeps its styles in its own layer', () => {
  expect(findSources(/^(?:pillars|blocks)\/.+\.css$/).flatMap(findWrongLayers)).toEqual([])
})

test('styles outside a layer, in a wrong layer and in a nested layer are found', () => {
  const text = "@import './x.css';\n:root { --ts-size-cell: 1px; }\n@layer tessera.blocks {\n  @layer extra {\n    i { margin: 0; }\n  }\n}"
  expect(findWrongLayers({ path: 'pillars/size/size.css', text })).toEqual([
    'pillars/size/size.css:2: ":root" stands outside @layer tessera.pillars',
    'pillars/size/size.css:3: "@layer tessera.blocks" stands outside @layer tessera.pillars',
    'pillars/size/size.css:4: "@layer extra" stands outside @layer tessera.pillars',
    'pillars/size/size.css:1: "@import \'./x.css\'" stands outside @layer tessera.pillars',
  ])
  expect(findWrongLayers({ path: 'blocks/box/box.css', text: '@property --ts-size-cell {\n  inherits: true;\n}' })).toHaveLength(1)
})

test('the order of the layers stands in one statement', () => {
  const files = findSources(/^layers\.css$/)
  expect(files).toHaveLength(1)
  expect(files.flatMap(findWrongOrder)).toEqual([])
})

test('blocks under pillars and a rule beside the order are found', () => {
  const texts = ['@layer tessera.blocks, tessera.pillars;', '@layer tessera.pillars, tessera.blocks;\ni { margin: 0; }']
  expect(texts.flatMap((text) => findWrongOrder({ path: 'layers.css', text }))).toHaveLength(2)
})
