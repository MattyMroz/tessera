import { expect, test } from '@playwright/test'
import { ELEMENT_NAMES, examplesOf, opensList, pagesOf, standsInRow } from './demo-names'
import { open } from './open'

const NEEDED = ['Preview', 'InRow', 'Extremes']
const LIST_TRIGGERS = "[aria-haspopup='menu'], [aria-haspopup='listbox']"

test.skip(({ browserName }) => browserName !== 'chromium', 'the examples are the same for every browser')

for (const name of ELEMENT_NAMES) {
  test(`${name} has every example that the tests of all elements show`, () => {
    const needed = NEEDED.filter((example) => example !== 'InRow' || standsInRow(name))
    expect(needed.filter((example) => !examplesOf(name).includes(example))).toEqual([])
  })

  test(`${name} names a list to open when its examples have one`, async ({ page }) => {
    await open(page, `${name}/Preview`)
    const hasList = (await page.locator(LIST_TRIGGERS).count()) > 0
    expect(pagesOf(name).some(opensList)).toBe(hasList)
  })
}
