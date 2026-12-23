import { expect, test } from '@playwright/test'
import { open } from '../../test/browser/open'

for (const label of ['In a card', 'In a group']) {
  test(`what stands "${label}" stays the same when its look comes and goes`, async ({ page }) => {
    await open(page, 'roots/Repainted')
    const field = page.getByRole('textbox', { name: label })
    await field.fill('written before')
    for (const direction of ['rtl', 'ltr']) {
      await page.getByRole('button', { name: 'Repaint' }).click()
      await expect(field).toHaveCSS('direction', direction)
      await expect(field).toHaveValue('written before')
    }
  })
}
