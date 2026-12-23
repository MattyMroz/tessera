import { expect, test } from '@playwright/test'
import { FINGER, open, withPage } from './open'

for (const kind of ['dialog', 'sheet', 'popover']) {
  test(`${kind} starts in its first field, and on the window itself after a touch`, async ({ browser, page }) => {
    await open(page, 'popups/InForm')
    await page.getByRole('button', { name: `Invite in a ${kind}` }).click()
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused()
    await withPage(browser, FINGER, async (phone) => {
      await open(phone, 'popups/InForm')
      await phone.getByRole('button', { name: `Invite in a ${kind}` }).tap()
      await expect(phone.getByRole('dialog')).toBeFocused()
    })
  })

  test(`${kind} does not go past its text to a field at the end`, async ({ page }) => {
    await open(page, 'popups/InForm')
    await page.getByRole('button', { name: `Read the rules in a ${kind}` }).click()
    await expect(page.getByRole('dialog').locator(':focus')).toHaveCount(1)
    await expect(page.getByText('Rule 1.')).toBeInViewport()
  })

  test(`${kind} sends and clears its own form and not the form around its button`, async ({ page }) => {
    await open(page, 'popups/InForm')
    await page.getByRole('button', { name: `Invite in a ${kind}` }).click()
    const name = page.getByRole('textbox', { name: 'Name' })
    await name.fill('Bea')
    await name.press('Enter')
    await page.getByRole('button', { name: 'Send' }).click()
    await page.getByRole('button', { name: 'Clear' }).click()
    await expect(name).toHaveValue('Ada')
    await expect(page.getByText('Sent:')).toHaveText('Sent: window, window.')
  })

  test(`${kind} opened from a field is no part of that field`, async ({ page }) => {
    await open(page, 'popups/InField')
    await page.getByRole('button', { name: `New in a ${kind}` }).click()
    const window = page.getByRole('dialog')
    const name = window.getByRole('textbox', { name: 'Name' })
    for (const control of [name, window.getByRole('slider', { name: 'Age' }), window.getByRole('textbox', { name: 'City' })]) {
      await expect(control).toHaveAccessibleDescription('')
      await expect(control).not.toHaveAttribute('aria-invalid')
    }
    await expect(name).toHaveAttribute('name', 'name')
    await name.fill('Bea')
    await name.press('Tab')
    await expect(page.getByText('Checked:')).toHaveText('Checked: .')
  })
}
