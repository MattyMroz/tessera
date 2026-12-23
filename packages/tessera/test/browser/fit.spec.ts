import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, examplesOf } from './demo-names'
import { gather, type Finding } from './findings'
import { judgeCell, readCells } from './fit-cells'
import { readGaps } from './fit-corners'
import { GROUP_NUMBERS, judgeGroup, readGroups } from './fit-groups'
import { findCrookedLetters, writeStems } from './fit-letters'
import { CORNERS, FINGER, open, SCREEN_SCALES, SIZES, withPage, withScreenScale, type Axes } from './open'
import { readValues } from './pillar-values'

type Address = readonly [demo: string, axes: Axes]

const EVERYTHING = '*/InRow'
const SHARP = 4
const WIDEST = [
  { corners: 'full', widest: 0.5 },
  { corners: 'lg', widest: 0.8 },
] as const

for (const name of ELEMENT_NAMES) {
  const title = `${name} fits with everything in a row, in a column and inside`

  test(title, ({ page }) => checkFit(page, name))

  test(`${title} under a finger`, ({ browser }) => withPage(browser, FINGER, (page) => checkFit(page, name)))

  for (const scale of SCREEN_SCALES.filter((one) => one !== 1)) {
    test(`${title} on a screen of ${scale * 100}%`, async ({ browserName, baseURL }) => {
      test.skip(browserName !== 'chromium', 'only Chromium takes the real scale of a screen')
      await withScreenScale(scale, baseURL ?? '', (page) => checkFit(page, name))
    })
  }
}

for (const { corners, widest } of WIDEST) {
  test(`pillars/shape keeps the gap in ${corners} corners as wide as on the sides`, ({ browser }) =>
    withPage(browser, { deviceScaleFactor: SHARP }, async (page) => {
      const problems: string[] = []
      for (const size of SIZES) {
        await open(page, 'pillars/fit/Corners', { size, corners })
        const gaps = await readGaps(page)
        expect(gaps).toHaveLength(2)
        problems.push(...gaps.filter(({ side, corner }) => Math.abs(corner - side) > widest).map(({ side, corner }) => `${size}: ${corner}px in the corner, ${side}px on the side`))
      }
      expect(problems).toEqual([])
    }))
}

async function checkFit(page: Page, name: string): Promise<void> {
  const findings: Finding[] = []
  for (const [demo, axes] of addressesOf(name)) {
    await open(page, demo, axes)
    await page.evaluate(() => document.getAnimations().forEach((animation) => animation.cancel()))
    for (const size of SIZES) for (const corners of CORNERS) findings.push(...(await measure(page, { size, corners })))
  }
  await open(page, name)
  const names = await writeStems(page)
  for (const size of SIZES) {
    await readValues(page, { size }, [])
    findings.push(...(await findCrookedLetters(page, names, size)))
  }
  expect(gather(findings)).toEqual([])
}

function addressesOf(name: string): Address[] {
  if (!examplesOf(name).includes('InRow')) return [[name, {}]]
  return [[EVERYTHING, { in: 'row' }], [EVERYTHING, { in: 'column' }], [name, {}]]
}

async function measure(page: Page, step: Pick<Axes, 'size' | 'corners'>): Promise<Finding[]> {
  const where = `at ${step.size} with ${step.corners} corners`
  const look = await readValues(page, step, GROUP_NUMBERS)
  const [groups, cells] = [await readGroups(page), await readCells(page)]
  return [...groups.flatMap((group) => judgeGroup(group, look, where)), ...cells.flatMap((cell) => judgeCell(cell, where))]
}
