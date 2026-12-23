import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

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
