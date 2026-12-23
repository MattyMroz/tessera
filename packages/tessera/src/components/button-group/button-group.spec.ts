import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function buttonIn(page: Page, group: string, name: string): Locator {
  return page.getByRole('group', { name: group }).getByRole('button', { name, exact: true })
}

test('button-group is a named group, and Tab goes through every button of it', async ({ page }) => {
  await open(page, 'button-group/Preview')
  await buttonIn(page, 'Edit the picture', 'Crop').focus()
  for (const name of ['Rotate', 'Flip']) {
    await page.keyboard.press('Tab')
    await expect(buttonIn(page, 'Edit the picture', name)).toBeFocused()
  }
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.getByText('Exported: chapter 12')).toBeVisible()
})

test('button-group opens the menu of one of its buttons and gets the focus back', async ({ page }) => {
  await open(page, 'button-group/Preview')
  const more = buttonIn(page, 'Export', 'More ways to export')
  await more.click()
  await page.getByRole('menuitem', { name: 'Words only' }).click()
  await expect(page.getByText('Exported: words')).toBeVisible()
  await expect(more).toBeFocused()
})

test('button-group keeps its buttons in place when a select inside takes a longer value', async ({ page }) => {
  await open(page, 'button-group/WithSelect')
  const translate = buttonIn(page, 'Translate into', 'Translate')
  const before = await translate.boundingBox()
  await page.getByRole('combobox', { name: 'Language' }).click()
  await page.getByRole('option', { name: 'Portuguese' }).click()
  await expect(page.getByRole('combobox', { name: 'Language' })).toHaveText('Portuguese')
  expect(await translate.boundingBox()).toEqual(before)
})

test('button-group has one highlight that flies from button to button and skips the one that is off', async ({ page }) => {
  await open(page, 'button-group/Extremes')
  const group = page.getByRole('group', { name: 'Something is off' })
  await buttonIn(page, 'Something is off', 'Approve').hover()
  await expect(group.locator('[data-lit]')).toHaveText('Approve')
  await buttonIn(page, 'Something is off', 'Delete').hover()
  await expect(group.locator('[data-lit]')).toHaveText('Delete')
  await expect(group.locator("[data-block='pill']")).not.toHaveAttribute('data-flying')
  await buttonIn(page, 'Something is off', 'Merge').hover({ force: true })
  await expect(group.locator('[data-lit]')).toHaveText('Delete')
})
