import { THEME_CONFIG } from '@mattymroz/tessera/theme/theme'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { courseOf, pillGap, visitSite, watchPill, type PillCourse } from './helpers'

const PAGE = '/components'
const TOLERANCE = 0.5
const STRETCH_SHARE = 0.25

function row(page: Page): Locator {
  return page.getByRole('navigation', { name: 'Main', exact: true })
}

function link(page: Page, name: string): Locator {
  return row(page).getByRole('link', { name, exact: true })
}

function placesOf(page: Page): Promise<number[]> {
  return row(page)
    .getByRole('link')
    .evaluateAll((links) => links.map((element) => element.getBoundingClientRect()).flatMap(({ x, width }) => [x, width]))
}

async function follow(page: Page, from: string, to: string): Promise<{ readonly course: PillCourse; readonly way: number }> {
  const pill = row(page).locator('[data-recipe="indicator"][data-variant="active"]')
  await expect.poll(() => pillGap(pill, link(page, from))).toBeLessThan(TOLERANCE)
  const stop = await watchPill(pill)
  await link(page, to).click()
  await expect(link(page, to)).toHaveAttribute('aria-current', 'page')
  await expect.poll(() => pillGap(pill, link(page, to))).toBeLessThan(TOLERANCE)
  const frames = await stop()
  return { course: courseOf(frames), way: (frames.at(-1)?.x ?? 0) - (frames[0]?.x ?? 0) }
}

test.beforeEach(async ({ page }) => {
  await visitSite(page, PAGE)
})

for (const [to, side] of [
  ['Review', 1],
  ['Docs', -1],
] as const) {
  test(`stretches the pill of a nav in a row across to ${to}, the edge ahead first, and moves no neighbour when the current page changes`, async ({ page }) => {
    const before = await placesOf(page)
    const { course, way } = await follow(page, 'Components', to)
    expect(Math.sign(way)).toBe(side)
    expect(course.aheadLands).toBeLessThan(course.behindLands)
    expect(course.passed).toBeLessThan(TOLERANCE)
    expect(course.turnedBack).toBeLessThan(TOLERANCE)
    expect(course.stretched).toBeGreaterThan(Math.abs(way) * STRETCH_SHARE)
    expect(await placesOf(page)).toEqual(before)
  })
}

test('stretches the pill of a nav in a row the other way on a right to left page', async ({ page }) => {
  await page.evaluate((change) => {
    document.documentElement.setAttribute('dir', 'rtl')
    window.dispatchEvent(new Event(change))
  }, THEME_CONFIG.changeEvent)
  const { course, way } = await follow(page, 'Components', 'Review')
  expect(way).toBeLessThan(0)
  expect(course.aheadLands).toBeLessThan(course.behindLands)
  expect(course.passed).toBeLessThan(TOLERANCE)
  expect(course.stretched).toBeGreaterThan(Math.abs(way) * STRETCH_SHARE)
})
