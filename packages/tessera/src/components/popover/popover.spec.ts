import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function named(page: Page, name: string): Locator {
  return page.getByRole('button', { name, exact: true })
}

async function openShare(page: Page): Promise<Locator> {
  await open(page, 'popover/Preview')
  await named(page, 'Share').click()
  const popover = page.getByRole('dialog', { name: 'Share project' })
  await expect(popover).toBeVisible()
  return popover
}

test('popover stands under the start of its button, says its name and takes the focus inside', async ({ page }) => {
  const popover = await openShare(page)
  await expect(popover).toHaveAccessibleDescription('The link works until you turn it off.')
  await expect(popover.locator(':focus')).toHaveCount(1)
  const [button, box] = await Promise.all([named(page, 'Share').boundingBox(), popover.boundingBox()])
  if (!button || !box) throw new Error('Nothing to measure')
  expect(box.x).toBeCloseTo(button.x, 0)
  expect(box.y - button.y - button.height).toBeCloseTo(8, 0)
  expect(box.width).toBeCloseTo(320, 0)
})

test('popover closes with Escape, its cross, an action, its button and a click beside it, and gives the focus back', async ({ page }) => {
  const ways = [
    () => page.keyboard.press('Escape'),
    () => named(page, 'Close').click(),
    () => named(page, 'Cancel').click(),
    () => named(page, 'Share').click(),
  ]
  for (const close of ways) {
    const popover = await openShare(page)
    await close()
    await expect(popover).toHaveCount(0)
    await expect(named(page, 'Share')).toBeFocused()
  }
  const popover = await openShare(page)
  await page.mouse.click(700, 500)
  await expect(popover).toHaveCount(0)
})

test('a list opened in a popover lies over it and closes alone', async ({ page }) => {
  const popover = await openShare(page)
  await popover.getByRole('combobox', { name: 'Who can open it' }).click()
  await page.getByRole('option', { name: 'Only me' }).click()
  await expect(page.getByRole('option')).toHaveCount(0)
  await expect(popover.getByRole('combobox', { name: 'Who can open it' })).toContainText('Only me')
  await expect(popover).toBeVisible()
})

test('popover led by the app takes the new name and closes', async ({ page }) => {
  await open(page, 'popover/Rename')
  await named(page, 'Winter').click()
  await page.getByRole('textbox', { name: 'Project name' }).fill('Summer')
  await named(page, 'Save').click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(named(page, 'Summer')).toBeVisible()
})

test('popover without a title is named by its label', async ({ page }) => {
  await open(page, 'popover/Note')
  await named(page, 'About the size').click()
  await expect(page.getByRole('dialog', { name: 'About the size' })).toContainText('The size is measured without the bleed.')
})

test('popover higher than its room scrolls its middle and keeps its actions in sight', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 420 })
  await open(page, 'popover/Long')
  await named(page, 'Read the notes').click()
  await page.getByText('Line 20').scrollIntoViewIfNeeded()
  await expect(page.getByText('Line 20')).toBeInViewport()
  await expect(page.getByRole('heading', { name: 'Notes to chapter 12' })).toBeInViewport({ ratio: 1 })
  await expect(named(page, 'Done')).toBeInViewport({ ratio: 1 })
})
