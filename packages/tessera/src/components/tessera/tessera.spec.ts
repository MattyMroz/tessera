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
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('menuitem', { name: 'Row', exact: true }).click()
  await expectToBeAt(page, '/row')
  await expect(page.getByRole('menu')).toHaveCount(0)
  await page.getByRole('button', { name: 'Menu' }).press('Enter')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expectToBeAt(page, '/next')
})

test('a busy button with an address goes nowhere', async ({ page }) => {
  await open(page, 'roots/Routed')
  await page.getByRole('link', { name: 'Busy' }).click({ force: true })
  await page.getByRole('link', { name: 'Busy' }).press('Enter')
  await expectToBeAt(page, '/start')
})
