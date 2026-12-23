import { expect, test, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

async function expectToBeAt(page: Page, place: string): Promise<void> {
  await expect(page.getByText(`At ${place}`)).toBeVisible()
  expect(new URL(page.url()).pathname).toBe('/')
}

test('every address of the library goes through the link of the app', async ({ page }) => {
  await open(page, 'roots/Routed')
  await page.getByRole('link', { name: 'Button' }).click()
  await expectToBeAt(page, '/button')
  await page.getByRole('link', { name: 'Link' }).press('Enter')
  await expectToBeAt(page, '/link')
  await page.getByRole('link', { name: 'Preview' }).click()
  await expectToBeAt(page, '/preview')
  await page.getByRole('link', { name: 'Card' }).click()
  await expectToBeAt(page, '/card')
  await page.getByRole('row', { name: 'The second page' }).getByRole('cell').click()
  await expectToBeAt(page, '/pages/second')
  await page.getByRole('link', { name: 'The first page' }).press('Enter')
  await expectToBeAt(page, '/pages/first')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('menuitem', { name: 'Row', exact: true }).click()
  await expectToBeAt(page, '/row')
  await expect(page.getByRole('menu')).toHaveCount(0)
  await page.getByRole('button', { name: 'Menu' }).press('Enter')
  await expect(page.getByRole('menuitem', { name: 'Row', exact: true })).toHaveAttribute('data-highlighted')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expectToBeAt(page, '/next')
})

test('of many roots on one page the first one keeps the things that exist once, and leaves them to the next', async ({ page }) => {
  await open(page, 'roots/Islands')
  for (const name of ['First', 'Second']) {
    await page.getByRole('button', { name, exact: true }).hover()
    await expect(page.getByRole('tooltip')).toHaveText(name)
    await expect(page.locator('[aria-live]')).toHaveCount(2)
    await page.getByRole('button', { name: 'Take the first away' }).click()
    await expect(page.getByRole('button', { name, exact: true })).toHaveCount(0)
    await expect(page.locator('[aria-live]')).toHaveCount(2)
  }
})

test('a busy button with an address goes nowhere', async ({ page }) => {
  await open(page, 'roots/Routed')
  await page.getByRole('link', { name: 'Busy' }).click({ force: true })
  await page.getByRole('link', { name: 'Busy' }).press('Enter')
  await expectToBeAt(page, '/start')
})
