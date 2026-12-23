import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

const NEAR = 8
const NAME = 'What to do with the chosen chapters'
const CLEAR = 'Clear the selection'
const PHONE = { width: 390, height: 560 }
const HERE = "[data-place='sticky'] > [data-part='content']:not([inert])"

function bar(page: Page): Locator {
  return page.locator(HERE).getByRole('group', { name: NAME })
}

function box(page: Page, name: string): Locator {
  return page.getByRole('checkbox', { name, exact: true })
}

function action(page: Page, name: string): Locator {
  return bar(page).getByRole('button', { name, exact: true })
}

async function readCover(page: Page, name: string): Promise<number> {
  return box(page, name).evaluate((checkbox) => {
    const row = checkbox.closest('label')?.getBoundingClientRect()
    const cover = document.querySelector("[data-place='sticky'] > [data-part='content']")?.getBoundingClientRect()
    if (!row || !cover) throw new Error('Nothing to compare')
    return Math.max(0, Math.min(row.bottom, cover.bottom) - Math.max(row.top, cover.top))
  })
}

test('selection bar comes with the first chosen thing, says the count aloud and goes with the last one', async ({ page }) => {
  await open(page, 'selection-bar/Preview')
  const spoken = page.locator('[aria-live]').filter({ hasText: 'selected' })
  await expect(bar(page)).toContainText('2 selected')
  await box(page, 'Night train').click()
  await expect(bar(page)).toContainText('3 selected')
  await expect(spoken).toHaveText('3 selected')
  for (const name of ['Night train', 'The first snow', 'The road home']) await box(page, name).click()
  await expect(bar(page)).toHaveCount(0)
  await expect(spoken).toHaveCount(0)
  await expect(page.locator("[data-place='sticky']")).toContainText('1 selected')
  await box(page, 'A quiet morning').click()
  await expect(bar(page)).toBeVisible()
})

test('selection bar is cleared by its cross and by Escape from inside, and Escape in the list leaves it', async ({ page }) => {
  await open(page, 'selection-bar/Preview')
  await action(page, CLEAR).click()
  await expect(bar(page)).toHaveCount(0)
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0)
  await box(page, 'Night train').click()
  await page.keyboard.press('Escape')
  await expect(bar(page)).toBeVisible()
  await action(page, 'Export').focus()
  await page.keyboard.press('Escape')
  await expect(bar(page)).toHaveCount(0)
})

test('selection bar gives the focus back to where it came from', async ({ page }) => {
  await open(page, 'selection-bar/Preview')
  await box(page, 'The clockmaker').focus()
  await page.keyboard.press('Space')
  await page.keyboard.press('Tab')
  await expect(action(page, 'Export')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(box(page, 'The clockmaker')).toBeFocused()
})

test('selection bar gives the focus to the nearest thing that is left when its action removes the chosen ones', async ({ page }) => {
  await open(page, 'selection-bar/Preview')
  await box(page, 'The clockmaker').focus()
  await page.keyboard.press('Space')
  await action(page, 'Delete').focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('checkbox')).toHaveCount(3)
  await expect(bar(page)).toHaveCount(0)
  await expect(box(page, 'A quiet morning')).toBeFocused()
})

test('selection bar floats near the edge of the window and covers neither the last row nor the row with the focus', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await open(page, 'selection-bar/OverList')
  const bottom = await bar(page).evaluate((element) => element.getBoundingClientRect().bottom)
  expect(bottom).toBe(PHONE.height - NEAR)
  await box(page, 'Chapter 1').focus()
  for (let chapter = 2; chapter <= 24; chapter += 1) {
    await page.keyboard.press('Tab')
    await expect(box(page, `Chapter ${chapter}`)).toBeFocused()
    await expect.poll(() => readCover(page, `Chapter ${chapter}`)).toBe(0)
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  expect(await readCover(page, 'Chapter 24')).toBe(0)
})

test('selection bar that comes over the row with the focus lets the row out', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await open(page, 'selection-bar/OverList')
  await action(page, CLEAR).click()
  await expect(bar(page)).toHaveCount(0)
  await box(page, 'Chapter 12').focus()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Space')
  await expect(bar(page)).toBeVisible()
  await expect(box(page, 'Chapter 14')).toBeFocused()
  await expect.poll(() => readCover(page, 'Chapter 14')).toBe(0)
})
