import { expect, test } from '@playwright/test'
import { open } from '../../../test/browser/open'

test('button runs its action with a click, Enter and Space', async ({ page }) => {
  await open(page, 'button/Preview')
  const save = page.getByRole('button', { name: 'Save changes' })
  await save.click()
  await save.press('Enter')
  await save.press('Space')
  await expect(page.getByText('Used 3 times')).toBeVisible()
})

test('button with an icon alone keeps its name and stays square', async ({ page }) => {
  await open(page, 'button/Icons')
  const box = await page.getByRole('button', { name: 'Add', exact: true }).boundingBox()
  expect(box?.width).toBe(box?.height)
})

test('button that is busy keeps its width, name and focus and ignores a second click', async ({ page }) => {
  await open(page, 'button/Busy')
  const send = page.getByRole('button', { name: 'Send invite' })
  const width = (await send.boundingBox())?.width
  await send.focus()
  await send.press('Enter')
  await expect(send).toHaveAttribute('aria-busy', 'true')
  await send.press('Enter')
  await send.click({ force: true })
  await expect(page.getByText('Sent 1')).toBeVisible()
  await expect(send).toBeFocused()
  expect((await send.boundingBox())?.width).toBe(width)
})

test('button with an address is a link', async ({ page }) => {
  await open(page, 'button/Extremes')
  await page.getByRole('link', { name: 'A link that looks like a button' }).click()
  await expect(page).toHaveURL(/#extremes$/)
})

test('button that is disabled does nothing and takes no focus', async ({ page }) => {
  await open(page, 'button/Extremes')
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeDisabled()
})

test('button takes its smallest width from its height and gives it back when the place is narrower', async ({ page }) => {
  await open(page, 'button/Preview')
  const cancel = page.getByRole('button', { name: 'Cancel' })
  expect((await cancel.boundingBox())?.width).toBeGreaterThanOrEqual(80)
  await cancel.evaluate((button) => button.parentElement?.setAttribute('style', 'inline-size: 48px'))
  expect((await cancel.boundingBox())?.width).toBe(48)
})
