import { expect, test, type Locator, type Page } from '@playwright/test'
import { open, SIZES, type Axes } from '../../../test/browser/open'

const ALL = 10_000
const VOLUME = 25
const MOST_IN_THE_PAGE = 60
const FAST_TURN = 280

type Heights = { readonly title: number; readonly lines: number; readonly line: number }

async function openLong(page: Page, axes?: Axes): Promise<void> {
  await open(page, 'blocks/view/Long', axes)
}

async function scrollTo(page: Page, share: number): Promise<void> {
  await page.evaluate(async (part) => {
    const view = document.querySelector("[data-block='view'] > [data-part='content']")
    view?.scrollTo(0, view.scrollHeight * part)
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  }, share)
}

function rowAt(page: Page, place: number): Locator {
  return page.locator(`[aria-posinset="${place + 1}"]`)
}

async function readHeights(page: Page): Promise<Heights> {
  await scrollTo(page, 0.5)
  const [title, lines, line] = await Promise.all([0, 1, 2].map((kind) => rowAt(page, ALL / 2 + kind).evaluate((row) => row.getBoundingClientRect().height)))
  return { title: title ?? 0, lines: lines ?? 0, line: line ?? 0 }
}

async function findFarthest(page: Page, heights: Heights): Promise<number> {
  return page.evaluate(
    ([{ title, lines, line }, volume]) => {
      const ruler = document.querySelector("[data-part='ruler']")
      if (!ruler) throw new Error('No long list')
      const [seam, near] = ['seam', 'near'].map((name) => Number.parseFloat(getComputedStyle(ruler).getPropertyValue(`--ts-fit-${name}`)))
      const start = ruler.getBoundingClientRect().top
      const away = [...document.querySelectorAll('[aria-posinset]')].map((row) => {
        const place = Number(row.getAttribute('aria-posinset')) - 1
        const [titles, described] = [Math.ceil(place / volume), Math.ceil((place - 1) / volume)]
        const before = titles * title + described * lines + (place - titles - described) * line + place * (seam ?? 0) - (titles > 0 ? (near ?? 0) : 0)
        return Math.abs(row.getBoundingClientRect().top - start - before)
      })
      return Math.max(...away)
    },
    [heights, VOLUME] as const,
  )
}

for (const size of SIZES) {
  test(`ten thousand rows in ${size} stand where all of them would, and only a few are in the page`, async ({ page }) => {
    await openLong(page, { size })
    const heights = await readHeights(page)
    for (const share of [0, 0.31, 1]) {
      await scrollTo(page, share)
      expect(await page.locator('[aria-posinset]').count()).toBeLessThan(MOST_IN_THE_PAGE)
      expect(await findFarthest(page, heights)).toBeLessThan(1)
    }
    await expect(rowAt(page, ALL - 1)).toBeInViewport({ ratio: 1 })
  })
}

test('no frame of a fast wheel is empty, also before the page answers it', async ({ page }) => {
  await openLong(page)
  await page.evaluate(() => {
    const view = document.querySelector("[data-block='view'] > [data-part='content']")
    if (!view) throw new Error('No long list')
    const look = (): void => {
      const box = view.getBoundingClientRect()
      const rows = [...view.querySelectorAll('[aria-posinset]')].map((row) => row.getBoundingClientRect())
      const isFull = [box.top + 1, box.bottom - 1].every((line) => rows.some(({ top, bottom }) => top - 12 <= line && bottom + 12 >= line))
      if (!isFull) document.body.dataset.empty = `${Number(document.body.dataset.empty ?? 0) + 1}`
    }
    document.addEventListener('scroll', look, { capture: true })
    const every = (): void => {
      look()
      requestAnimationFrame(every)
    }
    every()
  })
  await rowAt(page, 3).hover()
  for (let turn = 0; turn < 40; turn += 1) {
    await page.mouse.wheel(0, turn < 25 ? FAST_TURN : -FAST_TURN)
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)))
  }
  await expect(rowAt(page, 3)).toHaveCount(0)
  expect(await page.evaluate(() => document.body.dataset.empty ?? 'none')).toBe('none')
})

test('a row with the focus stays when it leaves the view, and goes when the focus does', async ({ page }) => {
  await openLong(page)
  const heights = await readHeights(page)
  await scrollTo(page, 0)
  await rowAt(page, 5).focus()
  await scrollTo(page, 0.7)
  await expect(rowAt(page, 5)).toBeFocused()
  await expect(rowAt(page, 6)).toHaveCount(0)
  expect(await findFarthest(page, heights)).toBeLessThan(1)
  await rowAt(page, 5).blur()
  await expect(rowAt(page, 5)).toHaveCount(0)
})

test('a reader hears how many rows there are and which one this is', async ({ page }) => {
  await openLong(page)
  await scrollTo(page, 1)
  await expect(rowAt(page, ALL - 1)).toHaveAttribute('aria-setsize', `${ALL}`)
})
