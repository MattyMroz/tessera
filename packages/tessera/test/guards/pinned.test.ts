import { expect, test } from 'vitest'
import { RAIL_PARTS } from '../../src/blocks/bar/bar'
import { readSheet } from './css'
import { findSources } from './sources'

const PINNED = [['--ts-size-rail-parts', RAIL_PARTS]] as const

const declarations = findSources(/^pillars\/.+\.css$/).flatMap((sheet) => readSheet(sheet).declarations)

test.each(PINNED)('%s, which the server has to know before any style, is the one of its pillar', (name, known) => {
  expect(declarations.filter(({ property }) => property === name).map(({ value }) => Number(value))).toEqual([known])
})
