import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('tag leaves with its cross, by mouse and by Enter', async ({ page }) => {
  await open(page, 'tag/Preview')
  await page.getByRole('button', { name: 'Remove School' }).click()
  await expect(page.getByText('School')).toBeHidden()
  await page.getByRole('button', { name: 'Remove Trains' }).press('Enter')
  await expect(page.getByText('Trains')).toBeHidden()
  await expect(page.getByText('Fantasy')).toBeVisible()
})
