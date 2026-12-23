import { expect, test, type Locator } from '@playwright/test'
import { open } from '../../../test/browser/open'

const ROLES = [
  ['group', 'group'],
  ['item', 'menuitem'],
  ['check', 'menuitemcheckbox'],
  ['radio group', 'group'],
  ['radio', 'menuitemradio'],
  ['submenu', 'menuitem'],
  ['line', 'separator'],
] as const

test('every part of a menu carries what the app gave to it', async ({ page }) => {
  await open(page, 'given/InMenu')
  const given = (name: string): Locator => page.locator(`[data-given='${name}']`)
  await page.getByRole('button', { name: 'Go to the menu' }).click()
  await expect(given('menu')).toBeFocused()
  await expect(given('menu')).toHaveAccessibleName('More actions')
  await given('menu').hover()
  await expect(page.getByRole('tooltip')).toHaveText('What else can be done')
  await given('menu').press('Enter')
  for (const [name, role] of ROLES) await expect(given(name)).toHaveRole(role)
})

test('a submenu row keeps its own keys and hears those of the app', async ({ page }) => {
  await open(page, 'given/InMenu')
  await page.getByRole('button', { name: 'More actions' }).press('Enter')
  await page.keyboard.press('End')
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('menu')).toHaveCount(2)
  await expect(page.locator('output')).toHaveText('ArrowRight submenu')
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('menu')).toHaveCount(1)
})
