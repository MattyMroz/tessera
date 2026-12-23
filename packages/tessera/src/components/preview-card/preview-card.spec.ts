import { expect, test, type Locator, type Page } from '@playwright/test'
import { FINGER, open, withPage } from '../../../test/browser/open'

function cardOf(page: Page): Locator {
  return page.locator("[data-block='surface'][data-level='popup']")
}

function link(page: Page, name: string): Locator {
  return page.getByRole('link', { name })
}

test('preview card opens after the pointer has rested on its link and lets it come over', async ({ page }) => {
  await open(page, 'preview-card/Preview')
  await link(page, 'Ada Lovelace').hover()
  await page.waitForTimeout(300)
  await expect(cardOf(page)).toHaveCount(0)
  await expect(cardOf(page)).toContainText('Translator, Japanese to Polish')
  await cardOf(page).hover()
  await page.waitForTimeout(300)
  await expect(cardOf(page)).toBeVisible()
  await page.mouse.move(5, 5)
  await expect(cardOf(page)).toHaveCount(0)
})

test('preview card stands under the start of its link, near it', async ({ page }) => {
  await open(page, 'preview-card/Preview')
  await link(page, 'Ada Lovelace').hover()
  await expect(cardOf(page)).toBeVisible()
  const [anchor, card] = await Promise.all([link(page, 'Ada Lovelace').boundingBox(), cardOf(page).boundingBox()])
  if (!anchor || !card) throw new Error('Nothing to measure')
  expect(card.x).toBeCloseTo(anchor.x, 0)
  expect(card.y - anchor.y - anchor.height).toBeCloseTo(8, 0)
})

test('preview card opens for the keyboard and Escape closes it', async ({ page }) => {
  await open(page, 'preview-card/Preview')
  await page.keyboard.press('Tab')
  await link(page, 'Ada Lovelace').focus()
  await expect(cardOf(page)).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(cardOf(page)).toHaveCount(0)
  await expect(link(page, 'Ada Lovelace')).toBeFocused()
})

test('a finger goes straight to the address', ({ browser }) =>
  withPage(browser, FINGER, async (page) => {
    await open(page, 'preview-card/Preview')
    await link(page, 'The first snow').tap()
    await expect(page).toHaveURL(/#snow$/)
    await page.waitForTimeout(800)
    await expect(cardOf(page)).toHaveCount(0)
  }))
