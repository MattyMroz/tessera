import { expect, test, type Locator, type Page } from '@playwright/test'
import { FINGER, open, withPage } from '../../../test/browser/open'

const [INSET, NEAR] = [4, 8]

function field(page: Page, name: string): Locator {
  return page.getByRole('combobox', { name })
}

async function middleOf(words: Locator): Promise<{ readonly left: number; readonly middle: number }> {
  return words.evaluate((element) => {
    const { left, top, bottom } = element.getBoundingClientRect()
    return { left, middle: (top + bottom) / 2 }
  })
}

async function sidesOf(page: Page, opener: Locator): Promise<{ readonly start: number; readonly end: number; readonly under: number }> {
  const [box, list] = await Promise.all([opener.boundingBox(), page.locator("[data-block='layer']").boundingBox()])
  if (!box || !list) throw new Error('Nothing to measure')
  return { start: box.x - list.x, end: list.x + list.width - box.x - box.width, under: list.y - box.y - box.height }
}

test('lays the chosen words on the words of the field and covers the field', async ({ page }) => {
  await open(page, 'select/Preview')
  await page.locator('#root').evaluate((root) => root.style.setProperty('padding-top', '160px'))
  const language = field(page, 'Language')
  const before = await middleOf(language.locator("[data-part='shown']"))
  await language.click()
  const chosen = page.getByRole('option', { name: 'Polish' })
  const after = await middleOf(chosen.locator("[data-slot='label']"))
  expect(after.middle).toBeCloseTo(before.middle, 0)
  expect(after.left).toBeCloseTo(before.left, 0)
  const { start, end } = await sidesOf(page, language)
  expect(start).toBeGreaterThan(INSET)
  expect(end).toBeCloseTo(INSET, 0)
})

test('reaches the same way out of both sides of a field whose value has an icon', async ({ page }) => {
  await open(page, 'select/Preview')
  await page.locator('#root').evaluate((root) => root.style.setProperty('padding-top', '160px'))
  const pages = field(page, 'Pages')
  await pages.click()
  const { start, end } = await sidesOf(page, pages)
  expect([start, end].map(Math.round)).toEqual([INSET, INSET])
})

test('opens under the field and as wide as the field when nothing is chosen', async ({ page }) => {
  await open(page, 'select/Preview')
  const font = field(page, 'Font')
  await font.click()
  const { start, end, under } = await sidesOf(page, font)
  expect([start, end, under].map(Math.round)).toEqual([0, 0, NEAR])
})

test('opens under the field and as wide as the field under a finger', async ({ browser }) => {
  await withPage(browser, FINGER, async (page) => {
    await open(page, 'select/Preview')
    const language = field(page, 'Language')
    await language.tap()
    const { start, end } = await sidesOf(page, language)
    expect([start, end].map(Math.round)).toEqual([0, 0])
  })
})

test('chooses with the mouse and with the keys and sends the value like a native field', async ({ page }) => {
  await open(page, 'select/InRow')
  const language = field(page, 'Language')
  await language.click()
  await page.getByRole('option', { name: 'Korean' }).click()
  await expect(language).toHaveText('Korean')
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('option', { name: 'Korean' })).toHaveAttribute('data-highlighted')
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Enter')
  await expect(language).toHaveText('Japanese')
  await expect(language).toBeFocused()
})

test('Escape changes nothing and letters choose while the list is closed', async ({ page }) => {
  await open(page, 'select/InRow')
  const language = field(page, 'Language')
  await language.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Escape')
  await expect(language).toHaveText('Polish')
  await page.keyboard.press('s')
  await expect(language).toHaveText('Spanish')
})

test('a long list shows the chosen item and stays in the window', async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 420 })
  await open(page, 'select/Long')
  await field(page, 'City').click()
  await expect(page.getByRole('option', { name: 'City 60' })).toBeInViewport()
  const list = await page.locator("[data-block='layer']").boundingBox()
  expect(list && list.y >= 7.5 && list.y + list.height <= 412.5).toBe(true)
})

test('only the tick shows what is chosen, and the highlight is not stronger on it', async ({ page }) => {
  await open(page, 'select/InRow')
  await field(page, 'Language').click()
  await page.getByRole('option', { name: 'English' }).hover()
  await expect(page.getByRole('option', { name: 'Polish' }).locator("[data-block='cell']")).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(page.getByRole('option', { name: 'Polish' }).locator('svg')).toBeVisible()
  await expect(page.getByRole('option', { name: 'English' }).locator('svg')).toHaveCount(0)
})
