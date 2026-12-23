import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function slider(page: Page, name: string): Locator {
  return page.getByRole('slider', { name, exact: true })
}

async function placesOf(page: Page): Promise<readonly string[]> {
  return page
    .locator("[data-slot='label'] > *, [data-block='bar']")
    .evaluateAll((things) => things.map((thing) => JSON.stringify(thing.getBoundingClientRect())))
}

test('slider tells its name, its limits and its words, and a disabled one is not in the way of Tab', async ({ page }) => {
  await open(page, 'slider/Preview')
  const effort = slider(page, 'Effort')
  await expect(effort).toHaveAttribute('aria-valuemin', '0')
  await expect(effort).toHaveAttribute('aria-valuemax', '3')
  await expect(effort).toHaveAttribute('aria-valuenow', '1')
  await expect(effort).toHaveAttribute('aria-valuetext', 'Medium')
  await open(page, 'slider/Extremes')
  await expect(slider(page, 'Off')).toHaveAttribute('aria-disabled', 'true')
  await expect(slider(page, 'Off')).toHaveAttribute('tabindex', '-1')
  await expect(page.getByRole('group', { name: 'Off' })).toHaveAttribute('aria-disabled', 'true')
})

for (const [dir, forward, back] of [
  ['ltr', 'ArrowRight', 'ArrowLeft'],
  ['rtl', 'ArrowLeft', 'ArrowRight'],
] as const) {
  test(`slider goes by keys, ${dir}, and saves after every key`, async ({ page }) => {
    await open(page, 'slider/Commit', { dir })
    const master = slider(page, 'Master')
    await master.focus()
    for (const [key, value] of [
      [forward, 31],
      [back, 30],
      ['ArrowUp', 31],
      ['ArrowDown', 30],
      [`Shift+${forward}`, 40],
      ['PageUp', 50],
      ['PageDown', 40],
      ['End', 100],
      ['Home', 0],
    ] as const) {
      await page.keyboard.press(key)
      await expect(master, key).toHaveAttribute('aria-valuenow', String(value))
      await expect(page.getByText(`Saved: ${value}%`, { exact: true })).toBeVisible()
    }
  })
}

test('slider takes a typed number, and nothing moves when the writing starts', async ({ page }) => {
  await open(page, 'slider/Preview')
  const brightness = slider(page, 'Brightness')
  const words = page.getByText('62%', { exact: true })
  const before = { places: await placesOf(page), words: await words.boundingBox() }
  await words.dblclick()
  const typed = page.getByRole('textbox', { name: 'Brightness' })
  await expect(typed).toBeFocused()
  await expect(typed).toHaveValue('62%')
  expect(await placesOf(page)).toEqual(before.places)
  const now = await typed.boundingBox()
  expect(now?.x).toBeCloseTo(before.words?.x ?? 0, 0)
  expect((now?.x ?? 0) + (now?.width ?? 0)).toBeCloseTo((before.words?.x ?? 0) + (before.words?.width ?? 0), 0)
  await page.keyboard.type('75')
  await expect(typed).toHaveValue('75%')
  await page.keyboard.press('Enter')
  await expect(brightness).toHaveAttribute('aria-valuenow', '75')
  await expect(brightness).toBeFocused()
})

test('slider with a range moves neither number when one of them is typed', async ({ page }) => {
  await open(page, 'slider/Span')
  const words = (): Promise<readonly number[]> =>
    page
      .locator("[data-slot='value'] :is([data-drag], input, [data-block='mark'])")
      .evaluateAll((things) => things.map((thing) => Math.round(thing.getBoundingClientRect().x)))
  const before = await words()
  await page.getByText('$350', { exact: true }).dblclick()
  await expect(page.getByRole('textbox', { name: 'Highest price' })).toBeFocused()
  expect(await words()).toEqual(before)
})

test('slider keeps a typed number in its limits, and gives the old one back after Escape and after a word', async ({ page }) => {
  await open(page, 'slider/Preview')
  const brightness = slider(page, 'Brightness')
  const typed = page.getByRole('textbox', { name: 'Brightness' })
  const write = async (words: string, text: string, key: string): Promise<void> => {
    await page.getByText(words, { exact: true }).first().dblclick()
    await typed.fill(text)
    await page.keyboard.press(key)
    await expect(typed).toHaveCount(0)
  }
  await write('62%', '12', 'Escape')
  await expect(brightness).toHaveAttribute('aria-valuenow', '62')
  await write('62%', 'half', 'Enter')
  await expect(brightness).toHaveAttribute('aria-valuenow', '62')
  await write('62%', '44,6', 'Enter')
  await expect(brightness).toHaveAttribute('aria-valuenow', '45')
  await write('45%', '400', 'Tab')
  await expect(brightness).toHaveAttribute('aria-valuenow', '100')
})


test('slider with a range has two named grips, and one never passes the other', async ({ page }) => {
  await open(page, 'slider/Span')
  const [low, high] = [slider(page, 'Lowest price'), slider(page, 'Highest price')]
  await expect(page.getByRole('group', { name: 'Price' })).toBeVisible()
  await expect(low).toHaveAttribute('aria-valuetext', '$150')
  await expect(low).toHaveAttribute('aria-valuemax', '350')
  await expect(high).toHaveAttribute('aria-valuemin', '150')
  await low.focus()
  await page.keyboard.press('End')
  await expect(low).toHaveAttribute('aria-valuenow', '350')
  await page.keyboard.press('Tab')
  await expect(high).toBeFocused()
  await page.keyboard.press('Home')
  await expect(high).toHaveAttribute('aria-valuenow', '350')
  await expect(page.getByText('From $350 to $350')).toBeVisible()
  await page.getByText('$350', { exact: true }).first().dblclick()
  await page.keyboard.type('120')
  await page.keyboard.press('Enter')
  await expect(low).toHaveAttribute('aria-valuenow', '120')
  await expect(low).toBeFocused()
})

test('slider sends its number with a form and goes back to the first one on reset', async ({ page }) => {
  await open(page, 'slider/InForm')
  await slider(page, 'Quality').focus()
  await page.keyboard.press('End')
  await slider(page, 'From').focus()
  await page.keyboard.press('PageUp')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByText('quality=100&pages=11&pages=40')).toBeVisible()
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(slider(page, 'Quality')).toHaveAttribute('aria-valuenow', '80')
  await expect(slider(page, 'From')).toHaveAttribute('aria-valuenow', '1')
})
