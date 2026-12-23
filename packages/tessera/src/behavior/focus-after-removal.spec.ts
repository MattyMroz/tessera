import { expect, test, type Locator, type Page } from '@playwright/test'
import { openScene } from '../../test/browser/behavior/open-scene'
import { open } from '../../test/browser/open'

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

test('after the last row the focus goes to the thing after the list', async ({ page }) => {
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

test('a card removed from its own menu hands the focus to the menu of the next card', async ({ page }) => {
  await open(page, 'popups/Cards')
  await named(page, 'More about Spring').click()
  await page.getByRole('menuitem', { name: 'Delete', exact: true }).click()
  await expect(named(page, 'More about Summer')).toBeFocused()
  await page.keyboard.press('Enter')
  await page.getByRole('menuitem', { name: 'Delete', exact: true }).press('Enter')
  await expect(named(page, 'More about Autumn')).toBeFocused()
  await page.keyboard.press('Enter')
  await page.getByRole('menuitem', { name: 'Delete', exact: true }).press('Enter')
  await expect(named(page, 'More about Winter')).toBeFocused()
})

test('a card removed after a question hands the focus on, and not back to a menu that was opened before', async ({ page }) => {
  await open(page, 'popups/Cards')
  await named(page, 'More about Autumn').click()
  await expect(page.getByRole('menu')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(named(page, 'More about Autumn')).toBeFocused()
  await named(page, 'More about Winter').click()
  await page.getByRole('menuitem', { name: 'Ask and delete' }).click()
  await named(page, 'Delete for good').click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(named(page, 'More about Spring')).toBeFocused()
})

test('a thing that was clicked and scrolled away takes nobody back when it goes', async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 160 })
  await open(page, 'popups/Cards')
  const winter = named(page, 'More about Winter')
  await winter.click()
  await winter.click()
  await expect(page.getByRole('menu')).toHaveCount(0)
  await expect(winter).toBeFocused()
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
  const place = await page.evaluate(() => scrollY)
  expect(place).toBeGreaterThan(100)
  await page.evaluate(() => dispatchEvent(new Event('leave')))
  await expect(named(page, 'More about Spring')).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight - scrollY)).toBeLessThan(2)
})

test('a row that only changes its place keeps the focus', async ({ page }) => {
  await openScene(page, 'removal')
  await named(page, 'four').focus()
  await named(page, 'Turn round').evaluate((button) => button instanceof HTMLElement && button.click())
  await expect(named(page, 'four')).toBeFocused()
  await page.keyboard.press('Delete')
  await expect(named(page, 'two')).toBeFocused()
})
