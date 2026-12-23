import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('picture keeps its place from the first moment to the last', async ({ page }) => {
  await open(page, 'picture/Loading')
  const place = page.locator("[data-block='media']")
  await expect(page.getByRole('img', { name: 'Houses along a wide street' })).toBeVisible()
  const after = await place.boundingBox()
  await page.getByRole('button', { name: 'Load again' }).click()
  await expect(place).toHaveAttribute('data-waiting')
  expect(await place.boundingBox()).toEqual(after)
  await expect(place).not.toHaveAttribute('data-waiting')
  expect(await place.boundingBox()).toEqual(after)
})

test('picture that cannot be loaded shows a sign and keeps its words for a reader', async ({ page }) => {
  await open(page, 'picture/Extremes')
  const oven = page.getByRole('figure', { name: 'It could not be loaded' })
  await expect(oven.locator('svg')).toBeVisible()
  await expect(oven.getByRole('img', { name: 'The oven' })).toHaveCount(1)
  await expect(page.getByRole('figure', { name: 'The same place, filled' }).locator('svg')).toHaveCount(0)
})

test('picture that comes after a mistake takes the place of the sign', async ({ page }) => {
  await open(page, 'picture/Extremes')
  const oven = page.getByRole('figure', { name: 'It could not be loaded' })
  await expect(oven.locator('svg')).toBeVisible()
  await oven.getByRole('img').evaluate((image) => {
    const good = document.querySelector("[aria-labelledby] img[alt^='Houses']")
    image.setAttribute('src', good?.getAttribute('src') ?? '')
  })
  await expect(oven.locator('svg')).toHaveCount(0)
  await expect(oven.getByRole('img')).toHaveCSS('opacity', '1')
})

test('picture in the place of a card has the corners of the card and none of its own', async ({ page }) => {
  await open(page, 'picture/Preview')
  await expect(page.locator("[data-slot='media'] [data-part='window']")).toHaveCSS('border-radius', '0px')
})
