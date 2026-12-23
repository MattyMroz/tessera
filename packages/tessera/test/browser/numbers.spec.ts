import { expect, test, type Page } from '@playwright/test'
import { readSpecification } from '../specification'
import { readContract } from './number-claims'
import { NARROW, WIDE } from './number-letters'
import { ALSO_ASKED, lengthOf, type Claim, type Place } from './number-words'
import { CORNERS, FINGER, open, SCREEN_SCALES, SIZES, withPage, withScreenScale } from './open'
import { isSame, readValues, show, type Look } from './pillar-values'

const DEMO = 'blocks/text/Voices'
const HEIGHT = 900
const HEIGHT_ON_TOUCH = '--ts-size-touch'
const HEIGHT_NOW = '--ts-size-cell'
const PAGE_WIDTH = '--ts-layout-page'
const FREE_OF_PIXELS = /^--ts-(?:size-stroke|type-\w+-size|layout-text)$/
const SPACING = /-spacing$/
const CLOSE = 0.02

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
    expect(await findDifferences(page, claims.filter((claim) => claim.pillar === pillar))).toEqual([])
  })
}

test('pillars/layout keeps every width inside a narrow window', async ({ page }) => {
  await open(page, DEMO)
  await page.setViewportSize({ width: NARROW, height: HEIGHT })
  const look = await readValues(page, {}, NAMES)
  const widths = VARIABLES.filter((name) => name.startsWith('--ts-layout-') && look(name).kind === 'length')
  const tooWide = widths.filter((name) => lengthOf(look, name) > NARROW - 2 * lengthOf(look, name === PAGE_WIDTH ? '--ts-fit-pad' : '--ts-fit-near'))
  expect(tooWide.map((name) => `${name} is ${show(look(name))} in a window of ${NARROW}px`)).toEqual([])
})

test('pillars: a finger gets the numbers of the next step', async ({ browser }) => {
  await withPage(browser, FINGER, async (page) => {
    await open(page, DEMO)
    expect(await page.evaluate(() => matchMedia('(pointer: coarse)').matches)).toBe(true)
    expect(await findDifferences(page, claims.flatMap(moveToFinger))).toEqual([])
  })
})

for (const scale of SCREEN_SCALES.filter((one) => one !== 1)) {
  test(`pillars: every length is whole on a screen of ${scale * 100}%`, async ({ browserName, baseURL }) => {
    test.skip(browserName !== 'chromium', 'only Chromium takes the real scale of a screen')
    await withScreenScale(scale, baseURL ?? '', async (page) => {
      await open(page, DEMO)
      expect(await page.evaluate(() => devicePixelRatio)).toBe(scale)
      expect(await findBadLengths(page, scale)).toEqual([])
    })
  })
}

async function findDifferences(page: Page, wanted: readonly Claim[]): Promise<string[]> {
  const differences: string[] = []
  const places = [...new Set(wanted.map(({ place }) => JSON.stringify(place)))]
  for (const place of places) {
    const here = wanted.filter((claim) => JSON.stringify(claim.place) === place)
    const { width = WIDE, ...choices } = here[0]?.place ?? {}
    await page.setViewportSize({ width, height: HEIGHT })
    const look = await readValues(page, choices, NAMES)
    differences.push(...here.flatMap((claim) => compare(claim, look)))
  }
  return [...new Set(differences)]
}

function compare({ at, column, says, variable, place, expect: answer, slack }: Claim, look: Look): string[] {
  const wanted = answer(look)
  const given = look(variable)
  if (isSame(wanted, given, slack)) return []
  if (given.kind === 'nothing') return [`${at}: no pillar has ${variable}`]
  return [`${at}, ${column}: the table says ${says}, which is ${show(wanted)}, and the browser gives ${show(given)} in ${variable} at ${Object.values(place).join(' ') || 'the start'}`]
}

function moveToFinger(claim: Claim): Claim[] {
  const { size, corners } = claim.place
  if (claim.variable === HEIGHT_ON_TOUCH) return size && !corners ? [claim, { ...claim, variable: HEIGHT_NOW }] : []
  if (size && corners) return [claim]
  const step = SIZES[SIZES.indexOf(size ?? 'md') - 1]
  const place: Place = { ...claim.place, ...(step && { size: step }) }
  return step && (size ?? corners) ? [{ ...claim, place }] : []
}

async function findBadLengths(page: Page, scale: number): Promise<string[]> {
  const problems = new Map<string, string[]>()
  for (const corners of CORNERS) {
    let smaller: Look | undefined
    for (const size of SIZES) {
      const look = await readValues(page, { size, corners }, NAMES)
      for (const problem of VARIABLES.flatMap((name) => judgeLength(name, look, smaller, scale))) {
        const where = `${problem} at ${size}`
        problems.set(where, [...(problems.get(where) ?? []), corners])
      }
      smaller = look
    }
  }
  return [...problems].map(([problem, corners]) => `${problem} with corners ${corners.join(', ')}`)
}

function judgeLength(name: string, look: Look, smaller: Look | undefined, scale: number): string[] {
  const value = look(name)
  const before = smaller?.(name)
  if (value.kind !== 'length' || SPACING.test(name)) return []
  const pixels = value.amount * scale
  const isBroken = !FREE_OF_PIXELS.test(name) && Math.abs(pixels - Math.round(pixels)) > CLOSE
  const isShrunk = before?.kind === 'length' && value.amount < before.amount - CLOSE
  return [...(isBroken ? [`${name} takes ${pixels.toFixed(2)} pixels of the screen`] : []), ...(isShrunk ? [`${name} is ${show(value)}, less than ${show(before)} in the step before,`] : [])]
}
