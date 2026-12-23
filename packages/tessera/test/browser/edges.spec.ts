import { expect, test, type Page } from '@playwright/test'
import { ELEMENT_NAMES, pagesOf } from './demo-names'
import { judgeLines, readLines } from './edge-lines'
import { findCutWords, findShortenedLabels, findThingsOutside } from './edge-things'
import { gather } from './findings'
import { openStill, settle, showWholePage, withPage, type Axes } from './open'

const MARGINS = 48
const HEIGHT = 900
const NARROWEST_WINDOW = 320 + MARGINS
const PLACES = [320, 120] as const
const WITH_LONG_WORDS = '/Extremes'
const TWICE_AS_LARGE = { deviceScaleFactor: 2, viewport: { width: 640, height: HEIGHT / 2 } }
const SPACING = '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important } p { margin-block-end: 2em !important }'

for (const name of ELEMENT_NAMES) {
  for (const width of PLACES) {
    test(`${name} keeps everything inside in a place of ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width: NARROWEST_WINDOW, height: HEIGHT })
      await checkPages(page, name, { style: `main { box-sizing: border-box; inline-size: ${width + MARGINS}px }` })
    })
  }

  test(`${name} keeps everything inside from the right`, async ({ page }) => {
    await page.setViewportSize({ width: NARROWEST_WINDOW, height: HEIGHT })
    await checkPages(page, name, { axes: { dir: 'rtl' } })
  })

  test(`${name} keeps everything inside when the page is twice as large`, ({ browser }) => withPage(browser, TWICE_AS_LARGE, (page) => checkPages(page, name)))

  test(`${name} keeps everything inside with the spacing of WCAG 1.4.12`, async ({ page }) => {
    await page.setViewportSize({ width: NARROWEST_WINDOW, height: HEIGHT })
    await checkPages(page, name, { style: SPACING })
  })

  test(`${name} cuts no word in a wide window`, async ({ page }) => {
    const cut: string[] = []
    for (const demo of pagesOf(name).filter((examples) => !examples.endsWith(WITH_LONG_WORDS))) {
      await openStill(page, demo)
      cut.push(...(await findShortenedLabels(page)))
    }
    expect(cut).toEqual([])
  })
}

async function checkPages(page: Page, name: string, { style, axes }: { readonly style?: string; readonly axes?: Axes } = {}): Promise<void> {
  const problems: string[] = []
  for (const demo of pagesOf(name)) {
    await openStill(page, demo, axes)
    if (style !== undefined) await page.addStyleTag({ content: style })
    await settle(page)
    await showWholePage(page)
    problems.push(...(await findThingsOutside(page)), ...(await findCutWords(page)), ...gather(judgeLines(await readLines(page))))
  }
  expect(problems).toEqual([])
}
