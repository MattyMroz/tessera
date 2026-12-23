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

test('inline edit in a field is checked like an input, and a text that came back is no mistake', async ({ page }) => {
  await open(page, 'fields/Written')
  const name = page.getByRole('textbox', { name: 'Name' })
  await name.fill('')
  await page.mouse.click(1, 1)
  await expect(name).toHaveValue('Adam')
  await expect(name).not.toHaveAttribute('aria-invalid')
  await name.fill('Al')
  await name.press('Enter')
  await expect(name).toHaveAccessibleDescription('It is too short.')
  await expect(name).toHaveAttribute('aria-invalid', 'true')
  await name.fill('  Alan ')
  await page.mouse.click(1, 1)
  await expect(name).toHaveValue('Alan')
  await expect(name).not.toHaveAttribute('aria-invalid')
  await page.getByText('Name', { exact: true }).click()
  await expect(name).toBeFocused()
})

test('inline edit moves nothing when the writing starts', async ({ page }) => {
  await open(page, 'inline-edit/InHeadings')
  const places = () => page.locator('input, main *').evaluateAll((things) => things.map((thing) => JSON.stringify(thing.getBoundingClientRect())))
  const before = await places()
  await page.getByRole('textbox', { name: 'Section' }).click()
  expect(await places()).toEqual(before)
})
