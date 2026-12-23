import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from './open'

function slider(page: Page, name: string): Locator {
  return page.getByRole('slider', { name, exact: true })
}

test('a slider says nothing when a key or a typed number changes nothing', async ({ page }) => {
  await open(page, 'sliders/Edges')
  await slider(page, 'Volume').focus()
  for (const key of ['ArrowRight', 'End', 'PageUp']) await page.keyboard.press(key)
  await page.getByText('100', { exact: true }).dblclick()
  await page.keyboard.press('Enter')
  await expect(slider(page, 'Volume')).toBeFocused()
  await expect(page.getByText('Said:')).toHaveText('Said: .')
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByText('Said:')).toHaveText('Said: change 99, save 99.')
})

test('a slider goes to the last whole step with End, and draws dots only for steps', async ({ page }) => {
  await open(page, 'sliders/Edges')
  await slider(page, 'Rooms').press('End')
  await expect(slider(page, 'Rooms')).toHaveAttribute('aria-valuenow', '9')
  await expect(slider(page, 'No step')).toHaveAttribute('aria-valuenow', '0')
})

test('a slider with a word instead of a number does not open for writing, now or later', async ({ page }) => {
  await open(page, 'sliders/Edges')
  await page.getByText('Off', { exact: true }).dblclick()
  await slider(page, 'Effort').press('ArrowRight')
  await expect(slider(page, 'Effort')).toHaveAttribute('aria-valuetext', 'Low')
  await expect(slider(page, 'Effort')).toBeFocused()
  await expect(page.getByRole('textbox')).toHaveCount(0)
})

test('a slider reads typed thousands the way it writes them, also over a small number', async ({ page }) => {
  await open(page, 'sliders/Edges')
  for (const [name, typed] of [
    ['Views', '1,250'],
    ['Aufrufe', '1.250'],
  ] as const) {
    await page.getByText('900', { exact: true }).first().dblclick()
    await page.getByRole('textbox', { name }).fill(typed)
    await page.keyboard.press('Enter')
    await expect(slider(page, name)).toHaveAttribute('aria-valuenow', '1250')
  }
})

test('a slider turned off while a hand holds it goes back to the number it had', async ({ page }) => {
  await open(page, 'sliders/Edges')
  const shut = slider(page, 'Shut')
  const box = await shut.boundingBox()
  if (!box) throw new Error('Nothing to hold')
  const middle = box.y + box.height / 2
  await page.mouse.move(box.x + box.width * 0.2, middle)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.5, middle, { steps: 6 })
  await expect(shut).toHaveAttribute('aria-disabled', 'true')
  await page.mouse.move(box.x + box.width * 0.8, middle, { steps: 6 })
  await page.mouse.up()
  await expect(shut).toHaveAttribute('aria-valuenow', '20')
})

test('a slider takes the focus from its ref on its grip, and other attributes on the whole of it', async ({ page }) => {
  await open(page, 'sliders/Wrong')
  await page.getByRole('button', { name: 'The volume is wrong' }).click()
  await expect(slider(page, 'Volume')).toBeFocused()
  await page.getByRole('button', { name: 'The pages are wrong' }).click()
  await expect(slider(page, 'From')).toBeFocused()
  await expect(page.locator('[data-kept="volume"]')).toContainText('Volume')
})
