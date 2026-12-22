import { expect, test, type Locator, type Page } from '@playwright/test'
import { settle, visitSite } from './helpers'

const PAGE = '/components/sidebar'
const TOLERANCE = 0.05
const ICONS = 'a > [data-slot="icon"], button > [data-slot="icon"]:first-child'

type Place = { readonly x: number; readonly y: number }

function column(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Night Press', exact: true })
}

function placesOf(icons: Locator): Promise<Place[]> {
  return icons.evaluateAll((found) =>
    found.map((icon) => {
      const { x, y } = icon.getBoundingClientRect()
      const host = icon.closest('aside')?.getBoundingClientRect()
      return { x: x - (host?.x ?? 0), y: y - (host?.y ?? 0) }
    }),
  )
}

function tip(page: Page): Locator {
  return page.locator("[role='tooltip'][data-open]")
}

async function fold(page: Page): Promise<Locator> {
  const sidebar = column(page)
  await sidebar.getByRole('button', { name: /^Fold/ }).click()
  await expect(sidebar).toHaveAttribute('data-folded', '')
  await page.mouse.move(0, 0)
  await settle(page)
  return sidebar
}

test.beforeEach(async ({ page }) => {
  await visitSite(page, PAGE)
})

test('keeps every icon in its place when the column folds and when it unfolds', async ({ page }) => {
  const sidebar = column(page)
  await settle(page)
  const icons = sidebar.locator(ICONS)
  const wide = await placesOf(icons)
  expect(wide.length).toBeGreaterThan(2)
  await fold(page)
  const folded = await placesOf(icons)
  await sidebar.getByRole('button', { name: /^Unfold/ }).click()
  await expect(sidebar).not.toHaveAttribute('data-folded')
  await page.mouse.move(0, 0)
  await settle(page)
  const again = await placesOf(icons)
  for (const places of [folded, again]) {
    expect(places).toHaveLength(wide.length)
    for (const [index, { x, y }] of places.entries()) {
      expect(Math.abs(x - (wide[index]?.x ?? 0))).toBeLessThanOrEqual(TOLERANCE)
      expect(Math.abs(y - (wide[index]?.y ?? 0))).toBeLessThanOrEqual(TOLERANCE)
    }
  }
})

test('tells the name of a folded row under the pointer and moves one bubble down the icons', async ({ page }) => {
  const sidebar = await fold(page)
  const rows = sidebar.getByRole('link')
  await rows.nth(1).hover()
  await expect(tip(page)).toHaveText('Drafts')
  await rows.nth(2).hover()
  await expect(tip(page)).toHaveText('Calendar')
  await expect(tip(page)).toHaveCount(1)
})

test('tells the name of a folded row to the keyboard at once and keeps it in the accessible name', async ({ page }) => {
  const sidebar = await fold(page)
  await sidebar.getByRole('link', { name: 'Drafts', exact: true }).focus()
  await page.keyboard.press('Tab')
  await expect(sidebar.getByRole('link', { name: 'Calendar', exact: true })).toBeFocused()
  await expect(tip(page)).toHaveText('Calendar')
  await page.keyboard.press('Escape')
  await expect(tip(page)).toHaveCount(0)
})

test('has no tooltip of its own while it is wide', async ({ page }) => {
  const sidebar = column(page)
  const rows = sidebar.getByRole('link')
  await rows.nth(1).focus()
  await page.keyboard.press('Tab')
  await expect(rows.nth(2)).toBeFocused()
  await expect(tip(page)).toHaveCount(0)
  await expect(sidebar.locator('[data-tooltip-trigger]')).toHaveCount(0)
})

test('folds and unfolds with its shortcut from a field and closes the tooltip on the way', async ({ page }) => {
  const sidebar = column(page)
  await page.keyboard.press('Control+b')
  await expect(sidebar).toHaveAttribute('data-folded', '')
  await sidebar.getByRole('link', { name: /^Drafts/ }).hover()
  await expect(tip(page)).toHaveText('Drafts')
  await page.keyboard.press('Control+b')
  await expect(sidebar).not.toHaveAttribute('data-folded')
  await expect(tip(page)).toHaveCount(0)
})
