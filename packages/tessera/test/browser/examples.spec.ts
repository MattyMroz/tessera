import { expect, test } from '@playwright/test'
import { ELEMENT_NAMES, examplesOf, standsInRow } from './demo-names'

const NEEDED = ['Preview', 'InRow', 'Extremes']

test.skip(({ browserName }) => browserName !== 'chromium', 'the examples are the same for every browser')

for (const name of ELEMENT_NAMES) {
  test(`${name} has every example that the tests of all elements show`, () => {
    const needed = NEEDED.filter((example) => example !== 'InRow' || standsInRow(name))
    expect(needed.filter((example) => !examplesOf(name).includes(example))).toEqual([])
  })
}
