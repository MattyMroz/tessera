import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, examplesOf, pagesOf, standsInRow } from './demo-names'
import { gather, type Finding } from './findings'
import { judgeBar, readBars } from './fit-bars'
import { judgeCell, readCells } from './fit-cells'
import { readGaps } from './fit-corners'
import { GROUP_NUMBERS, judgeGroup, readGroups } from './fit-groups'
import { findCrookedLetters, writeStems } from './fit-letters'
import { judgeMark, readMarks } from './fit-marks'
import { judgeList, readLists, ROW_NUMBERS } from './fit-rows'
import { judgeMessage, judgeSurface, readMessages, readSurfaces } from './fit-surfaces'
import { readFromStart } from './mirror'
import { CORNERS, FINGER, open, openStill, SCREEN_SCALES, SIZES, withPage, withScreenScale, type Axes } from './open'
import { readValues } from './pillar-values'

type Address = readonly [demo: string, axes: Axes]

const COMPANY = ['button/InRow', 'toggle-group/InRow']
const SHARP = 4
const WIDEST = [
  { corners: 'full', widest: 0.5 },
  { corners: 'lg', widest: 0.8 },
] as const

test.describe.configure({ timeout: 90_000 })

testOnScreens('elements: all of them fit beside each other', (page, axes) => checkTogether(page, ELEMENT_NAMES, axes))

for (const name of ELEMENT_NAMES) {
  testOnScreens(`${name} fits beside others and inside`, async (page, axes) => {
    await checkTogether(page, [name], axes)
    await checkAlone(page, name, axes)
  })
}

for (const { corners, widest } of WIDEST) {
  test(`pillars/shape keeps the gap in ${corners} corners as wide as on the sides`, ({ browser }) =>
    withPage(browser, { deviceScaleFactor: SHARP }, async (page) => {
      const problems: string[] = []
      for (const size of SIZES) {
        await open(page, 'places/Corners', { size, corners })
        const gaps = await readGaps(page)
        expect(gaps).toHaveLength(2)
        problems.push(...gaps.filter(({ side, corner }) => Math.abs(corner - side) > widest).map(({ side, corner }) => `${size}: ${corner}px in the corner, ${side}px on the side`))
      }
      expect(problems).toEqual([])
    }))
}

function testOnScreens(title: string, check: (page: Page, axes?: Axes) => Promise<void>): void {
  test(title, ({ page }) => check(page))

  test(`${title} from the right`, ({ page }) => check(page, { dir: 'rtl' }))

  test(`${title} under a finger`, ({ browser }) => withPage(browser, FINGER, (page) => check(page)))

  for (const scale of SCREEN_SCALES.filter((one) => one !== 1)) {
    test(`${title} on a screen of ${scale * 100}%`, async ({ browserName, baseURL }) => {
      test.skip(browserName !== 'chromium', 'only Chromium takes the real scale of a screen')
      await withScreenScale(scale, baseURL ?? '', (page) => check(page))
    })
  }
}

async function checkTogether(page: Page, names: readonly string[], axes?: Axes): Promise<void> {
  const findings: Finding[] = []
  for (const [demo, place] of placesFor(names)) {
    await openStill(page, demo, { ...place, ...axes })
    findings.push(...(await measureSteps(page)))
  }
  expect(gather(findings)).toEqual([])
}

function placesFor(names: readonly string[]): Address[] {
  const inRow = names.filter((name) => examplesOf(name).includes('InRow')).map((name) => `${name}/InRow`)
  const inCard = [...inRow, ...names.filter((name) => !standsInRow(name) && examplesOf(name).includes('Preview')).map((name) => `${name}/Preview`)]
  const withCompany = (examples: readonly string[]): string => [...new Set([...COMPANY, ...examples])].join(',')
  const rows = inRow.length > 0 ? [[withCompany(inRow), { in: 'row' }] as const, [withCompany(inRow), { in: 'column' }] as const] : []
  return [...rows, ...(inCard.length > 0 ? [[withCompany(inCard), { in: 'card' }] as const] : [])]
}

async function checkAlone(page: Page, name: string, axes?: Axes): Promise<void> {
  const findings: Finding[] = []
  for (const demo of pagesOf(name)) {
    await openStill(page, demo, axes)
    findings.push(...(await measureSteps(page)))
    const names = await writeStems(page)
    for (const size of names.length > 0 ? SIZES : []) {
      await readValues(page, { size }, [])
      findings.push(...(await findCrookedLetters(page, names, size)))
    }
  }
  expect(gather(findings)).toEqual([])
}

async function measureSteps(page: Page): Promise<Finding[]> {
  const findings: Finding[] = []
  for (const size of SIZES) for (const corners of CORNERS) findings.push(...(await measure(page, { size, corners })))
  return findings
}

async function measure(page: Page, step: Pick<Axes, 'size' | 'corners'>): Promise<Finding[]> {
  const where = `at ${step.size} with ${step.corners} corners`
  const look = await readValues(page, step, [...GROUP_NUMBERS, ...ROW_NUMBERS])
  const { groups, cells, marks, bars, surfaces, messages, lists } = await readFromStart(page, async () => ({
    groups: await readGroups(page),
    cells: await readCells(page),
    marks: await readMarks(page),
    bars: await readBars(page),
    surfaces: await readSurfaces(page),
    messages: await readMessages(page),
    lists: await readLists(page),
  }))
  return [
    ...groups.flatMap((group) => judgeGroup(group, look, where)),
    ...cells.flatMap((cell) => judgeCell(cell, where)),
    ...marks.flatMap((mark) => judgeMark(mark, where)),
    ...bars.flatMap((bar) => judgeBar(bar, where)),
    ...surfaces.flatMap((surface) => judgeSurface(surface, where)),
    ...messages.flatMap((message) => judgeMessage(message, where)),
    ...lists.flatMap((list) => judgeList(list, look, where)),
  ]
}
