import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function colorOf(page: Page, group: string, title: string): Locator {
  return page.getByRole('radiogroup', { name: group }).getByRole('radio', { name: title, exact: true })
}

test('swatch reports the color that was clicked and moves the tick to it', async ({ page }) => {
  await open(page, 'swatch/Many')
  await expect(colorOf(page, 'Color of the page', 'White')).toBeChecked()
  await colorOf(page, 'Color of the page', 'Black').click()
  await expect(colorOf(page, 'Color of the page', 'Black')).toBeChecked()
  await expect(colorOf(page, 'Color of the page', 'White')).not.toBeChecked()
  await expect(page.getByText('Black')).toBeVisible()
})

test('swatch goes by the arrows, passes the colors that cannot be chosen and turns at the end', async ({ page }) => {
  await open(page, 'swatch/Extremes')
  const group = 'Two that cannot be chosen'
  await colorOf(page, group, 'Red').focus()
  for (const title of ['Amber', 'Sky', 'Pink', 'Red']) {
    await page.keyboard.press('ArrowRight')
    await expect(colorOf(page, group, title)).toBeFocused()
    await expect(colorOf(page, group, title)).toBeChecked()
  }
  await page.keyboard.press('ArrowLeft')
  await expect(colorOf(page, group, 'Pink')).toBeChecked()
})

test('swatch in a field takes its name', async ({ page }) => {
  await open(page, 'swatch/Preview')
  await expect(colorOf(page, 'Color', 'Sky')).toBeChecked()
})

test('swatch stops a form without a color, sends the color and forgets it on a reset', async ({ page }) => {
  await open(page, 'swatch/InForm')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByText('Sent:')).toHaveCount(0)
  await colorOf(page, 'Color of the label', 'Pink').click()
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByText('Sent: pink')).toBeVisible()
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0)
})

test('swatch out of use keeps its colors and its choice', async ({ page }) => {
  await open(page, 'swatch/Extremes')
  const group = 'All of it out of use'
  await colorOf(page, group, 'Red').click({ force: true })
  await expect(colorOf(page, group, 'Sky')).toBeChecked()
  const colors = await page
    .getByRole('radiogroup', { name: group })
    .locator("[data-part='frame']")
    .evaluateAll((frames) => new Set(frames.map((frame) => getComputedStyle(frame).backgroundColor)).size)
  expect(colors).toBe(6)
})
