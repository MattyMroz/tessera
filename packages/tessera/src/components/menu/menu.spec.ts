import { expect, test, type Locator, type Page } from '@playwright/test'
import { FINGER, open, withPage } from '../../../test/browser/open'

function named(page: Page, name: string): Locator {
  return page.getByRole('button', { name, exact: true })
}

function row(page: Page, name: string): Locator {
  return page.locator("[data-block='row']").filter({ has: page.getByText(name, { exact: true }) })
}

async function openEdit(page: Page): Promise<void> {
  await open(page, 'menu/Preview')
  await named(page, 'Edit').click()
  await expect(page.getByRole('menu')).toBeFocused()
}

async function middleOf(place: Locator): Promise<{ readonly x: number; readonly y: number }> {
  const box = await place.boundingBox()
  if (!box) throw new Error('Nothing to measure')
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

test('opens at once under its button, runs the row and gives the focus back', async ({ page }) => {
  await openEdit(page)
  const [button, menu] = await Promise.all([named(page, 'Edit').boundingBox(), page.getByRole('menu').boundingBox()])
  if (!button || !menu) throw new Error('Nothing to measure')
  expect(menu.x).toBeCloseTo(button.x, 0)
  expect(menu.y - button.y - button.height).toBeCloseTo(8, 0)
  await row(page, 'Duplicate').click()
  await expect(page.getByRole('menu')).toHaveCount(0)
  await expect(page.getByText('Duplicate')).toBeVisible()
  await expect(named(page, 'Edit')).toBeFocused()
})

test('the arrows walk the rows, a letter jumps and Escape closes', async ({ page }) => {
  await open(page, 'menu/Preview')
  await named(page, 'Edit').focus()
  await page.keyboard.press('Enter')
  await expect(row(page, 'Rename')).toHaveAttribute('data-highlighted')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await expect(row(page, 'Cut')).toHaveAttribute('data-highlighted')
  await page.keyboard.press('e')
  await expect(row(page, 'Export')).toHaveAttribute('data-highlighted')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('menu')).toHaveCount(0)
  await expect(named(page, 'Edit')).toBeFocused()
})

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

test('a check row keeps the menu open, a radio row moves the tick, and both stay so in the next opening', async ({ page }) => {
  await open(page, 'menu/Preview')
  await named(page, 'View').click()
  const rulers = page.getByRole('menuitemcheckbox', { name: 'Rulers' })
  await rulers.click()
  await expect(rulers).toHaveAttribute('aria-checked', 'true')
  await expect(page.getByText('Rulers on')).toBeVisible()
  await page.getByRole('menuitemradio', { name: 'Size' }).click()
  await expect(page.getByRole('menu')).toBeVisible()
  for (const name of ['Size', 'Name']) await expect(page.getByRole('menuitemradio', { name })).toHaveAttribute('aria-checked', String(name === 'Size'))
  await page.keyboard.press('Escape')
  await expect(page.getByRole('menu')).toHaveCount(0)
  await named(page, 'View').click()
  await expect(rulers).toHaveAttribute('aria-checked', 'true')
  for (const name of ['Size', 'Name']) await expect(page.getByRole('menuitemradio', { name })).toHaveAttribute('aria-checked', String(name === 'Size'))
})


test('a row that a finger ticks keeps no highlight', ({ browser }) =>
  withPage(browser, FINGER, async (page) => {
    await open(page, 'menu/Preview')
    await named(page, 'View').tap()
    for (const name of ['Rulers', 'Grid']) {
      const tapped = page.getByRole('menuitemcheckbox', { name })
      const before = await tapped.getAttribute('aria-checked')
      await tapped.tap()
      await expect(tapped).toHaveAttribute('aria-checked', before === 'true' ? 'false' : 'true')
      await expect(tapped.locator("[data-block='cell']")).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
      await expect(page.locator("[data-block='pill'][data-flying]")).toHaveCount(0)
    }
  }))

test('all names of one menu start on one line', async ({ page }) => {
  await openEdit(page)
  await row(page, 'Move to').hover()
  const starts = await page
    .getByRole('menu')
    .first()
    .locator("[data-block='row'] [data-slot='label']")
    .evaluateAll((labels) => labels.map((label) => Math.round(label.getBoundingClientRect().left * 100)))
  expect(new Set(starts).size).toBe(1)
})

test('leaves the page alone and is never higher than the free room', async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 400 })
  await open(page, 'menu/Long')
  await named(page, 'Chapters').click()
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
  const menu = await page.getByRole('menu').boundingBox()
  expect(menu && menu.y + menu.height).toBeLessThanOrEqual(392.5)
  await page.keyboard.press('End')
  await expect(row(page, 'Chapter 60')).toBeInViewport()
})

test('a row that stays leaves the menu open and keeps the keyboard on it', async ({ page }) => {
  await open(page, 'menu/StayAndGo')
  await named(page, 'Page').click()
  await row(page, 'Zoom in').click()
  await row(page, 'Zoom in').click()
  await expect(page.getByText('The page is at 150%')).toBeVisible()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(page.getByText('The page is at 125%')).toBeVisible()
  await expect(row(page, 'Zoom out')).toHaveAttribute('data-highlighted')
  await expect(page.getByRole('menu')).toBeVisible()
})

for (const key of ['Enter', 'Space']) {
  test(`a row with an address is a link that ${key} opens`, async ({ page }) => {
    await open(page, 'menu/StayAndGo')
    await named(page, 'Page').press('Enter')
    await page.keyboard.press('End')
    await expect(row(page, 'All shortcuts')).toHaveAttribute('href', '#shortcuts')
    await page.keyboard.press(key)
    await expect(page).toHaveURL(/#shortcuts$/)
    await expect(page.getByRole('menu')).toHaveCount(0)
  })
}

test('writes the shortcut for the eye and for readers', async ({ page }) => {
  await openEdit(page)
  await expect(row(page, 'Duplicate').locator("[data-slot='end']")).toHaveText('Ctrl D')
  await expect(row(page, 'Duplicate')).toHaveAttribute('aria-keyshortcuts', 'Control+D')
})
