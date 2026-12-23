import { expect, test, type Locator, type Page } from '@playwright/test'
import { FINGER, open, withPage } from '../../../test/browser/open'

async function openPreview(page: Page): Promise<Locator> {
  await open(page, 'dialog/Preview')
  await page.getByRole('button', { name: 'New project' }).click()
  const dialog = page.getByRole('dialog', { name: 'New project' })
  await expect(dialog).toBeVisible()
  return dialog
}

test('dialog says its name and its description and takes the focus inside', async ({ page }) => {
  const dialog = await openPreview(page)
  await expect(dialog).toHaveAccessibleDescription('Pages, glossary and people live in one place.')
  await expect(dialog.locator(':focus')).toHaveCount(1)
})

test('dialog closes with Escape, its cross, an action and a click beside it, and gives the focus back', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'New project' })
  const ways = [
    () => page.keyboard.press('Escape'),
    () => page.getByRole('button', { name: 'Close' }).click(),
    () => page.getByRole('button', { name: 'Cancel' }).click(),
    () => page.mouse.click(5, 5),
  ]
  for (const close of ways) {
    const dialog = await openPreview(page)
    await close()
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  }
})

test('dialog starts in its first field, and on the window itself after a touch', async ({ browser, page }) => {
  await open(page, 'popups/InForm')
  await page.getByRole('button', { name: 'Invite' }).click()
  await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused()
  await withPage(browser, FINGER, async (phone) => {
    await open(phone, 'popups/InForm')
    await phone.getByRole('button', { name: 'Invite' }).tap()
    await expect(phone.getByRole('dialog')).toBeFocused()
  })
})

test('dialog does not go past its text to a field at the end', async ({ page }) => {
  await open(page, 'popups/InForm')
  await page.getByRole('button', { name: 'Read the rules' }).click()
  await expect(page.getByRole('dialog').locator(':focus')).toHaveCount(1)
  await expect(page.getByText('Rule 1.')).toBeInViewport()
})

test('dialog sends and clears its own form and not the form around its button', async ({ page }) => {
  await open(page, 'popups/InForm')
  await page.getByRole('button', { name: 'Invite' }).click()
  const name = page.getByRole('textbox', { name: 'Name' })
  await name.fill('Bea')
  await name.press('Enter')
  await page.getByRole('button', { name: 'Send' }).click()
  await page.getByRole('button', { name: 'Clear' }).click()
  await expect(name).toHaveValue('Ada')
  await expect(page.getByText('Sent:')).toHaveText('Sent: window, window.')
})

test('dialog opened from a field is no part of that field', async ({ page }) => {
  await open(page, 'popups/InField')
  await page.getByRole('button', { name: 'New' }).click()
  const dialog = page.getByRole('dialog')
  for (const control of [dialog.getByRole('textbox', { name: 'Name' }), dialog.getByRole('slider', { name: 'Age' }), dialog.getByRole('textbox', { name: 'City' })]) {
    await expect(control).toHaveAccessibleDescription('')
    await expect(control).not.toHaveAttribute('aria-invalid')
  }
  const name = dialog.getByRole('textbox', { name: 'Name' })
  await expect(name).toHaveAttribute('name', 'name')
  await name.fill('Bea')
  await name.press('Tab')
  await expect(page.getByText('Checked:')).toHaveText('Checked: .')
})

test('dialog with a mistake stays open, and closes when the app has taken the answer', async ({ page }) => {
  await open(page, 'dialog/WithForm')
  await page.getByRole('button', { name: 'Add a person' }).click()
  const name = page.getByRole('textbox', { name: 'Name' })
  await name.fill('Ada')
  await name.press('Enter')
  await expect(name).toHaveAccessibleDescription(/is already here/)
  await name.fill('Bea')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(page.getByText('Ada, Bea')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Add a person' })).toBeFocused()
})

test('dialog gives what it does not know to its button', async ({ page }) => {
  await open(page, 'popups/OnButtons')
  await page.getByRole('button', { name: 'Focus the window' }).click()
  await expect(page.getByRole('button', { name: 'Open the window' })).toBeFocused()
  await expect(page.getByRole('button', { name: 'Open the window' })).toHaveAttribute('data-kept', 'yes')
})

test('dialog keeps Tab inside', async ({ page }) => {
  const dialog = await openPreview(page)
  for (let step = 0; step < 8; step += 1) {
    await page.keyboard.press('Tab')
    await expect(dialog.locator(':focus')).toHaveCount(1)
  }
})

test('dialog longer than the window scrolls its middle and keeps its title and its actions in sight', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 420 })
  await open(page, 'dialog/Long')
  await page.getByRole('button', { name: 'Read the notes' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.getByText('Page 12.').scrollIntoViewIfNeeded()
  await expect(page.getByText('Page 12.')).toBeInViewport()
  await expect(dialog.getByRole('heading')).toBeInViewport({ ratio: 1 })
  await expect(dialog.getByRole('button', { name: 'Done' })).toBeInViewport({ ratio: 1 })
})

test('dialog led by the app opens and tells the app when it closes', async ({ page }) => {
  await open(page, 'dialog/LedByTheApp')
  await expect(page.getByText('Closed')).toBeVisible()
  await page.getByRole('button', { name: 'Open from the app' }).click()
  await expect(page.getByRole('dialog', { name: 'Led by the app' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByText('Closed')).toBeVisible()
})
