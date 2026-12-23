import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('collapsible opens and closes by a click and by keys', async ({ page }) => {
  await open(page, 'collapsible/Preview')
  const more = page.getByRole('button', { name: 'More options' })
  const cover = page.getByRole('checkbox', { name: 'With the cover' })
  await expect(more).toHaveAttribute('aria-expanded', 'true')
  await more.click()
  await expect(cover).toBeHidden()
  for (const isOpen of [true, false]) {
    await page.keyboard.press(isOpen ? 'Enter' : 'Space')
    await expect(more).toHaveAttribute('aria-expanded', String(isOpen))
  }
  await expect(page.getByRole('heading', { name: 'More options' })).toHaveCount(0)
})

test('collapsible and the app open the same thing', async ({ page }) => {
  await open(page, 'collapsible/Controlled')
  const details = page.getByRole('button', { name: 'Chapter 12' })
  const show = page.getByRole('switch', { name: 'Show the details' })
  await show.click()
  await expect(details).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText('118 bubbles')).toBeVisible()
  await details.click()
  await expect(show).not.toBeChecked()
  await expect(page.getByText('118 bubbles')).toBeHidden()
})

test('collapsible is a heading when it has a level, and stays closed when it is out of use', async ({ page }) => {
  await open(page, 'collapsible/Extremes')
  await expect(page.getByRole('heading', { name: 'A title that is long', level: 2 })).toBeVisible()
  const off = page.getByRole('button', { name: 'Out of use' })
  await off.click({ force: true })
  await expect(off).toHaveAttribute('aria-expanded', 'false')
})
