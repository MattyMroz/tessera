import { expect, test, type Locator, type Page } from '@playwright/test'
import { open } from '../../../test/browser/open'

function row(page: Page, name: string): Locator {
  return page.locator("[data-block='row']").filter({ has: page.getByText(name, { exact: true }) })
}

async function openEdit(page: Page): Promise<void> {
  await open(page, 'menu/Preview')
  await page.getByRole('button', { name: 'Edit', exact: true }).click()
  await expect(page.getByRole('menu')).toBeFocused()
}

async function middleOf(place: Locator): Promise<{ readonly x: number; readonly y: number }> {
  const box = await place.boundingBox()
  if (!box) throw new Error('Nothing to measure')
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

test('the arrows open a submenu and close it again', async ({ page }) => {
  await openEdit(page)
  await page.keyboard.press('m')
  await page.keyboard.press('ArrowRight')
  await expect(row(page, 'Reading')).toHaveAttribute('data-highlighted')
  await expect(row(page, 'Move to')).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('menu')).toHaveCount(1)
  await expect(row(page, 'Move to')).toHaveAttribute('data-highlighted')
})

test('a submenu row keeps its own keys and tells the app about them', async ({ page }) => {
  await open(page, 'given/InMenu')
  await page.getByRole('button', { name: 'More actions' }).press('Enter')
  await page.keyboard.press('End')
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('menu')).toHaveCount(2)
  await expect(page.locator('output')).toHaveText('ArrowRight submenu')
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('menu')).toHaveCount(1)
})

test('a submenu lies on the row that opened it and laps over the menu by its inset', async ({ page }) => {
  await openEdit(page)
  await row(page, 'Move to').hover()
  await expect(page.getByRole('menu')).toHaveCount(2)
  const [parent, first, menu, submenu] = await Promise.all([
    row(page, 'Move to').boundingBox(),
    row(page, 'Reading').boundingBox(),
    page.getByRole('menu').first().boundingBox(),
    page.getByRole('menu').last().boundingBox(),
  ])
  if (!parent || !first || !menu || !submenu) throw new Error('Nothing to measure')
  expect(first.y).toBeCloseTo(parent.y, 0)
  expect(menu.x + menu.width - submenu.x).toBeCloseTo(4, 0)
})

test('a pointer that crosses other rows on its way into a submenu keeps it open', async ({ page }) => {
  await openEdit(page)
  await row(page, 'Move to').hover()
  await expect(page.getByRole('menu')).toHaveCount(2)
  const from = await middleOf(row(page, 'Move to'))
  const to = await middleOf(row(page, 'Another shelf'))
  for (let step = 1; step <= 12; step += 1) {
    await page.mouse.move(from.x + ((to.x - from.x) * step) / 12, from.y + ((to.y - from.y) * step) / 12)
    await expect(row(page, 'Move to')).toHaveAttribute('aria-expanded', 'true')
  }
  await expect(row(page, 'Another shelf')).toHaveAttribute('data-highlighted')
})

test('a pointer that rests on another row closes the submenu', async ({ page }) => {
  await openEdit(page)
  await row(page, 'Move to').hover()
  await expect(page.getByRole('menu')).toHaveCount(2)
  await row(page, 'Cut').hover()
  await expect(page.getByRole('menu')).toHaveCount(1)
  await expect(row(page, 'Cut')).toHaveAttribute('data-highlighted')
})
