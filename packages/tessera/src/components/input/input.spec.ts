import { expect, test, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function readCaret(page: Page, name: string): Promise<number | null> {
  return page.getByRole('textbox', { name }).evaluate((input) => (input instanceof HTMLInputElement ? input.selectionStart : null))
}

test('input tells the app every change', async ({ page }) => {
  await open(page, 'input/Preview')
  await page.getByRole('textbox', { name: 'Title' }).pressSequentially('Night')
  await expect(page.getByText('Night')).toBeVisible()
})

test('input takes a click on its icon and on its unit, with the caret at the nearer end', async ({ page }) => {
  await open(page, 'input/Ends')
  const site = page.getByRole('textbox', { name: 'Site' })
  const box = page.locator("[data-block='box']", { has: site })
  await box.locator("[data-slot='icon']").click()
  await expect(site).toBeFocused()
  expect(await readCaret(page, 'Site')).toBe(0)
  await page.getByText('px').click()
  await expect(page.getByRole('textbox', { name: 'Width' })).toBeFocused()
  expect(await readCaret(page, 'Width')).toBe(4)
})

test('input does not check the spelling of an address', async ({ page }) => {
  await open(page, 'field/Checked')
  const spellings = await page.locator('input').evaluateAll((all) => all.map((input) => (input instanceof HTMLInputElement ? `${input.type} ${input.spellcheck}` : '')))
  expect(spellings).toContain('email false')
})

test('input leaves a click on its button to the button', async ({ page }) => {
  await open(page, 'input/Ends')
  await page.getByRole('button', { name: 'Copy the address' }).click()
  await expect(page.getByRole('textbox', { name: 'Invite' })).not.toBeFocused()
})

test('input shows its edge only while it is written in', async ({ page }) => {
  await open(page, 'input/InRow')
  const edge = page.locator("[data-ring='edge']")
  await expect(edge).toHaveCSS('box-shadow', 'none')
  await page.getByRole('textbox').click()
  await expect(edge).not.toHaveCSS('box-shadow', 'none')
  await page.mouse.click(1, 1)
  await expect(edge).toHaveCSS('box-shadow', 'none')
})
