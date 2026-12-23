import { expect, test, type Locator, type Page } from '@playwright/test'
import { test as onPhone } from '../../../test/browser/behavior/finger'
import { open } from '../../../test/browser/open'

function readShown(page: Page, name: string): Promise<number> {
  return page
    .getByRole('radiogroup', { name })
    .locator("[data-part='full']")
    .evaluateAll((stars) => stars.reduce((sum, star) => sum + star.getBoundingClientRect().width / (star.parentElement?.getBoundingClientRect().width ?? 1), 0))
}

function starOf(page: Page, name: string, place: number): Locator {
  return page.getByRole('radiogroup', { name }).getByRole('radio').nth(place - 1)
}

async function pointAt(page: Page, star: Locator, share: number, act: 'move' | 'click'): Promise<void> {
  const box = await star.boundingBox()
  if (!box) throw new Error('No star to point at')
  await page.mouse[act](box.x + box.width * share, box.y + box.height / 2)
}

test('rating shows the stars under the pointer without a choice, and comes back when the pointer leaves', async ({ page }) => {
  await open(page, 'rating/Preview')
  await starOf(page, 'Chapter 12', 5).hover()
  expect(await readShown(page, 'Chapter 12')).toBe(5)
  await starOf(page, 'Chapter 12', 1).hover()
  expect(await readShown(page, 'Chapter 12')).toBe(1)
  await expect(starOf(page, 'Chapter 12', 3)).toBeChecked()
  await page.mouse.move(5, 5)
  expect(await readShown(page, 'Chapter 12')).toBe(3)
})

test('rating is chosen by a click, and the same click takes the choice back', async ({ page }) => {
  await open(page, 'rating/Preview')
  await starOf(page, 'Chapter 12', 4).click()
  await expect(page.getByRole('radio', { name: '4 of 5 stars' })).toBeChecked()
  await expect(page.getByText('Very good')).toBeVisible()
  await starOf(page, 'Chapter 12', 4).click()
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0)
  await expect(page.getByText('Not rated yet')).toBeVisible()
  expect(await readShown(page, 'Chapter 12')).toBe(0)
  await pointAt(page, starOf(page, 'Chapter 12', 4), 0.4, 'move')
  expect(await readShown(page, 'Chapter 12')).toBe(0)
  await starOf(page, 'Chapter 12', 2).hover()
  expect(await readShown(page, 'Chapter 12')).toBe(2)
})

for (const [dir, more, less] of [
  ['ltr', 'ArrowRight', 'ArrowLeft'],
  ['rtl', 'ArrowLeft', 'ArrowRight'],
] as const) {
  test(`rating answers the keys of a radio group, ${dir}`, async ({ page }) => {
    await open(page, 'rating/Preview', { dir })
    await page.keyboard.press('Tab')
    await expect(starOf(page, 'Chapter 12', 3)).toBeFocused()
    await page.keyboard.press(more)
    await expect(starOf(page, 'Chapter 12', 4)).toBeFocused()
    await expect(starOf(page, 'Chapter 12', 4)).toBeChecked()
    await page.keyboard.press(less)
    await page.keyboard.press('ArrowDown')
    await expect(starOf(page, 'Chapter 12', 2)).toBeChecked()
    await page.keyboard.press('End')
    await expect(starOf(page, 'Chapter 12', 5)).toBeChecked()
    await page.keyboard.press('Backspace')
    await expect(page.getByRole('radio', { checked: true })).toHaveCount(0)
    await page.keyboard.press(more)
    await expect(starOf(page, 'Chapter 12', 1)).toBeChecked()
    await page.keyboard.press('Home')
    await expect(page.getByRole('radio', { checked: true })).toHaveCount(0)
  })
}

test('rating takes the half that is under the pointer, and the arrows go by halves', async ({ page }) => {
  await open(page, 'rating/Halves')
  await pointAt(page, starOf(page, 'Letters', 2), 0.3, 'click')
  await expect(page.getByRole('radio', { name: '1.5 of 5 stars' })).toBeChecked()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('radio', { name: '2 of 5 stars' })).toBeChecked()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('radio', { name: '2.5 of 5 stars' })).toBeChecked()
  await expect(starOf(page, 'Letters', 3)).toBeFocused()
  await page.mouse.move(5, 5)
  expect(await readShown(page, 'Letters')).toBe(2.5)
})

test('rating that is only to read is one value for a reader', async ({ page }) => {
  await open(page, 'rating/OnlyToRead')
  await expect(page.getByRole('radio')).toHaveCount(0)
  await expect(page.getByRole('meter', { name: 'All readers' })).toHaveAttribute('aria-valuetext', '4.3 of 5 stars')
})

test('rating stops a form without a choice, sends the choice and forgets it on a reset', async ({ page }) => {
  await open(page, 'rating/InForm')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByText('drawings=')).toHaveCount(0)
  await pointAt(page, starOf(page, 'Drawings', 4), 0.3, 'click')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByText('drawings=3.5')).toBeVisible()
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0)
  expect(await readShown(page, 'Drawings')).toBe(0)
})

test('rating out of use ignores the pointer', async ({ page }) => {
  await open(page, 'rating/Extremes')
  await pointAt(page, starOf(page, 'Out of use', 5), 0.5, 'click')
  expect(await readShown(page, 'Out of use')).toBe(3)
  await expect(starOf(page, 'Out of use', 3)).toBeChecked()
})

onPhone.describe('rating under a finger', () => {
  onPhone.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium takes the touches of a test')

  async function findStar(page: Page, place: number): Promise<{ readonly x: number; readonly y: number }> {
    const box = await starOf(page, 'Chapter 12', place).boundingBox()
    if (!box) throw new Error('No star to touch')
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  }

  onPhone('fills while the finger slides and chooses the star where it is lifted', async ({ phone: { page, finger } }) => {
    await open(page, 'rating/Preview')
    const [first, last] = [await findStar(page, 1), await findStar(page, 5)]
    await finger.down(first.x, first.y)
    await finger.move(first.x + 20, first.y)
    await finger.move(last.x, last.y)
    await expect.poll(() => readShown(page, 'Chapter 12')).toBe(5)
    await expect(starOf(page, 'Chapter 12', 3)).toBeChecked()
    await finger.up()
    await expect(starOf(page, 'Chapter 12', 5)).toBeChecked()
  })

  onPhone('is chosen by a tap, and the same tap takes the choice back', async ({ phone: { page, finger } }) => {
    await open(page, 'rating/Preview')
    const fourth = await findStar(page, 4)
    await finger.down(fourth.x, fourth.y)
    await finger.up()
    await expect(starOf(page, 'Chapter 12', 4)).toBeChecked()
    await finger.down(fourth.x, fourth.y)
    await finger.up()
    await expect(page.getByRole('radio', { checked: true })).toHaveCount(0)
  })
})
