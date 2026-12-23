import { expect, test } from '@playwright/test'
import { readSpecification } from '../specification'
import { readContract } from './number-claims'
import { findBadLengths, findDifferences } from './number-findings'
import { NARROW } from './number-letters'
import { ALSO_ASKED, lengthOf, type Claim, type Place } from './number-words'
import { FINGER, open, SCREEN_SCALES, SIZES, withPage, withScreenScale } from './open'
import { readValues, show } from './pillar-values'

const DEMO = 'blocks/text/Voices'
const HEIGHT_ON_TOUCH = '--ts-size-touch'
const HEIGHT_NOW = '--ts-size-cell'
const PAGE_WIDTH = '--ts-layout-page'

const { claims, unread, summary } = readContract(readSpecification())
const VARIABLES = [...new Set(claims.map(({ variable }) => variable))]
const NAMES = [...VARIABLES, ...ALSO_ASKED]

test.use({ deviceScaleFactor: 1 })

test('pillars: the test reads every cell of every table', ({ browserName }) => {
  test.skip(browserName !== 'chromium', 'the tables are the same for every browser')
  process.stdout.write(`${summary}\n`)
  expect(unread).toEqual([])
})

for (const pillar of new Set(claims.map((claim) => claim.pillar))) {
  test(`pillars/${pillar} gives the values of its tables`, async ({ page }) => {
    await open(page, DEMO)
    const own = claims.filter((claim) => claim.pillar === pillar)
    expect(await findDifferences(page, own, NAMES)).toEqual([])
  })
}

test('pillars/layout keeps every width inside a narrow window', async ({ page }) => {
  await open(page, DEMO)
  await page.setViewportSize({ width: NARROW, height: NARROW })
  const look = await readValues(page, {}, NAMES)
  const widths = VARIABLES.filter((name) => name.startsWith('--ts-layout-') && look(name).kind === 'length')
  const tooWide = widths.filter((name) => lengthOf(look, name) > NARROW - 2 * lengthOf(look, name === PAGE_WIDTH ? '--ts-fit-pad' : '--ts-fit-near'))
  expect(tooWide.map((name) => `${name} is ${show(look(name))} in a window of ${NARROW}px`)).toEqual([])
})

test('pillars: a finger gets the numbers of the next step', async ({ browser }) => {
  await withPage(browser, FINGER, async (page) => {
    await open(page, DEMO)
    expect(await page.evaluate(() => matchMedia('(pointer: coarse)').matches)).toBe(true)
    expect(await findDifferences(page, claims.flatMap(moveToFinger), NAMES)).toEqual([])
  })
})

for (const scale of SCREEN_SCALES.filter((one) => one !== 1)) {
  test(`pillars: every length is whole on a screen of ${scale * 100}%`, async ({ browserName, baseURL }) => {
    test.skip(browserName !== 'chromium', 'only Chromium takes the real scale of a screen')
    await withScreenScale(scale, baseURL ?? '', async (page) => {
      await open(page, DEMO)
      expect(await page.evaluate(() => devicePixelRatio)).toBe(scale)
      expect(await findBadLengths(page, scale, VARIABLES)).toEqual([])
    })
  })
}

function moveToFinger(claim: Claim): Claim[] {
  const { size, corners } = claim.place
  if (claim.variable === HEIGHT_ON_TOUCH) return size && !corners ? [claim, { ...claim, variable: HEIGHT_NOW }] : []
  if (size && corners) return [claim]
  const step = SIZES[SIZES.indexOf(size ?? 'md') - 1]
  const place: Place = { ...claim.place, ...(step && { size: step }) }
  return step && (size ?? corners) ? [{ ...claim, place }] : []
}
