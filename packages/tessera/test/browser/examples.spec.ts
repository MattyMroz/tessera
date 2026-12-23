import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from '@playwright/test'
import { ELEMENT_NAMES, examplesOf } from './demo-names'

const COMPONENTS = resolve(import.meta.dirname, '../../src/components')
const NEEDED = ['Preview', 'InRow', 'InCard', 'Extremes']
const NOT_IN_ROW = /^\s*inRow: false,?$/m

test.skip(({ browserName }) => browserName !== 'chromium', 'the examples are the same for every browser')

for (const name of ELEMENT_NAMES) {
  test(`${name} has every example that the tests of all elements show`, () => {
    const doc = resolve(COMPONENTS, name, `${name}.doc.ts`)
    const needed = existsSync(doc) && NOT_IN_ROW.test(readFileSync(doc, 'utf8')) ? NEEDED.filter((example) => example !== 'InRow') : NEEDED
    expect(needed.filter((example) => !examplesOf(name).includes(example))).toEqual([])
  })
}
