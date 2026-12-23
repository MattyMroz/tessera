import { expect, test } from '@playwright/test'
import { open } from '../../test/browser/open'

test('a field leaves the press, the focus and the letters to a window that was opened from it', async ({ page }) => {
  await open(page, 'popups/FromFields')
  const author = page.getByLabel('Author', { exact: true })
  await page.getByRole('button', { name: 'New', exact: true }).click()
  const name = page.getByRole('dialog').getByRole('textbox', { name: 'Name' })
  await name.click()
  await page.keyboard.type('Grace')
  await expect(name).toHaveValue('Grace')
  await page.getByText('Everybody sees it.').click()
  await expect(author).not.toBeFocused()
  await page.keyboard.press('Escape')
  await expect(author).toHaveValue('Ada')
})

test('a choice in a menu that was opened from a field gives the focus back to its button', async ({ page }) => {
  await open(page, 'popups/FromFields')
  await page.getByRole('button', { name: 'px' }).click()
  await page.getByRole('menuitem', { name: 'Millimeters' }).click()
  await expect(page.getByRole('button', { name: 'mm' })).toBeFocused()
})
