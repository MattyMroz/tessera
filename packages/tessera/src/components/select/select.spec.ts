import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function field(page: Page, name: string): Locator {
  return page.getByRole('combobox', { name })
}

function layer(page: Page): Locator {
  return page.locator("[data-block='layer']").filter({ has: page.getByRole('listbox') })
}

async function middleOf(words: Locator): Promise<{ readonly left: number; readonly middle: number }> {
  return words.evaluate((element) => {
    const { left, top, bottom } = element.getBoundingClientRect()
    return { left, middle: (top + bottom) / 2 }
  })
}

test('lays the chosen words on the words of the field and covers the field', async ({ page }) => {
  await open(page, 'select/Preview')
  await page.locator('#root').evaluate((root) => root.style.setProperty('padding-top', '160px'))
  const language = field(page, 'Language')
  const before = await middleOf(language.locator("[data-part='shown']"))
  await language.click()
  const chosen = page.getByRole('option', { name: 'Polish' })
  const after = await middleOf(chosen.locator("[data-slot='label']"))
  expect(after.middle).toBeCloseTo(before.middle, 0)
  expect(after.left).toBeCloseTo(before.left, 0)
  const [box, list] = await Promise.all([language.boundingBox(), layer(page).boundingBox()])
  if (!box || !list) throw new Error('Nothing to measure')
  expect(list.x).toBeLessThan(box.x)
  expect(list.x + list.width).toBeGreaterThan(box.x + box.width)
})

test('opens under the field when nothing is chosen, with the words under the words', async ({ page }) => {
  await open(page, 'select/Preview')
  const font = field(page, 'Font')
  const before = await middleOf(font.locator("[data-part='shown']"))
  await font.click()
  const [box, list] = await Promise.all([font.boundingBox(), layer(page).boundingBox()])
  if (!box || !list) throw new Error('Nothing to measure')
  expect(list.y - box.y - box.height).toBeCloseTo(8, 0)
  expect((await middleOf(page.getByRole('option', { name: 'Anime Ace' }).locator("[data-slot='label']"))).left).toBeCloseTo(before.left, 0)
})

test('chooses with the mouse and with the keys and sends the value like a native field', async ({ page }) => {
  await open(page, 'select/InRow')
  const language = field(page, 'Language')
  await language.click()
  await page.getByRole('option', { name: 'Korean' }).click()
  await expect(language).toHaveText('Korean')
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('option', { name: 'Korean' })).toHaveAttribute('data-highlighted')
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Enter')
  await expect(language).toHaveText('Japanese')
  await expect(language).toBeFocused()
})

test('Escape changes nothing and letters choose while the list is closed', async ({ page }) => {
  await open(page, 'select/InRow')
  const language = field(page, 'Language')
  await language.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Escape')
  await expect(language).toHaveText('Polish')
  await page.keyboard.press('s')
  await expect(language).toHaveText('Spanish')
})

test('a long list shows the chosen item and stays in the window', async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 420 })
  await open(page, 'select/Long')
  await field(page, 'City').click()
  await expect(page.getByRole('option', { name: 'City 60' })).toBeInViewport()
  const list = await layer(page).boundingBox()
  expect(list && list.y >= 7.5 && list.y + list.height <= 412.5).toBe(true)
})

test('a chosen item that leaves the list is neither shown nor sent, and a form that needs it waits', async ({ page }) => {
  await open(page, 'forms/Choices')
  const read = () => page.locator('form').evaluate((form) => form instanceof HTMLFormElement && [new FormData(form).get('language'), form.checkValidity()])
  expect(await read()).toEqual(['pl', true])
  await page.getByRole('button', { name: 'Shorten' }).click()
  await expect(field(page, 'Language').locator("[data-part='shown']")).toHaveText('Choose')
  expect(await read()).toEqual(['', false])
})

test('an empty list says its sentence, and does not open without one', async ({ page }) => {
  await open(page, 'forms/Choices')
  const city = field(page, 'City')
  await city.click()
  await expect(page.getByText('No city yet')).toBeVisible()
  await expect(page.getByRole('listbox')).toHaveAccessibleDescription('No city yet')
  await page.keyboard.press('Escape')
  await expect(city).toBeFocused()
  const street = field(page, 'Street')
  await street.click()
  await page.keyboard.press('Enter')
  await expect(street).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByRole('listbox')).toHaveCount(0)
})

test('the app reaches the field: with a ref, an id and attributes of its own', async ({ page }) => {
  await open(page, 'forms/Choices')
  await page.getByRole('button', { name: 'Save' }).click()
  await expect(field(page, 'Language')).toBeFocused()
  await expect(field(page, 'Language')).toHaveAttribute('id', 'language')
  await expect(field(page, 'Language')).toHaveAttribute('data-kept', 'yes')
})

test('only the tick shows what is chosen, and the highlight is not stronger on it', async ({ page }) => {
  await open(page, 'select/InRow')
  await field(page, 'Language').click()
  await page.getByRole('option', { name: 'English' }).hover()
  await expect(page.getByRole('option', { name: 'Polish' }).locator("[data-block='cell']")).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(page.getByRole('option', { name: 'Polish' }).locator('svg')).toBeVisible()
  await expect(page.getByRole('option', { name: 'English' }).locator('svg')).toHaveCount(0)
})
