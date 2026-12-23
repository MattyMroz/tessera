import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('radio is chosen by a click on its words and by the arrows, one at a time', async ({ page }) => {
  await open(page, 'radio/Preview')
  await page.getByText('Down one long strip').click()
  await expect(page.getByRole('radio', { name: 'Down one long strip' })).toBeChecked()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('radio', { name: 'From the right' })).toBeChecked()
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(1)
})

test('radio keeps its dot in the middle of its circle at every step', async ({ page }) => {
  await open(page, 'radio/Preview')
  for (const size of ['sm', 'md', 'lg', 'xl']) {
    await page.locator('html').evaluate((root, step) => root.setAttribute('data-size', step), size)
    const [circle, dot] = await Promise.all(["[data-part='frame']", "[data-part='sign']"].map((part) => page.locator(part).first().boundingBox()))
    if (!circle || !dot) throw new Error('The circle has no dot')
    expect(dot.x - circle.x).toBeCloseTo((circle.width - dot.width) / 2, 2)
    expect(dot.y - circle.y).toBeCloseTo((circle.height - dot.height) / 2, 2)
  }
})
