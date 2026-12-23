import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('checkbox is turned on by a click on its words, by Space, and only once each time', async ({ page }) => {
  await open(page, 'checkbox/Preview')
  const updates = page.getByRole('checkbox', { name: 'App updates' })
  await page.getByText('App updates').click()
  await expect(updates).toBeChecked()
  await updates.focus()
  await page.keyboard.press('Space')
  await expect(updates).not.toBeChecked()
})

test('checkbox is named by its words and described by its sentence', async ({ page }) => {
  await open(page, 'checkbox/Described')
  const share = page.getByRole('checkbox', { name: 'Share the glossary', exact: true })
  await expect(share).toHaveAccessibleDescription('You can take it back at any time.')
})

test('checkbox with a description is as high at the end of a card as in the middle of a page', async ({ page }) => {
  const readHeights = () => page.locator("[data-block='box'][data-lines='many']").evaluateAll((lines) => lines.map((line) => line.getBoundingClientRect().height))
  await open(page, 'checkbox/Described', { in: 'column' })
  const alone = await readHeights()
  await open(page, 'checkbox/Described', { in: 'card' })
  expect(await readHeights()).toEqual(alone)
})

test('checkbox that stands for others is mixed, then turns all of them on and off', async ({ page }) => {
  await open(page, 'checkbox/AllOfThem')
  const all = page.getByRole('checkbox', { name: 'Everything' })
  await expect(all).toHaveAttribute('aria-checked', 'mixed')
  await all.click()
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(4)
  await all.click()
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0)
})

test('checkbox that is off ignores a click on its words', async ({ page }) => {
  await open(page, 'checkbox/Extremes')
  await page.getByText('Off with a description').click({ force: true })
  await expect(page.getByRole('checkbox', { name: 'Off with a description' })).toBeChecked()
})
