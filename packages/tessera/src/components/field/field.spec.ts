import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('field names its control, describes it and gives it a click on the name', async ({ page }) => {
  await open(page, 'field/Preview')
  const title = page.getByRole('textbox', { name: 'Title' })
  await expect(title).toHaveAccessibleDescription('Readers see it on the cover.')
  await page.getByText('Title', { exact: true }).click()
  await expect(title).toBeFocused()
})

test('field names a group of tiles', async ({ page }) => {
  await open(page, 'field/Preview')
  await expect(page.getByRole('radiogroup', { name: 'Readers' })).toHaveAccessibleDescription('You can change it later.')
})

test('field puts the mistake in the place of the hint and moves nothing', async ({ page }) => {
  await open(page, 'field/Preview')
  const title = page.getByRole('textbox', { name: 'Title' })
  const after = page.getByText('Readers', { exact: true })
  const before = await after.boundingBox()
  await title.fill('Night train to the end of the line')
  await expect(page.getByText('Too long by 10.')).toBeVisible()
  await expect(page.getByText('Readers see it on the cover.')).toBeHidden()
  await expect(title).toHaveAttribute('aria-invalid', 'true')
  await expect(title).toHaveAccessibleDescription(/Too long by 10\./)
  expect(await after.boundingBox()).toEqual(before)
})

test('field shows the words of the browser when it is left and takes them back once they are wrong', async ({ page }) => {
  await open(page, 'field/Checked')
  const email = page.getByRole('textbox', { name: 'Email' })
  const hint = page.getByText('They have to confirm this address.')
  await email.fill('ada')
  await expect(hint).toBeVisible()
  await email.press('Tab')
  await expect(hint).toBeHidden()
  await expect(email).toHaveAttribute('aria-invalid', 'true')
  await email.fill('ada@tessera.example')
  await email.press('Tab')
  await expect(hint).toBeVisible()
})

test('field shows the words of the app', async ({ page }) => {
  await open(page, 'field/Checked')
  await page.getByRole('textbox', { name: 'Page' }).fill('my page')
  await page.keyboard.press('Tab')
  await expect(page.getByText('Use only letters, digits and dashes.')).toBeVisible()
})
