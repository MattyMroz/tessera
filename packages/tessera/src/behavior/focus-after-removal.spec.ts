import { expect, test, type Locator, type Page } from '@playwright/test'
import { openScene } from '../../test/browser/behavior/open-scene'

function named(page: Page, name: string): Locator {
  return page.getByRole('button', { name, exact: true })
}

test('after a removed row the focus goes to the same control of the next row and then of the one before', async ({ page }) => {
  await openScene(page, 'removal')
  await named(page, 'Remove one').focus()
  await page.keyboard.press('Enter')
  await expect(named(page, 'Remove two')).toBeFocused()
  await named(page, 'four').focus()
  await page.keyboard.press('Delete')
  await expect(named(page, 'five')).toBeFocused()
  await page.keyboard.press('Delete')
  await expect(named(page, 'two')).toBeFocused()
})

test('a focus that was in the list before it was followed is passed on too', async ({ page }) => {
  await openScene(page, 'removal', { late: '' })
  await named(page, 'one').focus()
  await named(page, 'Follow').evaluate((button) => button instanceof HTMLElement && button.click())
  await page.keyboard.press('Delete')
  await expect(named(page, 'two')).toBeFocused()
})

test('a disabled row is passed over', async ({ page }) => {
  await openScene(page, 'removal')
  await named(page, 'two').focus()
  await page.keyboard.press('Delete')
  await expect(named(page, 'four')).toBeFocused()
})

test('after the last row the focus goes where the list says', async ({ page }) => {
  await openScene(page, 'removal')
  for (const name of ['five', 'four', 'two', 'one']) {
    await named(page, name).focus()
    await page.keyboard.press('Delete')
  }
  await expect(page.getByLabel('New')).toBeFocused()
})

test('a focus that is somewhere else or already left the row stays where it is', async ({ page }) => {
  await openScene(page, 'removal')
  await named(page, 'one').focus()
  await page.getByLabel('New').focus()
  await named(page, 'Clear').evaluate((button) => button instanceof HTMLElement && button.click())
  await expect(page.getByLabel('New')).toBeFocused()
  await openScene(page, 'removal')
  await named(page, 'one').focus()
  await named(page, 'one').evaluate((button) => button instanceof HTMLElement && button.blur())
  await named(page, 'Remove one').evaluate((button) => button instanceof HTMLElement && button.click())
  await expect(page.locator('body')).toBeFocused()
})

test('a focus that the app itself moves while it removes the row stays where the app put it', async ({ page }) => {
  await openScene(page, 'removal')
  await named(page, 'two').focus()
  await page.keyboard.press('Insert')
  await expect(named(page, 'two')).toHaveCount(0)
  await expect(page.getByLabel('New')).toBeFocused()
})

test('a window around the list that catches the lost focus gives it to the next row', async ({ page }) => {
  await openScene(page, 'removal')
  await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]')
    new MutationObserver(() => document.activeElement === document.body && dialog instanceof HTMLElement && dialog.focus()).observe(document.body, { childList: true, subtree: true })
  })
  await named(page, 'one').focus()
  await page.keyboard.press('Delete')
  await expect(named(page, 'two')).toBeFocused()
})

test('a row that only changes its place keeps the focus', async ({ page }) => {
  await openScene(page, 'removal')
  await named(page, 'four').focus()
  await named(page, 'Turn round').evaluate((button) => button instanceof HTMLElement && button.click())
  await expect(named(page, 'four')).toBeFocused()
})
