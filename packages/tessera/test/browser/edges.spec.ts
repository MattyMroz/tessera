import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { judgeLines, readLines } from './edge-lines'
import { findCutWords, findThingsOutside } from './edge-things'
import { gather } from './findings'
import { openStill, showWholePage, withPage } from './open'

const MARGINS = 48
const HEIGHT = 900
const PLACES = [
  { title: 'in a place of 320 px', width: 320 + MARGINS },
  { title: 'in a place of 120 px', width: 120 + MARGINS },
] as const
const TWICE_AS_LARGE = { deviceScaleFactor: 2, viewport: { width: 640, height: HEIGHT / 2 } }
const SPACING = '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important } p { margin-block-end: 2em !important }'

for (const name of ELEMENT_NAMES) {
  for (const { title, width } of PLACES) {
    test(`${name} keeps everything inside ${title}`, async ({ page }) => {
      await page.setViewportSize({ width, height: HEIGHT })
      await checkPages(page, name)
    })
  }

  test(`${name} keeps everything inside when the page is twice as large`, ({ browser }) => withPage(browser, TWICE_AS_LARGE, (page) => checkPages(page, name)))

  test(`${name} keeps everything inside with the spacing of WCAG 1.4.12`, async ({ page }) => {
    await page.setViewportSize({ width: 320 + MARGINS, height: HEIGHT })
    await checkPages(page, name, SPACING)
  })
}

async function checkPages(page: Page, name: string, style?: string): Promise<void> {
  const problems: string[] = []
  for (const demo of pagesOf(name)) {
    await openStill(page, demo)
    if (style !== undefined) await page.addStyleTag({ content: style })
    await showWholePage(page)
    problems.push(...(await findThingsOutside(page)), ...(await findCutWords(page)), ...gather(judgeLines(await readLines(page))))
  }
  expect(problems).toEqual([])
}
