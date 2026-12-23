import { expect, test } from 'vitest'
import { readSpecification } from '../specification'
import { findPillarsWithoutRows } from './pillar-rows'
import { SOURCES } from './sources'

test('every public value of a pillar has a row in the specification', () => {
  expect(findPillarsWithoutRows(SOURCES, readSpecification())).toEqual([])
})
