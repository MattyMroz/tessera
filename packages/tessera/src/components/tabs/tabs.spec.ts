import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function tabIn(page: Page, set: string, name: string | RegExp): Locator {
  return page.getByRole('tablist', { name: set, exact: true }).getByRole('tab', { name, exact: true })
}

function crossOf(page: Page, name: string): Locator {
  return page.locator(`[aria-label="Close ${name}"]`)
}

async function isInside(outer: Locator, inner: Locator): Promise<boolean> {
  const [around, thing] = [await outer.boundingBox(), await inner.boundingBox()]
  return around !== null && thing !== null && thing.x >= around.x && thing.x + thing.width <= around.x + around.width
}

test('tabs open with a click and show the sheet of the open tab', async ({ page }) => {
  await open(page, 'tabs/Plain')
  await expect(tabIn(page, 'Project on a card', 'Files 13')).toHaveAttribute('aria-selected', 'true')
  const history = tabIn(page, 'Project on a card', 'History')
  await history.hover()
  await page.mouse.down()
  await expect(history).toHaveAttribute('aria-selected', 'false')
  await page.mouse.up()
  await expect(history).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel', { name: 'History' })).toContainText('Saved today')
  await expect(page.getByRole('tabpanel', { name: 'Overview' })).toBeVisible()
})

test('tabs are one stop of Tab, and every arrow opens at once and goes round', async ({ page }) => {
  await open(page, 'tabs/Settings')
  await page.locator('body').press('Tab')
  await expect(tabIn(page, 'Settings', 'Account')).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tabpanel', { name: 'Saving' })).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tabpanel', { name: 'Account' })).toBeVisible()
  await page.keyboard.press('End')
  await expect(tabIn(page, 'Settings', 'Saving')).toBeFocused()
  await page.keyboard.press('Home')
  await expect(tabIn(page, 'Settings', 'Account')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('tabpanel', { name: 'Account' })).toBeFocused()
})

test('tabs give the choice and the focus of a closed tab to the next one, and at the end to the one before', async ({ page }) => {
  await open(page, 'tabs/Preview')
  await page.locator('body').press('Tab')
  await expect(tabIn(page, 'Open notes', 'Glossary Not saved')).toBeFocused()
  await page.keyboard.press('Delete')
  await expect(tabIn(page, 'Open notes', 'Names')).toBeFocused()
  await expect(page.getByRole('tabpanel', { name: 'Names' })).toBeVisible()
  await page.keyboard.press('Delete')
  await expect(tabIn(page, 'Open notes', 'Script')).toBeFocused()
  await expect(page.getByRole('tabpanel', { name: 'Script' })).toBeVisible()
})

test('tabs close one that is not open without a change of the open one', async ({ page }) => {
  await open(page, 'tabs/Preview')
  await tabIn(page, 'Open notes', 'Script').hover()
  await crossOf(page, 'Script').click()
  await expect(tabIn(page, 'Open notes', 'Script')).toHaveCount(0)
  await tabIn(page, 'Open notes', 'Names').click({ button: 'middle' })
  await expect(page.getByRole('tab')).toHaveCount(1)
  await expect(page.getByRole('tabpanel', { name: 'Glossary' })).toBeVisible()
})

test('tabs hand the focus of a closed sheet to the tab that opens in its place', async ({ page }) => {
  await open(page, 'tabs/Preview')
  await page.getByRole('tabpanel', { name: 'Glossary' }).focus()
  await tabIn(page, 'Open notes', /^Glossary/).hover()
  await crossOf(page, 'Glossary').click()
  await expect(tabIn(page, 'Open notes', 'Names')).toBeFocused()
})

test('tabs show a dot in the place of the cross until the pointer or a key comes', async ({ page }) => {
  await open(page, 'tabs/Preview')
  const cross = crossOf(page, 'Glossary')
  await expect(cross).toHaveCSS('opacity', '0')
  await tabIn(page, 'Open notes', /^Glossary/).hover()
  await expect(cross).toHaveCSS('opacity', '1')
  await page.mouse.move(0, 0)
  await expect(cross).toHaveCSS('opacity', '0')
  await page.locator('body').press('Tab')
  await expect(cross).toHaveCSS('opacity', '1')
})

test('tabs keep one that is off closed and without a cross', async ({ page }) => {
  await open(page, 'tabs/Many')
  await tabIn(page, 'Open chapters', 'Chapter 3').click({ force: true })
  await expect(tabIn(page, 'Open chapters', /^Chapter 6/)).toHaveAttribute('aria-selected', 'true')
  await expect(crossOf(page, 'Chapter 3')).toHaveCount(0)
})

test('tabs bring the open one into view in a narrow place, also when the place gets narrower', async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 600 })
  await open(page, 'tabs/Many')
  const strip = page.getByRole('tablist')
  await expect.poll(() => isInside(strip, tabIn(page, 'Open chapters', /^Chapter 6/))).toBe(true)
  await tabIn(page, 'Open chapters', /^Chapter 6/).press('End')
  await expect.poll(() => isInside(strip, tabIn(page, 'Open chapters', 'Chapter 8'))).toBe(true)
  await page.keyboard.press('ArrowRight')
  await expect.poll(() => isInside(strip, tabIn(page, 'Open chapters', 'Chapter 1'))).toBe(true)
  await page.keyboard.press('ArrowRight')
  await page.setViewportSize({ width: 280, height: 600 })
  await expect.poll(() => isInside(strip, tabIn(page, 'Open chapters', 'Chapter 2'))).toBe(true)
})

test('tabs that do not fit turn with the wheel', async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 600 })
  await open(page, 'tabs/Many')
  await tabIn(page, 'Open chapters', /^Chapter 6/).press('Home')
  const strip = page.getByRole('tablist')
  await strip.hover()
  await expect.poll(() => isInside(strip, tabIn(page, 'Open chapters', 'Chapter 5'))).toBe(false)
  await page.mouse.wheel(0, 400)
  await expect.poll(() => isInside(strip, tabIn(page, 'Open chapters', 'Chapter 5'))).toBe(true)
})
