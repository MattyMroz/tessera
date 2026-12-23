import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('inline edit saves with Enter and by leaving, once each time', async ({ page }) => {
  await open(page, 'inline-edit/Preview')
  const title = page.getByRole('textbox', { name: 'Title' })
  await title.fill('Morning train')
  await title.press('Enter')
  await expect(title).not.toBeFocused()
  await expect(page.getByText('Saved: Morning train', { exact: true })).toBeVisible()
  await title.fill('Evening train')
  await page.mouse.click(1, 1)
  await expect(page.getByText('Saved: Morning train, Evening train', { exact: true })).toBeVisible()
})

test('inline edit brings the old text back with Escape and when a needed text is empty', async ({ page }) => {
  await open(page, 'inline-edit/Preview')
  const title = page.getByRole('textbox', { name: 'Title' })
  await title.fill('Morning train')
  await title.press('Escape')
  await expect(title).toHaveValue('Night train')
  await title.fill('  ')
  await title.press('Enter')
  await expect(title).toHaveValue('Night train')
  await expect(page.getByText('Click the title and write.')).toBeVisible()
})

test('inline edit that is off stays still under the cursor', async ({ page }) => {
  await open(page, 'inline-edit/Extremes')
  const plateOf = (name: string) => page.locator("[data-typed]", { has: page.getByRole('textbox', { name }) }).locator("[data-part='plate']")
  await page.getByRole('textbox', { name: 'Off' }).hover()
  await expect(plateOf('Off')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await page.getByRole('textbox', { name: 'Empty' }).hover()
  await expect(plateOf('Empty')).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
})

test('inline edit moves nothing when the writing starts', async ({ page }) => {
  await open(page, 'inline-edit/InHeadings')
  const places = () => page.locator('input, main *').evaluateAll((things) => things.map((thing) => JSON.stringify(thing.getBoundingClientRect())))
  const before = await places()
  await page.getByRole('textbox', { name: 'Section' }).click()
  expect(await places()).toEqual(before)
})
