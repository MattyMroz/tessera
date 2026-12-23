import { expect, test, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function readWidths(page: Page, name: string): Promise<readonly number[]> {
  return page
    .getByRole('meter', { name })
    .locator('> span')
    .evaluateAll((parts) => parts.map((part) => part.getBoundingClientRect().width))
}

test('meter tells a reader how much is taken, and lists what takes it and what is left', async ({ page }) => {
  await open(page, 'meter/Preview')
  const meter = page.getByRole('meter', { name: 'Storage' })
  await expect(meter).toHaveAttribute('aria-valuetext', '11.5 of 15 GB')
  await expect(meter).toHaveAttribute('aria-valuemax', '15')
  await expect(page.getByRole('list', { name: 'Storage' }).getByRole('listitem')).toHaveText(['Pages 6.2 GB', 'Fonts 3.4 GB', 'Exports 1.9 GB', 'Free 3.5 GB'])
})

test('meter gives every thing a part as wide as its share, and closes the gap of a thing that is gone', async ({ page }) => {
  await open(page, 'meter/Preview')
  const [pages = 0, fonts = 0, exports = 0, free = 0] = await readWidths(page, 'Storage')
  expect(pages / fonts).toBeCloseTo(6.2 / 3.4, 1)
  expect(free / exports).toBeCloseTo(3.5 / 1.9, 1)
  await page.getByRole('button').click()
  const after = await readWidths(page, 'Storage')
  expect(after[2]).toBe(0)
  expect(after[0] ?? 0).toBeCloseTo(pages + (2 * 6.2) / 15, 0)
  await expect(page.getByRole('meter', { name: 'Storage' })).toHaveAttribute('aria-valuetext', '9.6 of 15 GB')
})

test('meter shows a crumb as a dot, and fills the whole rail when there is more than fits', async ({ page }) => {
  await open(page, 'meter/Extremes')
  const [pages = 0, fonts = 0] = await readWidths(page, 'Crumbs')
  const { height = 0 } = (await page.getByRole('meter', { name: 'Crumbs' }).boundingBox()) ?? {}
  expect(pages).toBeGreaterThanOrEqual(height)
  expect(fonts).toBeGreaterThanOrEqual(height)
  const full = await readWidths(page, 'More than there is')
  expect(full.at(-1)).toBe(0)
  const nothing = await readWidths(page, 'Nothing yet')
  expect(nothing[0]).toBe(0)
})
