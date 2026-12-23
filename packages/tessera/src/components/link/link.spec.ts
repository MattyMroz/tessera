import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('link goes to its address with Enter', async ({ page }) => {
  await open(page, 'link/Preview')
  const link = page.getByRole('link').first()
  const address = await link.getAttribute('href')
  await link.focus()
  await page.keyboard.press('Enter')
  await expect.poll(() => new URL(page.url()).hash).toBe(address)
})
